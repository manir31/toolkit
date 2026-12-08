// Shared PDF workspace: sources (PDFs and pictures), a page thumbnail grid with drag to reorder,
// select, turn, copy, delete, scissor cuts and blank page inserts, undo and redo,
// a staged progress box and a results drawer with size change, preview and Continue in.
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { PDFDocument, degrees } from 'pdf-lib';
import { zipSync } from 'fflate';
import { openPdfJs, isPdf } from './pdf-utils';
import { loadImage, drawToCanvas, canvasToBlob } from './image-utils';
import { downloadBlob, formatBytes } from './tool-utils';
import { putHandoff } from './handoff';
import '../styles/studio.css';

export const COLORS = ['#c9b8ff', '#9be8ff', '#ffb36b', '#9be8a6', '#ffb3c7', '#ffe14d', '#b8dccf', '#f2d8c5'];

export type Source = {
  id: number;
  file: File;
  name: string;
  color: string;
  kind: 'pdf' | 'image';
  pages: number;
  /** Page sizes in points, before rotation. */
  sizes: [number, number][];
  /** Page rotation already stored in the PDF. */
  rots: number[];
  js?: PDFDocumentProxy;
};

export type PageRef = { key: number; src: number; index: number; rot: number; blank?: [number, number] };

let srcId = 0;
let pageKey = 0;
export const newKey = () => ++pageKey;

/** Opens a PDF or picture as a source. Throws a friendly error. */
export async function openSource(file: File, colorIndex: number): Promise<Source> {
  const color = COLORS[colorIndex % COLORS.length];
  if (isPdf(file)) {
    const js = await openPdfJs(file);
    const sizes: [number, number][] = [];
    const rots: number[] = [];
    for (let i = 1; i <= js.numPages; i++) {
      const p = await js.getPage(i);
      const v = p.getViewport({ scale: 1, rotation: 0 });
      sizes.push([v.width, v.height]);
      rots.push(p.rotate || 0);
    }
    return { id: ++srcId, file, name: file.name, color, kind: 'pdf', pages: js.numPages, sizes, rots, js };
  }
  const img = await loadImage(file);
  const s: [number, number] = [img.width * 0.75, img.height * 0.75];
  img.close();
  return { id: ++srcId, file, name: file.name, color, kind: 'image', pages: 1, sizes: [s], rots: [0] };
}

export function pagesOf(src: Source): PageRef[] {
  return Array.from({ length: src.pages }, (_, i) => ({ key: newKey(), src: src.id, index: i, rot: 0 }));
}

// ---------- Thumbnails ----------
const thumbCache = new Map<string, string>();
let thumbQueue: Promise<unknown> = Promise.resolve();

export function thumbFor(src: Source, index: number, width = 220): Promise<string> {
  const id = `${src.id}:${index}:${width}`;
  const hit = thumbCache.get(id);
  if (hit) return Promise.resolve(hit);
  const job = thumbQueue.then(async () => {
    if (thumbCache.has(id)) return thumbCache.get(id)!;
    let url: string;
    if (src.kind === 'image') {
      const img = await loadImage(src.file);
      const s = Math.min(1, (width * 2) / img.width);
      const c = drawToCanvas(img, img.width * s, img.height * s);
      img.close();
      url = URL.createObjectURL((await canvasToBlob(c, 'image/jpeg', 0.8))!);
    } else {
      const page = await src.js!.getPage(index + 1);
      const base = page.getViewport({ scale: 1, rotation: 0 });
      const scale = Math.min(2, (width * 1.5) / base.width);
      const vp = page.getViewport({ scale, rotation: 0 });
      const c = document.createElement('canvas');
      c.width = Math.ceil(vp.width);
      c.height = Math.ceil(vp.height);
      const g = c.getContext('2d')!;
      g.fillStyle = '#fff';
      g.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: g, viewport: vp, canvas: c }).promise;
      url = URL.createObjectURL((await canvasToBlob(c, 'image/jpeg', 0.75))!);
      c.width = c.height = 0;
    }
    thumbCache.set(id, url);
    return url;
  });
  thumbQueue = job.catch(() => {});
  return job;
}

