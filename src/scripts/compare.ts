// Before and after compare: a split slider over two pictures, checkerboard behind, fit or 100% zoom,
// and hold Space to peek at the original. Used inline by editors and in a dialog by the batch queue.
import '../styles/workbench.css';

type Src = Blob | HTMLCanvasElement | string;

export type Compare = {
  el: HTMLElement;
  set: (before: Src | null, after: Src | null) => void;
  destroy: () => void;
};

let uid = 0;

function toUrl(src: Src): { url: string; revoke: boolean } {
  if (typeof src === 'string') return { url: src, revoke: false };
  if (src instanceof HTMLCanvasElement) return { url: src.toDataURL('image/png'), revoke: false };
  return { url: URL.createObjectURL(src), revoke: true };
}

/** Builds a compare view inside host. Labels default to Before and After. */
export function createCompare(host: HTMLElement, opts: { before?: string; after?: string } = {}): Compare {
  const id = ++uid;
  const root = document.createElement('div');
  root.className = 'cmp';
  root.dataset.zoom = '0';
  root.innerHTML = `
    <div class="cmp-stage checker" tabindex="0" role="group" aria-label="Before and after picture. Hold Space to see the original.">
      <div class="cmp-frame">
        <img class="cmp-before" alt="" />
        <img class="cmp-after" alt="" />
        <span class="cmp-line" aria-hidden="true"></span>
        <span class="cmp-tag l">${opts.before ?? 'Before'}</span>
        <span class="cmp-tag r">${opts.after ?? 'After'}</span>
      </div>
    </div>
    <div class="cmp-bar">
      <label class="muted" for="cmp-range-${id}">Split</label>
      <input id="cmp-range-${id}" class="range" type="range" min="0" max="100" value="50" />
      <div class="seg" role="group" aria-label="Zoom">
        <button type="button" data-z="0" aria-pressed="true">Fit</button>
        <button type="button" data-z="1" aria-pressed="false">100%</button>
      </div>
      <span class="kbd-hint">Hold Space to see the original</span>
    </div>`;
  host.append(root);
  const stage = root.querySelector<HTMLElement>('.cmp-stage')!;
  const frame = root.querySelector<HTMLElement>('.cmp-frame')!;
  const imgB = root.querySelector<HTMLImageElement>('.cmp-before')!;
  const imgA = root.querySelector<HTMLImageElement>('.cmp-after')!;
  const range = root.querySelector<HTMLInputElement>('input')!;
  let urls: string[] = [];
  let natW = 0;
  let natH = 0;

  const setSplit = (v: number) => {
    const p = Math.max(0, Math.min(100, v));
    frame.style.setProperty('--split', `${p}%`);
    range.value = String(Math.round(p));
  };
  setSplit(50);

  const layout = () => {
    if (!natW) return;
    if (root.dataset.zoom === '1') {
      frame.style.width = `${natW}px`;
      frame.style.height = `${natH}px`;
    } else {
      const maxW = stage.clientWidth || host.clientWidth || 600;
      const maxH = Math.min(window.innerHeight * 0.7, 720) - 4;
      const s = Math.min(1, maxW / natW, maxH / natH);
      frame.style.width = `${Math.round(natW * s)}px`;
      frame.style.height = `${Math.round(natH * s)}px`;
    }
  };

  const ro = new ResizeObserver(layout);
  ro.observe(stage);

  range.addEventListener('input', () => setSplit(Number(range.value)));
  root.querySelectorAll<HTMLButtonElement>('.seg button').forEach((b) =>
    b.addEventListener('click', () => {
      root.dataset.zoom = b.dataset.z!;
      root.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      layout();
    }),
  );

  let dragging = false;
  const fromPointer = (e: PointerEvent) => {
    const r = frame.getBoundingClientRect();
    setSplit(((e.clientX - r.left) / r.width) * 100);
  };
  frame.addEventListener('pointerdown', (e) => {
    dragging = true;
    frame.setPointerCapture(e.pointerId);
    fromPointer(e);
  });
  frame.addEventListener('pointermove', (e) => dragging && fromPointer(e));
  frame.addEventListener('pointerup', () => (dragging = false));
  frame.addEventListener('pointercancel', () => (dragging = false));

  // Space held anywhere (outside form fields) shows the original.
  const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input:not([type="range"]), textarea, select, [contenteditable="true"]');
  const down = (e: KeyboardEvent) => {
    if (e.code !== 'Space' || isField(e.target) || !root.isConnected || !root.offsetParent) return;
    if (e.target instanceof HTMLButtonElement && !stage.contains(e.target)) return;
    e.preventDefault();
    root.dataset.peek = 'on';
  };
  const up = (e: KeyboardEvent) => {
    if (e.code === 'Space') delete root.dataset.peek;
  };
  addEventListener('keydown', down);
  addEventListener('keyup', up);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit(Number(range.value) + (e.key === 'ArrowLeft' ? -5 : 5));
    }
  });

  const set = (before: Src | null, after: Src | null) => {
    urls.forEach(URL.revokeObjectURL);
    urls = [];
    const load = (img: HTMLImageElement, src: Src | null) => {
      if (!src) {
        img.removeAttribute('src');
        return;
      }
      const u = toUrl(src);
      if (u.revoke) urls.push(u.url);
      img.src = u.url;
    };
    load(imgB, before);
    load(imgA, after ?? before);
    const ref = after ? imgA : imgB;
    const done = () => {
      natW = ref.naturalWidth;
      natH = ref.naturalHeight;
      layout();
    };
    if (ref.complete && ref.naturalWidth) done();
    else ref.addEventListener('load', done, { once: true });
  };

  return {
    el: root,
    set,
    destroy() {
      ro.disconnect();
      removeEventListener('keydown', down);
      removeEventListener('keyup', up);
      urls.forEach(URL.revokeObjectURL);
      root.remove();
    },
  };
}

/** Opens a dialog with a before and after compare of two pictures. */
export function openCompareDialog(title: string, before: Blob, after: Blob, extra?: string) {
  const dlg = document.createElement('dialog');
  dlg.className = 'cmp-dialog';
  dlg.setAttribute('aria-label', `Compare ${title}`);
  const head = document.createElement('div');
  head.className = 'cmp-dialog-head';
  const h = document.createElement('h2');
  h.textContent = title;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn-secondary btn-sm';
  close.textContent = 'Close';
  head.append(h, close);
  dlg.append(head);
  if (extra) {
    const p = document.createElement('p');
    p.className = 'muted';
    p.style.margin = '0 0 8px';
    p.textContent = extra;
    dlg.append(p);
  }
  document.body.append(dlg);
  const cmp = createCompare(dlg);
  const end = () => {
    cmp.destroy();
    dlg.remove();
  };
  close.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', end);
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.showModal();
  cmp.set(before, after);
  cmp.el.querySelector<HTMLElement>('.cmp-stage')!.focus();
}
