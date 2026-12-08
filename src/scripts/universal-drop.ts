// Home page drop box: drop, choose or paste anything and get the tools that fit it.
import { putHandoff } from './handoff';
import { formatBytes } from './tool-utils';
import { modKey, modName, applyShortcutHints } from './platform';

type Pick = { slug: string; verb: string; name: string; category: string; icon: string };
type Kind = { label: string; picks: Pick[] };

const zone = document.getElementById('ud');
const data: Record<string, Kind> = JSON.parse(document.getElementById('drop-data')?.textContent || '{}');

function kindOfFile(f: File): string {
  const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'heic' || ext === 'heif') return 'heic';
  if (f.type === 'image/gif' || ext === 'gif') return 'gif';
  if (f.type.startsWith('image/')) return 'image';
  if (f.type === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (f.type.startsWith('audio/')) return 'audio';
  if (f.type.startsWith('video/')) return 'video';
  if (ext === 'csv' || ext === 'tsv') return 'csv';
  if (ext === 'json') return 'json';
  if (ext === 'zip' || f.type === 'application/zip') return 'zip';
  if (f.type.startsWith('text/') || ['txt', 'md', 'log'].includes(ext)) return 'text';
  return 'other';
}

function kindOfText(t: string): string {
  const s = t.trim();
  if (s.startsWith('{') || s.startsWith('[')) {
    try { JSON.parse(s); return 'json'; } catch { /* plain text */ }
  }
  return 'text';
}