export function forgetThumbs(src: Source) {
  for (const [k, v] of thumbCache) if (k.startsWith(`${src.id}:`)) { URL.revokeObjectURL(v); thumbCache.delete(k); }
}

// ---------- Page grid ----------
type GridOpts = {
  sources: () => Source[];
  /** Show the per page buttons (turn, copy, delete, preview). */
  tools?: boolean;
  /** Show scissor buttons between pages (split). */
  cuts?: boolean;
  /** Let people pick pages with a click. */
  selectable?: boolean;
  /** Show a + tile at the end to add a blank page or more files. */
  insert?: (afterKey: number | null) => void;
  /** Label for a page tile, defaults to page number and file. */
  label?: (p: PageRef, i: number) => string;
  onChange?: () => void;
  /** Lets a tool change how each tile looks after it is drawn. */
  decorate?: (li: HTMLElement, p: PageRef, src: Source | undefined) => void;
};

export type PageGrid = ReturnType<typeof createPageGrid>;

export function createPageGrid(host: HTMLElement, o: GridOpts) {
  let pages: PageRef[] = [];
  let cuts = new Set<number>();
  const selected = new Set<number>();
  const undoStack: { pages: PageRef[]; cuts: number[] }[] = [];
  const redoStack: { pages: PageRef[]; cuts: number[] }[] = [];
  let dragKeys: number[] = [];

  const list = document.createElement('ul');
  list.className = 'pg-grid';
  list.setAttribute('aria-label', 'Pages. Drag to reorder, or focus a page and press Alt with an arrow key to move it.');
  if (matchMedia('(hover: none)').matches) list.classList.add('touch');
  host.append(list);

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const li = e.target as HTMLElement;
        const p = pages.find((x) => x.key === Number(li.dataset.key));
        if (!p || p.blank) continue;
        const src = o.sources().find((s) => s.id === p.src);
        if (!src) continue;
        thumbFor(src, p.index).then((url) => {
          const img = li.querySelector<HTMLImageElement>('.pg-thumb img');
          if (img) img.src = url;
        }).catch(() => {});
      }
    },
    { rootMargin: '300px' },
  );

  const snapshot = () => ({ pages: pages.map((p) => ({ ...p })), cuts: [...cuts] });
  const save = () => {
    undoStack.push(snapshot());
    if (undoStack.length > 60) undoStack.shift();
    redoStack.length = 0;
  };
  const changed = () => {
    render();
    o.onChange?.();
  };

  const iconBtn = (label: string, svg: string, fn: () => void) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.innerHTML = svg;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      fn();
    });
    return b;
  };
  const svg = (d: string) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    left: svg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'),
    right: svg('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),
    dup: svg('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
    del: svg('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>'),
    zoom: svg('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/>'),
    cut: svg('<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>'),
  };

  function groupOf(): Map<number, number> {
    const m = new Map<number, number>();
    let g = 0;
    pages.forEach((p) => {
      m.set(p.key, g);
      if (cuts.has(p.key)) g++;
    });
    return m;
  }

  function move(keys: number[], toIndex: number) {
    const moving = pages.filter((p) => keys.includes(p.key));
    const rest = pages.filter((p) => !keys.includes(p.key));
    const before = pages.slice(0, toIndex).filter((p) => !keys.includes(p.key)).length;
    rest.splice(before, 0, ...moving);
    pages = rest;
  }

  function render() {
    io.disconnect();
    list.replaceChildren();
    const groups = o.cuts ? groupOf() : null;
    const srcs = o.sources();
    pages.forEach((p, i) => {
      const src = srcs.find((s) => s.id === p.src);
      const li = document.createElement('li');
      li.className = 'pg';
      li.dataset.key = String(p.key);
      li.tabIndex = 0;
      li.dataset.selected = String(selected.has(p.key));
      const name = o.label ? o.label(p, i) : `Page ${i + 1}${p.blank ? ', blank' : src && srcs.length > 1 ? `, ${src.name} page ${p.index + 1}` : ''}`;
      li.setAttribute('aria-label', name);
      li.draggable = true;
      const thumb = document.createElement('div');
      thumb.className = 'pg-thumb';
      if (p.blank) {
        const b = document.createElement('div');
        b.className = 'pg-blank';
        thumb.append(b);
      } else {
        const img = document.createElement('img');
        img.alt = '';
        img.draggable = false;
        const own = src ? (src.rots[p.index] || 0) : 0;
        img.style.transform = `rotate(${(own + p.rot) % 360}deg)`;
        if ((own + p.rot) % 180) img.style.maxWidth = img.style.maxHeight = '74%';
        thumb.append(img);
      }
      const num = document.createElement('div');
      num.className = 'pg-num';
      const n = document.createElement('span');
      n.textContent = String(i + 1);
      num.append(n);
      if (srcs.length > 1 || groups) {
        const badge = document.createElement('span');
        badge.className = 'pg-badge';
        const color = groups ? COLORS[groups.get(p.key)! % COLORS.length] : src?.color;
        badge.style.setProperty('--pg-color', color || '#fff');
        badge.textContent = groups ? `File ${groups.get(p.key)! + 1}` : p.blank ? 'Blank' : `${src ? srcs.indexOf(src) + 1 : ''}·${p.index + 1}`;
        if (!groups && src) badge.title = src.name;
        num.append(badge);
      }
      li.append(thumb, num);
      if (o.selectable) {
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'pg-check';
        cb.checked = selected.has(p.key);
        cb.setAttribute('aria-label', `Select page ${i + 1}`);
        cb.addEventListener('click', (e) => e.stopPropagation());
        cb.addEventListener('change', () => {
          if (cb.checked) selected.add(p.key);
          else selected.delete(p.key);
          lastClicked = p.key;
          li.dataset.selected = String(cb.checked);
          o.onChange?.();
        });
        li.append(cb);
      }
      if (o.tools) {
        const tools = document.createElement('div');
        tools.className = 'pg-tools';
        tools.append(
          iconBtn(`Turn page ${i + 1} left`, ICON.left, () => rotate([p.key], -90)),
          iconBtn(`Turn page ${i + 1} right`, ICON.right, () => rotate([p.key], 90)),
          iconBtn(`Copy page ${i + 1}`, ICON.dup, () => duplicate([p.key])),
          iconBtn(`Delete page ${i + 1}`, ICON.del, () => remove([p.key])),
        );
        if (!p.blank && src) tools.append(iconBtn(`Preview page ${i + 1}`, ICON.zoom, () => previewPage(src, p)));
        li.append(tools);
      }
      if (o.cuts && i < pages.length - 1) {
        const cut = document.createElement('button');
        cut.type = 'button';
        cut.className = 'pg-cut';
        cut.setAttribute('aria-pressed', String(cuts.has(p.key)));
        cut.setAttribute('aria-label', `Split after page ${i + 1}`);
        cut.innerHTML = `<span>${ICON.cut}</span>`;
        cut.addEventListener('click', (e) => {
          e.stopPropagation();
          save();
          if (cuts.has(p.key)) cuts.delete(p.key);
          else cuts.add(p.key);
          changed();
        });
        li.append(cut);
      }
      // Selecting
      li.addEventListener('click', (e) => {
        if (!o.selectable) return;
        if (e.shiftKey && lastClicked != null) {
          const a = pages.findIndex((x) => x.key === lastClicked);
          const [lo, hi] = a < i ? [a, i] : [i, a];
          for (let k = lo; k <= hi; k++) selected.add(pages[k].key);
        } else if (selected.has(p.key)) selected.delete(p.key);
        else selected.add(p.key);
        lastClicked = p.key;
        render();
        o.onChange?.();
        list.querySelector<HTMLElement>(`[data-key="${p.key}"]`)?.focus();
      });
      li.addEventListener('keydown', (e) => {
        if (e.target !== li) return;
        if ((e.key === ' ' || e.key === 'Enter') && o.selectable) {
          e.preventDefault();
          li.click();
        } else if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          e.preventDefault();
          const to = i + (e.key === 'ArrowLeft' ? -1 : 2);
          if (to < 0 || to > pages.length) return;
          save();
          move([p.key], to);
          changed();
          list.querySelector<HTMLElement>(`[data-key="${p.key}"]`)?.focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          (e.key === 'ArrowLeft' ? li.previousElementSibling : li.nextElementSibling)?.closest<HTMLElement>('.pg')?.focus();
        } else if ((e.key === 'Delete' || e.key === 'Backspace') && o.tools) {
          e.preventDefault();
          const next = pages[i + 1]?.key ?? pages[i - 1]?.key;
          remove([p.key]);
          if (next) list.querySelector<HTMLElement>(`[data-key="${next}"]`)?.focus();
        } else if (e.key.toLowerCase() === 'r' && o.tools && !e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          rotate([p.key], e.shiftKey ? -90 : 90);
          list.querySelector<HTMLElement>(`[data-key="${p.key}"]`)?.focus();
        }
      });
      // Dragging
      li.addEventListener('dragstart', (e) => {
        dragKeys = selected.has(p.key) && selected.size > 1 ? pages.filter((x) => selected.has(x.key)).map((x) => x.key) : [p.key];
        e.dataTransfer?.setData('text/plain', String(p.key));
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
        requestAnimationFrame(() => dragKeys.forEach((k) => list.querySelector(`[data-key="${k}"]`)?.classList.add('dragging')));
      });
      li.addEventListener('dragend', () => {
        dragKeys = [];
        list.querySelectorAll('.dragging, .drop-before, .drop-after').forEach((x) => x.classList.remove('dragging', 'drop-before', 'drop-after'));
      });
      li.addEventListener('dragover', (e) => {
        if (!dragKeys.length) return;
        e.preventDefault();
        e.stopPropagation();
        const r = li.getBoundingClientRect();
        const after = e.clientX > r.left + r.width / 2;
        list.querySelectorAll('.drop-before, .drop-after').forEach((x) => x.classList.remove('drop-before', 'drop-after'));
        li.classList.add(after ? 'drop-after' : 'drop-before');
      });
      li.addEventListener('drop', (e) => {
        if (!dragKeys.length) return;
        e.preventDefault();
        e.stopPropagation();
        const r = li.getBoundingClientRect();
        const after = e.clientX > r.left + r.width / 2;
        save();
        move(dragKeys, i + (after ? 1 : 0));
        dragKeys = [];
        changed();
      });
      o.decorate?.(li, p, src);
      list.append(li);
      if (!p.blank) io.observe(li);
    });
    if (o.insert && pages.length) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pg-insert';
      b.style.width = '100%';
      b.style.height = '100%';
      b.textContent = '+ Add pages';
      b.addEventListener('click', () => o.insert!(pages[pages.length - 1]?.key ?? null));
      li.append(b);
      list.append(li);
    }
  }
  let lastClicked: number | null = null;

  function rotate(keys: number[], by: number) {
    save();
    pages = pages.map((p) => (keys.includes(p.key) ? { ...p, rot: (((p.rot + by) % 360) + 360) % 360 } : p));
    changed();
  }
  function duplicate(keys: number[]) {
    save();
    const out: PageRef[] = [];
    for (const p of pages) {
      out.push(p);
      if (keys.includes(p.key)) out.push({ ...p, key: newKey() });
    }
    pages = out;
    changed();
  }
  function remove(keys: number[]) {
    save();
    pages = pages.filter((p) => !keys.includes(p.key));
    keys.forEach((k) => { selected.delete(k); cuts.delete(k); });
    changed();
  }

  async function previewPage(src: Source, p: PageRef) {
    const dlg = document.createElement('dialog');
    dlg.className = 'cmp-dialog';
    dlg.setAttribute('aria-label', 'Page preview');
    dlg.innerHTML = '<div class="cmp-dialog-head"><h2></h2><button type="button" class="btn btn-secondary btn-sm">Close</button></div><div class="checker" style="display:grid;place-items:center;padding:12px;border:2px solid var(--ink);border-radius:4px"><img alt="" style="max-width:100%;max-height:75vh;background:#fff" /></div>';
    dlg.querySelector('h2')!.textContent = `${src.name}, page ${p.index + 1}`;
    document.body.append(dlg);
    dlg.querySelector('button')!.addEventListener('click', () => dlg.close());
    dlg.addEventListener('close', () => dlg.remove());
    dlg.showModal();
    const url = await thumbFor(src, p.index, 900);
    const img = dlg.querySelector('img')!;
    img.src = url;
    img.style.transform = `rotate(${((src.rots[p.index] || 0) + p.rot) % 360}deg)`;
  }

  return {
    el: list,
    get pages() { return pages; },
    get cuts() { return cuts; },
    get selected() { return selected; },
    set(next: PageRef[], keepHistory = false) {
      if (keepHistory) save();
      pages = next;
      changed();
    },
    setCuts(next: Set<number>) {
      save();
      cuts = next;
      changed();
    },
    select(keys: number[]) {
      selected.clear();
      keys.forEach((k) => selected.add(k));
      render();
      o.onChange?.();
    },
    rotate,
    duplicate,
    remove,
    reverse() {
      save();
      pages = [...pages].reverse();
      changed();
    },
    insertAfter(afterKey: number | null, add: PageRef[]) {
      save();
      const i = afterKey == null ? pages.length : pages.findIndex((p) => p.key === afterKey) + 1;
      pages = [...pages.slice(0, i), ...add, ...pages.slice(i)];
      changed();
    },
    undo() {
      const s = undoStack.pop();
      if (!s) return false;
      redoStack.push(snapshot());
      pages = s.pages;
      cuts = new Set(s.cuts);
      changed();
      return true;
    },
    redo() {
      const s = redoStack.pop();
      if (!s) return false;
      undoStack.push(snapshot());
      pages = s.pages;
      cuts = new Set(s.cuts);
      changed();
      return true;
    },
    get canUndo() { return undoStack.length > 0; },
    get canRedo() { return redoStack.length > 0; },
    /** Pages split into groups at the scissor cuts. */
    groups(): PageRef[][] {
      const out: PageRef[][] = [[]];
      pages.forEach((p, i) => {
        out[out.length - 1].push(p);
        if (cuts.has(p.key) && i < pages.length - 1) out.push([]);
      });
      return out.filter((g) => g.length);
    },
    render,
    zoom(px: number) {
      list.style.setProperty('--pg-size', `${px}px`);
    },
  };
}

