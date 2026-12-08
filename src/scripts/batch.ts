// Shared batch queue used by the image tools: drop files, get result cards with a thumbnail,
// old and new size and dimension pills, a savings bar, before and after compare, Copy and Download,
// a sticky total saved footer and "Continue in" buttons that pass the results to the next tool.
import { zipSync } from 'fflate';
import { downloadBlob, formatBytes, setupDropzone, setStatus, clearStatus } from './tool-utils';
import { openCompareDialog } from './compare';
import { putHandoff } from './handoff';
import '../styles/studio.css';

type Output = { name: string; blob: Blob };

type Options = {
  zone: HTMLElement;
  list: HTMLElement;
  status: HTMLElement;
  zipButton: HTMLButtonElement;
  clearButton: HTMLButtonElement;
  /** Turns one input file into one output file. Throw an Error with a friendly message to show it. */
  process: (file: File) => Promise<Output>;
  /** Controls that should trigger processing again when they change. */
  watch: HTMLElement[];
  accept?: (file: File) => boolean;
  zipName: string;
  /** Tools offered under "Continue in". Defaults to the main image tools. */
  next?: { slug: string; label: string }[];
};

const DEFAULT_NEXT = [
  { slug: 'image-compressor', label: 'Compress' },
  { slug: 'image-resizer', label: 'Resize' },
  { slug: 'image-cropper', label: 'Crop' },
  { slug: 'image-converter', label: 'Convert' },
  { slug: 'remove-color-background', label: 'Remove background' },
  { slug: 'jpg-to-pdf', label: 'Make a PDF' },
];

async function dims(blob: Blob): Promise<[number, number] | null> {
  try {
    const bmp = await createImageBitmap(blob);
    const d: [number, number] = [bmp.width, bmp.height];
    bmp.close();
    return d;
  } catch {
    return null;
  }
}

/** Copies a picture to the clipboard as PNG (the only picture type every browser accepts there). */
export async function copyImage(blob: Blob): Promise<boolean> {
  try {
    if (!('ClipboardItem' in window) || !navigator.clipboard?.write) return false;
    let png: Blob | Promise<Blob> = blob;
    if (blob.type !== 'image/png') {
      png = (async () => {
        const bmp = await createImageBitmap(blob);
        const c = document.createElement('canvas');
        c.width = bmp.width;
        c.height = bmp.height;
        c.getContext('2d')!.drawImage(bmp, 0, 0);
        bmp.close();
        return new Promise<Blob>((r, j) => c.toBlob((b) => (b ? r(b) : j(new Error('copy'))), 'image/png'));
      })();
    }
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
    return true;
  } catch {
    return false;
  }
}

/** Sends files to another tool page, which picks them up on load. */
export async function continueIn(slug: string, files: File[]) {
  await putHandoff({ files });
  location.href = `/tools/${slug}/?drop=1`;
}

/** Adds "Continue in" buttons after an element. Returns a function that shows or hides them. */
export function continueBar(after: HTMLElement, getFiles: () => File[], next = DEFAULT_NEXT) {
  const here = location.pathname.split('/').filter(Boolean).pop();
  const options = next.filter((n) => n.slug !== here).slice(0, 4);
  const bar = document.createElement('div');
  bar.className = 'continue';
  bar.hidden = true;
  const label = document.createElement('span');
  label.textContent = 'Continue in';
  bar.append(label);
  options.forEach((n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = n.label;
    b.setAttribute('aria-label', `Continue in ${n.label} with these results`);
    b.addEventListener('click', () => {
      const files = getFiles();
      if (files.length) continueIn(n.slug, files);
    });
    bar.append(b);
  });
  after.after(bar);
  return (show: boolean) => (bar.hidden = !show || options.length === 0);
}