if (zone) {
  const input = zone.querySelector<HTMLInputElement>('input[type="file"]')!;
  const idle = zone.querySelector<HTMLElement>('[data-ud-idle]')!;
  const result = zone.querySelector<HTMLElement>('[data-ud-result]')!;
  const title = result.querySelector<HTMLElement>('[data-ud-title]')!;
  const sub = result.querySelector<HTMLElement>('[data-ud-sub]')!;
  const preview = result.querySelector<HTMLElement>('[data-ud-preview]')!;
  const list = result.querySelector<HTMLUListElement>('[data-ud-picks]')!;
  const tag = zone.querySelector<HTMLElement>('[data-ud-tag]')!;
  const live = zone.querySelector<HTMLElement>('[data-ud-live]')!;
  let pending: { files?: File[]; text?: string } = {};
  let previewUrl = '';

  const mod = zone.querySelector<HTMLElement>('[data-ud-mod]');
  if (mod) mod.textContent = modKey;
  applyShortcutHints(zone);

  const clearPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = '';
    preview.replaceChildren();
  };

  const reset = () => {
    pending = {};
    clearPreview();
    result.hidden = true;
    idle.hidden = false;
    zone.dataset.state = 'idle';
    tag.textContent = 'Universal drop';
    live.textContent = '';
    zone.querySelector<HTMLElement>('.ud-choose')?.focus({ preventScroll: true });
  };

  const svg = (inner: string, size: number) => `<svg class="art" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${inner}</svg>`;

  function drawPreview(kindKey: string, kind: Kind, file?: File) {
    clearPreview();
    if (file && (kindKey === 'image' || kindKey === 'gif')) {
      previewUrl = URL.createObjectURL(file);
      const img = new Image();
      img.alt = '';
      img.src = previewUrl;
      preview.append(img);
    } else if (file && kindKey === 'video') {
      previewUrl = URL.createObjectURL(file);
      const v = document.createElement('video');
      v.src = previewUrl + '#t=0.1';
      v.muted = true;
      v.preload = 'metadata';
      v.playsInline = true;
      preview.append(v);
    } else {
      preview.dataset.category = kind.picks[0].category;
      preview.insertAdjacentHTML('beforeend', svg(kind.picks[0].icon, 56));
    }
  }

  function show(kindKey: string, heading: string, detail: string, file?: File) {
    const kind = data[kindKey] ?? data.other;
    delete preview.dataset.category;
    idle.hidden = true;
    result.hidden = false;
    zone.dataset.state = 'ready';
    tag.textContent = `${kind.label} detected`;
    title.textContent = heading;
    sub.textContent = detail;
    drawPreview(kindKey, kind, file);
    list.replaceChildren();
    kind.picks.forEach((p, i) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'ud-pick' + (i === 0 ? ' is-main' : '');
      a.href = `/tools/${p.slug}/?drop=1`;
      a.dataset.category = p.category;
      a.innerHTML =
        `<span class="ud-pick-icon">${svg(p.icon, 26)}</span>` +
        `<span class="ud-pick-text"><b></b><small></small></span>` +
        (i === 0 ? '<kbd aria-hidden="true">Enter</kbd>' : '<span class="ud-arrow" aria-hidden="true">→</span>');
      a.querySelector('b')!.textContent = p.verb;
      a.querySelector('small')!.textContent = p.name;
      a.addEventListener('click', async (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        a.setAttribute('aria-busy', 'true');
        try { await putHandoff(pending); } catch { /* the tool still opens, just empty */ }
        location.href = a.href;
      });
      li.append(a);
      list.append(li);
    });
    live.textContent = `${kind.label} detected: ${heading}. ${kind.picks.length} tools suggested.`;
    list.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    zone.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function takeFiles(files: File[]) {
    if (!files.length) return;
    pending = { files };
    const keys = files.map(kindOfFile);
    const key = keys.every((k) => k === keys[0]) ? keys[0] : 'other';
    const total = files.reduce((n, f) => n + f.size, 0);
    const ext = files[0].name.split('.').pop()?.toUpperCase() ?? '';
    const heading = files.length === 1 ? files[0].name : `${files.length} files`;
    const detail = files.length === 1 ? `${ext && ext.length < 6 ? ext + ' · ' : ''}${formatBytes(total)}` : `${formatBytes(total)} in total`;
    show(key, heading, detail, files.length === 1 ? files[0] : undefined);
  }

  function takeText(t: string) {
    if (!t.trim()) return;
    pending = { text: t };
    const key = kindOfText(t);
    show(key, key === 'json' ? 'Pasted JSON' : 'Pasted text', `${t.length.toLocaleString()} characters`);
  }

  input.addEventListener('change', () => {
    takeFiles([...(input.files ?? [])]);
    input.value = '';
  });
  ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.dataset.drag = 'true'; }));
  ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); delete zone.dataset.drag; }));
  zone.addEventListener('drop', (e) => takeFiles([...((e as DragEvent).dataTransfer?.files ?? [])]));

  document.addEventListener('paste', (e) => {
    const target = e.target as HTMLElement | null;
    if (target && /^(input|textarea|select)$/i.test(target.tagName)) return;
    const files = [...(e.clipboardData?.files ?? [])];
    if (files.length) { e.preventDefault(); takeFiles(files); return; }
    const text = e.clipboardData?.getData('text');
    if (text) { e.preventDefault(); takeText(text); }
  });

  zone.querySelector('[data-ud-paste]')?.addEventListener('click', async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const type = item.types.find((t) => !t.startsWith('text/')) ?? item.types[0];
        const blob = await item.getType(type);
        if (type.startsWith('text/')) { takeText(await blob.text()); return; }
        takeFiles([new File([blob], `pasted.${type.split('/')[1] || 'bin'}`, { type })]);
        return;
      }
    } catch {
      live.textContent = `Your browser blocked clipboard access. Press ${modName} V instead.`;
    }
  });
  zone.querySelector('[data-ud-clear]')?.addEventListener('click', reset);

  // Keyboard: arrows move through the tools, Escape starts over.
  result.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); reset(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const links = [...list.querySelectorAll<HTMLElement>('a')];
    const i = links.indexOf(document.activeElement as HTMLElement);
    const next = links[(i + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length];
    e.preventDefault();
    next?.focus();
  });
}