// ---------- Building a PDF from page refs ----------
const libCache = new WeakMap<Source, Promise<PDFDocument>>();
function libOf(src: Source) {
  let p = libCache.get(src);
  if (!p) {
    p = src.file.arrayBuffer().then((b) => PDFDocument.load(b, { ignoreEncryption: true }));
    libCache.set(src, p);
  }
  return p;
}

const PAPER: Record<string, [number, number]> = { a4: [595.28, 841.89], letter: [612, 792] };

/** Makes a new PDF from pages of any sources. normalize fits every page onto A4 or Letter. */
export async function buildPdf(
  sources: Source[],
  pages: PageRef[],
  opts: { normalize?: '' | 'a4' | 'letter'; onPage?: (i: number, n: number) => void; signal?: { cancelled: boolean } } = {},
): Promise<Uint8Array> {
  const out = await PDFDocument.create();
  const embeddedImages = new Map<number, Awaited<ReturnType<PDFDocument['embedJpg']>>>();
  for (let i = 0; i < pages.length; i++) {
    if (opts.signal?.cancelled) throw new Error('Stopped.');
    opts.onPage?.(i, pages.length);
    const p = pages[i];
    if (p.blank) {
      out.addPage(p.blank);
      continue;
    }
    const src = sources.find((s) => s.id === p.src)!;
    if (src.kind === 'image') {
      let img = embeddedImages.get(src.id);
      if (!img) {
        const f = src.file;
        if (f.type === 'image/jpeg') img = await out.embedJpg(new Uint8Array(await f.arrayBuffer()));
        else if (f.type === 'image/png') img = await out.embedPng(new Uint8Array(await f.arrayBuffer()));
        else {
          const l = await loadImage(f);
          const b = await canvasToBlob(drawToCanvas(l, l.width, l.height, '#ffffff'), 'image/jpeg', 0.92);
          l.close();
          img = await out.embedJpg(new Uint8Array(await b!.arrayBuffer()));
        }
        embeddedImages.set(src.id, img);
      }
      let [w, h] = [img.width * 0.75, img.height * 0.75];
      if (opts.normalize) {
        [w, h] = PAPER[opts.normalize];
        if (img.width > img.height) [w, h] = [h, w];
      }
      const page = out.addPage([w, h]);
      const s = Math.min(w / img.width, h / img.height);
      page.drawImage(img, { x: (w - img.width * s) / 2, y: (h - img.height * s) / 2, width: img.width * s, height: img.height * s });
      if (p.rot) page.setRotation(degrees(p.rot));
      continue;
    }
    const doc = await libOf(src);
    if (opts.normalize) {
      const [em] = await out.embedPages([doc.getPage(p.index)]);
      let [w, h] = PAPER[opts.normalize];
      const own = src.rots[p.index] || 0;
      const landscape = own % 180 ? em.height > em.width : em.width > em.height;
      if (landscape) [w, h] = [h, w];
      const page = out.addPage([w, h]);
      const s = Math.min(w / em.width, h / em.height);
      page.drawPage(em, { x: (w - em.width * s) / 2, y: (h - em.height * s) / 2, width: em.width * s, height: em.height * s });
      const total = (own + p.rot) % 360;
      if (total) page.setRotation(degrees(total));
    } else {
      const [copied] = await out.copyPages(doc, [p.index]);
      const page = out.addPage(copied);
      if (p.rot) page.setRotation(degrees((((page.getRotation().angle + p.rot) % 360) + 360) % 360));
    }
  }
  return out.save({ useObjectStreams: true });
}

