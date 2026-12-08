// Developer tool shell: line numbers, live size bar, action bar (Paste, Auto run, Download),
// and shortcuts (Ctrl or Cmd Enter runs, Ctrl or Cmd Shift C copies the result).
// It only wraps the textareas a tool already has, so every tool keeps working on its own.
import { copyText } from './tool-utils';
import { modName } from './platform';

const fmt = (n: number) => n.toLocaleString('en-US');
const bytesOf = (s: string) => new TextEncoder().encode(s).length;
const sizeLabel = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);

function init(ws: HTMLElement) {
  const areas = [...ws.querySelectorAll<HTMLTextAreaElement>('.split textarea')];
  if (!areas.length) return;
  const input = ws.querySelector<HTMLTextAreaElement>('#input') ?? areas.find((a) => !a.readOnly) ?? null;
  const output = ws.querySelector<HTMLTextAreaElement>('#output') ?? areas.find((a) => a.readOnly) ?? null;

  areas.filter((a) => !a.classList.contains('prose')).forEach(enhance);

  // Action bar above the editors.
  const primary = [...ws.querySelectorAll<HTMLButtonElement>('.controls .btn')].filter((b) => !/btn-(secondary|ghost)/.test(b.className));
  const single = primary.length === 1 && ws.querySelectorAll('.controls button').length <= 2 ? primary[0] : null;
  const bar = document.createElement('div');
  bar.className = 'dev-bar';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Editor actions');
  bar.innerHTML = `
    ${input ? '<button type="button" class="btn btn-secondary btn-sm" data-act="paste">Paste</button>' : ''}
    ${single ? '<label class="dev-auto"><input type="checkbox" data-act="auto" /> Auto run</label>' : ''}
    ${output && !ws.querySelector('#download') ? '<button type="button" class="btn btn-secondary btn-sm" data-act="download">Download</button>' : ''}
    ${single ? `<span class="dev-keys muted" aria-hidden="true">${modName}+Enter run · ${modName}+Shift+C copy</span>` : ''}`;
  ws.prepend(bar);

  const live = document.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('role', 'status');
  bar.after(live);
  const say = (m: string) => { live.textContent = ''; setTimeout(() => (live.textContent = m), 30); };

  const run = () => single?.click();
  const auto = bar.querySelector<HTMLInputElement>('[data-act="auto"]');
  if (auto) {
    try { auto.checked = localStorage.getItem('toolkit:dev-auto') === '1'; } catch {}
    auto.addEventListener('change', () => {
      try { localStorage.setItem('toolkit:dev-auto', auto.checked ? '1' : '0'); } catch {}
      if (auto.checked) run();
    });
    let t: number | undefined;
    input?.addEventListener('input', () => {
      if (!auto.checked || !input.value.trim()) return;
      clearTimeout(t);
      t = window.setTimeout(run, 350);
    });
  }

  bar.querySelector('[data-act="paste"]')?.addEventListener('click', async () => {
    if (!input) return;
    try {
      input.value = await navigator.clipboard.readText();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      say('Pasted');
      if (auto?.checked) run();
    } catch {
      input.focus();
      say(`Clipboard is blocked here. Press ${modName}+V in the box instead.`);
    }
  });

  bar.querySelector('[data-act="download"]')?.addEventListener('click', () => {
    if (!output?.value) return say('Nothing to download yet');
    const url = URL.createObjectURL(new Blob([output.value], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${document.querySelector('main')?.getAttribute('data-tool-slug') || 'result'}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  addEventListener('keydown', async (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key === 'Enter' && single) { e.preventDefault(); run(); }
    else if (mod && e.shiftKey && e.key.toLowerCase() === 'c' && output?.value) {
      e.preventDefault();
      await copyText(output.value);
      say('Result copied');
    }
  });
}

// Line number gutter plus a size bar under one textarea.
function enhance(ta: HTMLTextAreaElement) {
  const wrap = document.createElement('div');
  wrap.className = 'code-wrap';
  const gutter = document.createElement('div');
  gutter.className = 'code-gutter';
  gutter.setAttribute('aria-hidden', 'true');
  const stats = document.createElement('div');
  stats.className = 'code-stats muted';
  stats.setAttribute('aria-hidden', 'true');
  ta.before(wrap);
  wrap.append(gutter, ta);
  wrap.after(stats);
  ta.wrap = 'off';
  ta.classList.add('code-ta');

  let last = -1;
  const paint = () => {
    const v = ta.value;
    const lines = v ? v.split('\n').length : 0;
    if (lines !== last) {
      last = lines;
      gutter.textContent = Array.from({ length: Math.max(lines, 1) }, (_, i) => i + 1).join('\n');
    }
    stats.textContent = v ? `${fmt(lines)} ${lines === 1 ? 'line' : 'lines'} · ${fmt(v.length)} chars · ${sizeLabel(bytesOf(v))}` : 'Empty';
    gutter.scrollTop = ta.scrollTop;
  };
  ta.addEventListener('input', paint);
  ta.addEventListener('scroll', () => (gutter.scrollTop = ta.scrollTop));
  // Tools set the result in code, which fires no event, so watch the value setter too.
  const desc = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!;
  Object.defineProperty(ta, 'value', {
    get() { return desc.get!.call(this); },
    set(v) { desc.set!.call(this, v); paint(); },
    configurable: true,
  });
  paint();
}

const head = document.querySelector<HTMLElement>('.tool-head');
const ws = document.querySelector<HTMLElement>('.workspace');
if (head?.dataset.category === 'developer' && ws) init(ws);
