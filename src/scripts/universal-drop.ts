// Home page drop box: drop, choose or paste anything and get the tools that fit it.
import { putHandoff } from './handoff';
import { formatBytes } from './tool-utils';

type Pick = { slug: string; label: string };
type Kind = { name: string; picks: Pick[] };

const KINDS: Record<string, Kind> = {
  heic: { name: 'HEIC photo', picks: [{ slug: 'heic-to-jpg', label: 'Convert to JPG' }, { slug: 'image-compressor', label: 'Compress' }, { slug: 'image-resizer', label: 'Resize' }] },
  gif: { name: 'GIF', picks: [{ slug: 'gif-compressor', label: 'Compress GIF' }, { slug: 'gif-to-png', label: 'GIF to PNG' }, { slug: 'image-resizer', label: 'Resize' }] },
  image: { name: 'picture', picks: [{ slug: 'image-compressor', label: 'Compress' }, { slug: 'image-resizer', label: 'Resize' }, { slug: 'image-converter', label: 'Convert format' }, { slug: 'image-cropper', label: 'Crop' }, { slug: 'image-to-pdf', label: 'Make a PDF' }] },
  pdf: { name: 'PDF', picks: [{ slug: 'compress-pdf', label: 'Compress' }, { slug: 'merge-pdf', label: 'Merge' }, { slug: 'split-pdf', label: 'Split' }, { slug: 'pdf-to-jpg', label: 'PDF to JPG' }, { slug: 'pdf-to-text', label: 'Get the text' }] },
  audio: { name: 'sound file', picks: [{ slug: 'audio-trimmer', label: 'Trim' }, { slug: 'audio-joiner', label: 'Join' }, { slug: 'audio-to-wav-converter', label: 'Convert to WAV' }] },
  video: { name: 'video', picks: [{ slug: 'video-compressor', label: 'Compress' }, { slug: 'video-to-gif', label: 'Make a GIF' }, { slug: 'video-trimmer', label: 'Trim' }, { slug: 'video-to-mp3', label: 'Get the audio' }] },
  csv: { name: 'table', picks: [{ slug: 'csv-to-json', label: 'CSV to JSON' }, { slug: 'word-counter', label: 'Count words' }] },
  json: { name: 'JSON file', picks: [{ slug: 'json-formatter', label: 'Format JSON' }, { slug: 'json-to-csv', label: 'JSON to CSV' }, { slug: 'json-to-yaml', label: 'JSON to YAML' }] },
  text: { name: 'text file', picks: [{ slug: 'word-counter', label: 'Count words' }, { slug: 'case-converter', label: 'Change case' }, { slug: 'sort-lines', label: 'Sort lines' }, { slug: 'remove-duplicate-lines', label: 'Remove duplicate lines' }, { slug: 'text-to-pdf', label: 'Make a PDF' }] },
};

function kindOfFile(f: File): Kind | null {
  const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'heic' || ext === 'heif') return KINDS.heic;
  if (f.type === 'image/gif' || ext === 'gif') return KINDS.gif;
  if (f.type.startsWith('image/')) return KINDS.image;
  if (f.type === 'application/pdf' || ext === 'pdf') return KINDS.pdf;
  if (f.type.startsWith('audio/')) return KINDS.audio;
  if (f.type.startsWith('video/')) return KINDS.video;
  if (ext === 'csv' || ext === 'tsv') return KINDS.csv;
  if (ext === 'json') return KINDS.json;
  if (f.type.startsWith('text/') || ['txt', 'md', 'log'].includes(ext)) return KINDS.text;
  return null;
}

function kindOfText(t: string): Kind {
  const s = t.trim();
  if ((s.startsWith('{') || s.startsWith('[')) && (() => { try { JSON.parse(s); return true; } catch { return false; } })()) {
    return { name: 'JSON', picks: KINDS.json.picks };
  }
  return { name: 'text', picks: KINDS.text.picks.slice(0, 4).concat([{ slug: 'base64', label: 'Base64' }]) };
}

const zone = document.getElementById('ud')!;
if (zone) {
  const input = zone.querySelector<HTMLInputElement>('input[type="file"]')!;
  const idle = zone.querySelector<HTMLElement>('[data-ud-idle]')!;
  const result = zone.querySelector<HTMLElement>('[data-ud-result]')!;
  const title = result.querySelector<HTMLElement>('[data-ud-title]')!;
  const sub = result.querySelector<HTMLElement>('[data-ud-sub]')!;
  const list = result.querySelector<HTMLUListElement>('[data-ud-picks]')!;
  const live = zone.querySelector<HTMLElement>('[data-ud-live]')!;
  let pending: { files?: File[]; text?: string } = {};

  const reset = () => {
    pending = {};
    result.hidden = true;
    idle.hidden = false;
    delete zone.dataset.state;
    live.textContent = '';
  };

  async function show(kind: Kind | null, heading: string, detail: string) {
    idle.hidden = true;
    result.hidden = false;
    zone.dataset.state = kind ? 'ready' : 'unknown';
    title.textContent = heading;
    sub.textContent = kind ? detail : 'We have no tool for this type yet. Browse all tools to see what fits.';
    list.replaceChildren();
    const picks = kind ? kind.picks : [{ slug: '', label: 'Browse all tools' }];
    for (const p of picks) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'ud-pick';
      a.textContent = p.label;
      a.href = p.slug ? `/tools/${p.slug}/?drop=1` : '/tools/';
      if (p.slug) {
        a.addEventListener('click', async (e) => {
          e.preventDefault();
          a.setAttribute('aria-busy', 'true');
          try { await putHandoff(pending); } catch { /* the tool still opens, just empty */ }
          location.href = a.href;
        });
      }
      li.append(a);
      list.append(li);
    }
    live.textContent = `${heading}. ${picks.length} tools suggested.`;
    (list.querySelector('a') as HTMLElement | null)?.focus({ preventScroll: true });
  }

  function takeFiles(files: File[]) {
    if (!files.length) return;
    const kinds = files.map(kindOfFile);
    const first = kinds[0];
    const same = kinds.every((k) => k === first);
    pending = { files };
    const total = files.reduce((n, f) => n + f.size, 0);
    const heading = files.length === 1 ? files[0].name : `${files.length} files`;
    const detail =
      same && first
        ? `${files.length === 1 ? `A ${first.name}` : `${files.length} ${first.name}s`}, ${formatBytes(total)}. Pick what to do. Nothing leaves this device.`
        : '';
    show(same ? first : null, heading, detail);
  }

  input.addEventListener('change', () => {
    takeFiles([...(input.files ?? [])]);
    input.value = '';
  });
  ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.dataset.drag = 'true'; }));
  ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); delete zone.dataset.drag; }));
  zone.addEventListener('drop', (e) => takeFiles([...((e as DragEvent).dataTransfer?.files ?? [])]));

  function takeText(t: string) {
    if (!t.trim()) return;
    pending = { text: t };
    const k = kindOfText(t);
    show(k, `Pasted ${k.name}`, `${t.length.toLocaleString()} characters. Pick what to do. Nothing leaves this device.`);
  }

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
        const ext = type.split('/')[1] || 'bin';
        takeFiles([new File([blob], `pasted.${ext}`, { type })]);
        return;
      }
    } catch {
      live.textContent = 'Your browser blocked clipboard access. Press Ctrl V or Cmd V instead.';
    }
  });
  zone.querySelector('[data-ud-clear]')?.addEventListener('click', reset);
}