// ---------- Staged progress ----------
export function createRun(host: HTMLElement) {
  const box = document.createElement('div');
  box.className = 'run-box';
  box.hidden = true;
  box.setAttribute('role', 'status');
  box.innerHTML = '<ol class="steps"></ol><div class="run-line"><b class="run-label"></b><span class="muted run-detail"></span><span class="grow"></span></div><progress class="progress" max="100"></progress>';
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'btn btn-ghost btn-sm';
  cancel.textContent = 'Cancel';
  box.querySelector('.grow')!.append(cancel);
  host.append(box);
  const steps = box.querySelector('ol')!;
  const bar = box.querySelector('progress')!;
  let signal = { cancelled: false };
  let started = 0;
  cancel.addEventListener('click', () => (signal.cancelled = true));
  return {
    start(names: string[]) {
      signal = { cancelled: false };
      started = performance.now();
      steps.replaceChildren(...names.map((n) => { const li = document.createElement('li'); li.textContent = n; return li; }));
      box.hidden = false;
      bar.value = 0;
      return signal;
    },
    step(i: number, label: string, pct?: number) {
      [...steps.children].forEach((li, k) => ((li as HTMLElement).dataset.state = k < i ? 'done' : k === i ? 'active' : ''));
      box.querySelector('.run-label')!.textContent = label;
      if (pct == null) bar.removeAttribute('value');
      else bar.value = Math.round(pct * 100);
      let eta = '';
      if (pct && pct > 0.05 && pct < 1) {
        const left = ((performance.now() - started) / pct) * (1 - pct) / 1000;
        eta = left > 1 ? `about ${left < 60 ? Math.ceil(left) + ' s' : Math.ceil(left / 60) + ' min'} left` : '';
      }
      box.querySelector('.run-detail')!.textContent = eta;
    },
    done() {
      box.hidden = true;
    },
    get signal() { return signal; },
  };
}

