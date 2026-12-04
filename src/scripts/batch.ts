// Shared "drop files, get results" list used by the image tools.
import { zipSync } from 'fflate';
import { downloadBlob, formatBytes, setupDropzone, setStatus, clearStatus } from './tool-utils';

type Options = {
  zone: HTMLElement;
  list: HTMLElement;
  status: HTMLElement;
  zipButton: HTMLButtonElement;
  clearButton: HTMLButtonElement;
  /** Turns one input file into one output file. Throw an Error with a friendly message to show it. */
  process: (file: File) => Promise<{ name: string; blob: Blob }>;
  /** Controls that should trigger processing again when they change. */
  watch: HTMLElement[];
  accept?: (file: File) => boolean;
  zipName: string;
};

export function setupBatch(o: Options) {
  let files: File[] = [];
  let outputs: { name: string; blob: Blob }[] = [];
  let run = 0;
  let thumbs: string[] = [];

  const reset = () => {
    thumbs.forEach(URL.revokeObjectURL);
    thumbs = [];
    o.list.replaceChildren();
    outputs = [];
  };

  async function processAll() {
    const token = ++run;
    reset();
    o.zipButton.disabled = true;
    o.clearButton.disabled = files.length === 0;
    if (files.length === 0) {
      clearStatus(o.status);
      return;
    }
    let failed = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setStatus(o.status, 'info', `Working on ${i + 1} of ${files.length}...`);
      const row = document.createElement('li');
      row.className = 'file-row';
      try {
        const out = await o.process(file);
        if (token !== run) return;
        outputs.push(out);
        const url = URL.createObjectURL(out.blob);
        thumbs.push(url);
        const img = document.createElement('img');
        img.className = 'file-thumb';
        img.alt = '';
        img.src = url;
        const info = document.createElement('div');
        info.className = 'file-info';
        const name = document.createElement('b');
        name.textContent = out.name;
        const meta = document.createElement('span');
        meta.className = 'muted';
        const change = Math.round((1 - out.blob.size / file.size) * 100);
        meta.textContent = `${formatBytes(file.size)} to ${formatBytes(out.blob.size)}` + (change > 0 ? `, ${change}% smaller` : change < 0 ? `, ${-change}% bigger` : '');
        info.append(name, meta);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-secondary btn-sm';
        btn.textContent = 'Download';
        btn.addEventListener('click', () => downloadBlob(out.name, out.blob));
        row.append(img, info, btn);
      } catch (err) {
        failed++;
        row.classList.add('is-error');
        const info = document.createElement('div');
        info.className = 'file-info';
        const name = document.createElement('b');
        name.textContent = file.name;
        const meta = document.createElement('span');
        meta.textContent = (err as Error).message || 'This file could not be processed.';
        info.append(name, meta);
        row.append(info);
      }
      o.list.append(row);
    }
    if (token !== run) return;
    const done = outputs.length;
    o.zipButton.disabled = done < 2;
    if (done === 0) setStatus(o.status, 'error', 'None of the files could be processed.');
    else setStatus(o.status, failed ? 'info' : 'success', `${done} ${done === 1 ? 'file' : 'files'} ready${failed ? `, ${failed} could not be read` : ''}.`);
  }

  setupDropzone(
    o.zone,
    (added) => {
      files = files.concat(added);
      processAll();
    },
    o.accept,
  );
  o.watch.forEach((el) => {
    el.addEventListener('input', () => {
      if (files.length) processAll();
    });
    el.addEventListener('change', () => {
      if (files.length) processAll();
    });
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
}