export function setupBatch(o: Options) {
  let files: File[] = [];
  let outputs: (Output & { source: File })[] = [];
  let run = 0;
  let urls: string[] = [];

  o.list.classList.remove('file-list');
  o.list.classList.add('queue');
  o.list.setAttribute('aria-label', 'Results');

  const total = document.createElement('div');
  total.className = 'q-total';
  total.hidden = true;
  total.setAttribute('role', 'status');
  const totalText = document.createElement('div');
  const totalBtns = document.createElement('div');
  totalBtns.className = 'grow';
  total.append(totalText, totalBtns);
  o.list.after(total);
  const showContinue = continueBar(total, () => outputs.map((x) => new File([x.blob], x.name, { type: x.blob.type })), o.next);

  // The tool's own Download all button moves into the sticky footer, next to the total.
  const zipClone = o.zipButton;
  totalBtns.append(zipClone);

  const reset = () => {
    urls.forEach(URL.revokeObjectURL);
    urls = [];
    o.list.replaceChildren();
    outputs = [];
  };

  const btn = (label: string, cls = 'btn btn-secondary btn-sm') => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = label;
    return b;
  };

  function updateTotal() {
    const done = outputs.length;
    if (done === 0) {
      total.hidden = true;
      showContinue(false);
      return;
    }
    const before = outputs.reduce((s, x) => s + x.source.size, 0);
    const after = outputs.reduce((s, x) => s + x.blob.size, 0);
    const pct = before ? Math.round((1 - after / before) * 100) : 0;
    totalText.replaceChildren();
    const b = document.createElement('b');
    b.textContent = pct > 0 ? `${formatBytes(before - after)} saved` : `${done} ${done === 1 ? 'picture' : 'pictures'} ready`;
    const s = document.createElement('span');
    s.textContent = `  ${formatBytes(before)} to ${formatBytes(after)}` + (pct > 0 ? `, ${pct}% smaller` : pct < 0 ? `, ${-pct}% bigger` : '') + ` across ${done} ${done === 1 ? 'file' : 'files'}`;
    totalText.append(b, s);
    total.hidden = false;
    showContinue(true);
  }

  async function card(file: File, out: Output) {
    const li = document.createElement('li');
    li.className = 'q-card';
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'q-thumb checker';
    thumb.setAttribute('aria-label', `Compare before and after for ${out.name}`);
    const url = URL.createObjectURL(out.blob);
    urls.push(url);
    const img = document.createElement('img');
    img.alt = '';
    img.src = url;
    const tag = document.createElement('span');
    tag.className = 'q-cmp';
    tag.textContent = 'Compare';
    thumb.append(img, tag);
    const [d0, d1] = await Promise.all([dims(file), dims(out.blob)]);
    const meta = document.createElement('div');
    meta.className = 'q-meta';
    const name = document.createElement('b');
    name.textContent = out.name;
    const pills = document.createElement('div');
    pills.className = 'stat-row';
    const change = file.size ? Math.round((1 - out.blob.size / file.size) * 100) : 0;
    const p1 = document.createElement('span');
    p1.className = 'stat-pill';
    p1.textContent = `${formatBytes(file.size)} → ${formatBytes(out.blob.size)}`;
    const p2 = document.createElement('span');
    p2.className = `stat-pill ${change > 0 ? 'good' : change < 0 ? 'bad' : ''}`;
    p2.textContent = change > 0 ? `${change}% smaller` : change < 0 ? `${-change}% bigger` : 'same size';
    pills.append(p1, p2);
    if (d1) {
      const p3 = document.createElement('span');
      p3.className = 'stat-pill';
      p3.textContent = d0 && (d0[0] !== d1[0] || d0[1] !== d1[1]) ? `${d0[0]}×${d0[1]} → ${d1[0]}×${d1[1]}` : `${d1[0]}×${d1[1]}`;
      pills.append(p3);
    }
    const bar = document.createElement('div');
    bar.className = `q-save${change < 0 ? ' grew' : ''}`;
    bar.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('i');
    fill.style.width = `${Math.min(100, Math.abs(change))}%`;
    bar.append(fill);
    meta.append(name, pills, bar);
    const actions = document.createElement('div');
    actions.className = 'q-actions';
    const dl = btn('Download', 'btn btn-sm');
    dl.addEventListener('click', () => downloadBlob(out.name, out.blob));
    actions.append(dl);
    if (d1) {
      const cp = btn('Copy');
      cp.addEventListener('click', async () => {
        const ok = await copyImage(out.blob);
        setStatus(o.status, ok ? 'success' : 'error', ok ? 'Picture copied. Paste it anywhere.' : 'This browser could not copy pictures. Use Download instead.');
      });
      actions.append(cp);
      const extra = `${formatBytes(file.size)} to ${formatBytes(out.blob.size)}${d0 && d1 ? `, ${d0[0]}×${d0[1]} to ${d1[0]}×${d1[1]}` : ''}`;
      thumb.addEventListener('click', () => openCompareDialog(out.name, file, out.blob, extra));
    } else {
      thumb.disabled = true;
      tag.remove();
      thumb.style.cursor = 'default';
    }
    li.append(thumb, meta, actions);
    return li;
  }

  async function processAll() {
    const token = ++run;
    reset();
    o.zipButton.disabled = true;
    o.clearButton.disabled = files.length === 0;
    updateTotal();
    if (files.length === 0) {
      clearStatus(o.status);
      return;
    }
    let failed = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setStatus(o.status, 'info', `Working on ${i + 1} of ${files.length}...`);
      const wait = document.createElement('li');
      wait.className = 'q-card';
      wait.innerHTML = '<div class="q-spin">Working...</div>';
      const waitMeta = document.createElement('div');
      waitMeta.className = 'q-meta';
      const wb = document.createElement('b');
      wb.textContent = file.name;
      waitMeta.append(wb);
      wait.append(waitMeta);
      o.list.append(wait);
      let row: HTMLLIElement;
      try {
        const out = await o.process(file);
        if (token !== run) return;
        outputs.push({ ...out, source: file });
        row = await card(file, out);
        if (token !== run) return;
      } catch (err) {
        if (token !== run) return;
        failed++;
        row = document.createElement('li');
        row.className = 'q-card is-error';
        const info = document.createElement('div');
        info.className = 'q-meta';
        const name = document.createElement('b');
        name.textContent = file.name;
        const meta = document.createElement('span');
        meta.textContent = (err as Error).message || 'This file could not be processed.';
        info.append(name, meta);
        row.append(info);
      }
      wait.replaceWith(row);
      updateTotal();
    }
    if (token !== run) return;
    const done = outputs.length;
    o.zipButton.disabled = done < 2;
    if (done === 0) setStatus(o.status, 'error', 'None of the files could be processed.');
    else setStatus(o.status, failed ? 'info' : 'success', `${done} ${done === 1 ? 'file' : 'files'} ready${failed ? `, ${failed} could not be read` : ''}. Tap a picture to compare.`);
  }

  setupDropzone(
    o.zone,
    (added) => {
      files = files.concat(added);
      processAll();
    },
    o.accept,
  );
  let timer = 0;
  const later = () => {
    if (!files.length) return;
    clearTimeout(timer);
    timer = window.setTimeout(processAll, 180);
  };
  o.watch.forEach((el) => {
    el.addEventListener('input', later);
    el.addEventListener('change', later);
  });
  o.clearButton.addEventListener('click', () => {
    files = [];
    processAll();
  });
  o.zipButton.addEventListener('click', async () => {
    const entries: Record<string, Uint8Array> = {};
    const used = new Set<string>();
    for (const out of outputs) {
      let name = out.name;
      let n = 1;
      while (used.has(name)) name = out.name.replace(/(\.[^.]*)?$/, `-${n++}$1`);
      used.add(name);
      entries[name] = new Uint8Array(await out.blob.arrayBuffer());
    }
    downloadBlob(o.zipName, new Blob([zipSync(entries, { level: 0 })], { type: 'application/zip' }));
  });
  processAll();
  return { rerun: later, files: () => files };
}