// ---------- Results ----------
export type Out = { name: string; blob: Blob };

const PDF_NEXT = [
  { slug: 'merge-pdf', label: 'Merge' },
  { slug: 'split-pdf', label: 'Split' },
  { slug: 'compress-pdf', label: 'Compress' },
  { slug: 'pdf-page-organizer', label: 'Organize' },
  { slug: 'pdf-to-images', label: 'To pictures' },
];

export function previewPdf(blob: Blob, title: string) {
  const url = URL.createObjectURL(blob);
  const dlg = document.createElement('dialog');
  dlg.className = 'cmp-dialog';
  dlg.setAttribute('aria-label', `Preview ${title}`);
  dlg.innerHTML = '<div class="cmp-dialog-head"><h2></h2><button type="button" class="btn btn-secondary btn-sm">Close</button></div><iframe class="preview-frame"></iframe>';
  dlg.querySelector('h2')!.textContent = title;
  const frame = dlg.querySelector('iframe')!;
  frame.title = `Preview of ${title}`;
  frame.src = url;
  document.body.append(dlg);
  dlg.querySelector('button')!.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => { dlg.remove(); URL.revokeObjectURL(url); });
  dlg.showModal();
}

/** Shows the results drawer. before is the total input size, for the size change. */
export function showResults(host: HTMLElement, outs: Out[], o: { before?: number; zipName: string; title?: string; next?: { slug: string; label: string }[]; extra?: HTMLElement }) {
  host.replaceChildren();
  host.className = 'results';
  host.hidden = false;
  const head = document.createElement('div');
  head.className = 'results-head';
  const h = document.createElement('h2');
  const total = outs.reduce((s, x) => s + x.blob.size, 0);
  h.textContent = o.title ?? (outs.length === 1 ? 'Your file is ready' : `${outs.length} files are ready`);
  head.append(h);
  if (o.before) {
    const pct = Math.round((1 - total / o.before) * 100);
    const d = document.createElement('span');
    d.className = `stat-pill ${pct > 0 ? 'good' : pct < 0 ? 'bad' : ''}`;
    d.textContent = `${formatBytes(o.before)} → ${formatBytes(total)}${pct ? `, ${Math.abs(pct)}% ${pct > 0 ? 'smaller' : 'bigger'}` : ''}`;
    head.append(d);
  }
  const grow = document.createElement('span');
  grow.className = 'grow';
  grow.style.marginLeft = 'auto';
  if (outs.length > 1) {
    const zip = document.createElement('button');
    zip.type = 'button';
    zip.className = 'btn btn-sm';
    zip.textContent = 'Download all as ZIP';
    zip.addEventListener('click', async () => {
      const entries: Record<string, Uint8Array> = {};
      for (const x of outs) entries[x.name] = new Uint8Array(await x.blob.arrayBuffer());
      downloadBlob(o.zipName, new Blob([zipSync(entries, { level: 0 }) as BlobPart], { type: 'application/zip' }));
    });
    grow.append(zip);
  }
  head.append(grow);
  host.append(head);
  if (o.extra) host.append(o.extra);
  const ul = document.createElement('ul');
  ul.className = 'results-list';
  outs.forEach((x) => {
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = x.name;
    const size = document.createElement('span');
    size.className = 'stat-pill';
    size.textContent = formatBytes(x.blob.size);
    const dl = document.createElement('button');
    dl.type = 'button';
    dl.className = outs.length === 1 ? 'btn btn-sm' : 'btn btn-secondary btn-sm';
    dl.textContent = 'Download';
    dl.setAttribute('aria-label', `Download ${x.name}`);
    dl.addEventListener('click', () => downloadBlob(x.name, x.blob));
    li.append(b, size);
    if (x.blob.type === 'application/pdf') {
      const pv = document.createElement('button');
      pv.type = 'button';
      pv.className = 'btn btn-ghost btn-sm';
      pv.textContent = 'Preview';
      pv.setAttribute('aria-label', `Preview ${x.name}`);
      pv.addEventListener('click', () => previewPdf(x.blob, x.name));
      li.append(pv);
    }
    li.append(dl);
    ul.append(li);
  });
  host.append(ul);
  const next = (o.next ?? PDF_NEXT).filter((n) => n.slug !== location.pathname.split('/').filter(Boolean).pop()).slice(0, 4);
  if (next.length) {
    const bar = document.createElement('div');
    bar.className = 'continue';
    const s = document.createElement('span');
    s.textContent = 'Continue in';
    bar.append(s);
    next.forEach((n) => {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'chip';
      c.textContent = n.label;
      c.setAttribute('aria-label', `Continue in ${n.label} with ${outs.length === 1 ? 'this file' : 'these files'}`);
      c.addEventListener('click', async () => {
        await putHandoff({ files: outs.map((x) => new File([x.blob], x.name, { type: x.blob.type })) });
        location.href = `/tools/${n.slug}/?drop=1`;
      });
      bar.append(c);
    });
    host.append(bar);
  }
  host.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

export const pdfBlob = (bytes: Uint8Array) => new Blob([bytes as BlobPart], { type: 'application/pdf' });
