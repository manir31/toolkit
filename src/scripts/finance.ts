// Shared pieces for the Business calculators (FinancialCalcShell):
// currency switcher that remembers the choice, synced number and slider fields,
// small SVG charts (donut, stacked area, lines) and CSV export.
import { downloadText } from './tool-utils';

export const CURRENCIES: [code: string, name: string][] = [
  ['USD', 'US dollar'], ['EUR', 'Euro'], ['GBP', 'British pound'], ['INR', 'Indian rupee'],
  ['CAD', 'Canadian dollar'], ['AUD', 'Australian dollar'], ['JPY', 'Japanese yen'], ['CNY', 'Chinese yuan'],
  ['SGD', 'Singapore dollar'], ['AED', 'UAE dirham'], ['ZAR', 'South African rand'], ['BRL', 'Brazilian real'],
  ['MXN', 'Mexican peso'], ['NGN', 'Nigerian naira'], ['PHP', 'Philippine peso'], ['IDR', 'Indonesian rupiah'],
  ['MYR', 'Malaysian ringgit'], ['PKR', 'Pakistani rupee'], ['BDT', 'Bangladeshi taka'], ['LKR', 'Sri Lankan rupee'],
  ['CHF', 'Swiss franc'], ['SEK', 'Swedish krona'], ['NZD', 'New Zealand dollar'], ['KRW', 'South Korean won'],
];
const KEY = 'toolkit:currency';
const REGION: Record<string, string> = { IN: 'INR', GB: 'GBP', US: 'USD', CA: 'CAD', AU: 'AUD', JP: 'JPY', CN: 'CNY', SG: 'SGD', AE: 'AED', ZA: 'ZAR', BR: 'BRL', MX: 'MXN', NG: 'NGN', PH: 'PHP', ID: 'IDR', MY: 'MYR', PK: 'PKR', BD: 'BDT', LK: 'LKR', CH: 'CHF', SE: 'SEK', NZ: 'NZD', KR: 'KRW', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', IE: 'EUR', PT: 'EUR', AT: 'EUR', BE: 'EUR', FI: 'EUR' };

export function getCurrency(): string {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved;
  } catch { /* blocked */ }
  const region = (navigator.language.split('-')[1] ?? '').toUpperCase();
  return REGION[region] ?? 'USD';
}

/** Fills a <select> with currencies, picks the saved one and calls onChange when it changes. */
export function currencySelect(sel: HTMLSelectElement, onChange: () => void) {
  sel.replaceChildren(...CURRENCIES.map(([c, n]) => new Option(`${c} · ${n}`, c)));
  sel.value = getCurrency();
  sel.addEventListener('change', () => {
    try { localStorage.setItem(KEY, sel.value); } catch {}
    onChange();
  });
}

const fmtCache = new Map<string, Intl.NumberFormat>();
export function money(n: number, cur: string, compact = false): string {
  const k = `${cur}${compact}`;
  let f = fmtCache.get(k);
  if (!f) {
    const locale = cur === 'INR' ? 'en-IN' : 'en-US';
    const zero = ['JPY', 'KRW', 'IDR'].includes(cur);
    f = new Intl.NumberFormat(locale, compact ? { style: 'currency', currency: cur, notation: 'compact', maximumFractionDigits: 1 } : { style: 'currency', currency: cur, maximumFractionDigits: zero ? 0 : 2, minimumFractionDigits: zero ? 0 : 2 });
    fmtCache.set(k, f);
  }
  return Number.isFinite(n) ? f.format(n) : '—';
}

export const num = (n: number, d = 2) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d }) : '—');

/**
 * Keeps every [data-slider] block in root in sync: a number box and a range slider share one value.
 * Typing past the slider's end stretches the slider.
 */
export function bindSliders(root: ParentNode, onChange: () => void) {
  root.querySelectorAll<HTMLElement>('[data-slider]').forEach((box) => {
    const n = box.querySelector<HTMLInputElement>('input[type="number"]')!;
    const r = box.querySelector<HTMLInputElement>('input[type="range"]')!;
    n.addEventListener('input', () => {
      const v = n.valueAsNumber;
      if (Number.isFinite(v)) {
        if (v > Number(r.max)) r.max = String(v);
        r.value = String(v);
      }
      onChange();
    });
    r.addEventListener('input', () => {
      n.value = r.value;
      onChange();
    });
  });
}

/** Saves and restores simple input values for a tool in this browser. */
export function rememberInputs(key: string, ids: string[], onLoad?: () => void) {
  const full = `toolkit:calc:${key}`;
  try {
    const saved = JSON.parse(localStorage.getItem(full) || 'null') as Record<string, string> | null;
    if (saved) {
      for (const id of ids) {
        const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
        if (el && saved[id] !== undefined) {
          if (el instanceof HTMLInputElement && el.type === 'checkbox') el.checked = saved[id] === '1';
          else el.value = saved[id];
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
      onLoad?.();
    }
  } catch { /* ignore */ }
  let t = 0;
  const save = () => {
    clearTimeout(t);
    t = window.setTimeout(() => {
      const out: Record<string, string> = {};
      for (const id of ids) {
        const el = document.getElementById(id) as HTMLInputElement | null;
        if (el) out[id] = el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value;
      }
      try { localStorage.setItem(full, JSON.stringify(out)); } catch {}
    }, 400);
  };
  ids.forEach((id) => document.getElementById(id)?.addEventListener('input', save));
  ids.forEach((id) => document.getElementById(id)?.addEventListener('change', save));
}

const NS = 'http://www.w3.org/2000/svg';
function el(tag: string, attrs: Record<string, string | number>, parent?: Element) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent?.append(e);
  return e;
}

export type Part = { value: number; cls: string; label?: string };

/** Draws a donut chart into an <svg> with viewBox 0 0 160 160. */
export function donut(svg: SVGSVGElement, parts: Part[], center: [string, string] = ['', '']) {
  svg.replaceChildren();
  svg.setAttribute('viewBox', '0 0 160 160');
  const total = parts.reduce((s, p) => s + Math.max(p.value, 0), 0);
  const R = 62, C = 2 * Math.PI * R;
  el('circle', { cx: 80, cy: 80, r: R, fill: 'none', stroke: 'var(--color-bg-secondary)', 'stroke-width': 26 }, svg);
  let off = 0;
  for (const p of parts) {
    if (!(p.value > 0) || !total) continue;
    const len = (p.value / total) * C;
    const c = el('circle', { cx: 80, cy: 80, r: R, fill: 'none', class: p.cls, stroke: 'var(--c)', 'stroke-width': 26, 'stroke-dasharray': `${len} ${C - len}`, 'stroke-dashoffset': -off, transform: 'rotate(-90 80 80)' }, svg);
    if (p.label) el('title', {}, c).textContent = p.label;
    off += len;
  }
  el('circle', { cx: 80, cy: 80, r: R + 13, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
  el('circle', { cx: 80, cy: 80, r: R - 13, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
  const g = el('g', { class: 'donut-center' }, svg);
  const t1 = el('text', { x: 80, y: 78, 'text-anchor': 'middle', style: 'font:800 17px var(--font-display);fill:var(--color-text-primary)' }, g);
  t1.textContent = center[0];
  const t2 = el('text', { x: 80, y: 96, 'text-anchor': 'middle' }, g);
  t2.textContent = center[1];
}

export type Series = { values: number[]; cls: string; label: string; dashed?: boolean };

/** Rounds a step up to 1, 2, 2.5 or 5 times a power of ten. */
function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const f = v / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}

/**
 * Line or stacked area chart. xLabels has one label per point.
 * mode 'stack' fills areas stacked, 'line' draws lines. fmtY formats the axis.
 */
export function chart(svg: SVGSVGElement, xLabels: string[], series: Series[], opts: { mode: 'stack' | 'line'; fmtY: (n: number) => string; marker?: { x: number; label: string }; zones?: boolean }) {
  svg.replaceChildren();
  const W = 520, H = 240, L = 64, R = 12, T = 12, B = 28;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const n = xLabels.length;
  if (n < 2) return;
  const tops = opts.mode === 'stack' ? xLabels.map((_, i) => series.reduce((s, se) => s + Math.max(se.values[i] ?? 0, 0), 0)) : series.flatMap((s) => s.values);
  const hi = Math.max(...tops, 0);
  const lo = opts.mode === 'line' ? Math.min(0, ...series.flatMap((s) => s.values)) : 0;
  const stepY = niceMax((hi - lo) / 4 || 1);
  const ymin = Math.floor(lo / stepY) * stepY;
  const ymax = Math.max(Math.ceil(hi / stepY) * stepY, ymin + stepY);
  const ticks = Math.round((ymax - ymin) / stepY);
  const x = (i: number) => L + (i / (n - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - ymin) / (ymax - ymin || 1)) * (H - T - B);
  for (let k = 0; k <= ticks; k++) {
    const v = ymin + stepY * k;
    el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'grid' }, svg);
    el('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = opts.fmtY(v);
  }
  if (ymin < 0) el('line', { x1: L, x2: W - R, y1: y(0), y2: y(0), class: 'axis', 'stroke-width': 2 }, svg);
  const step = Math.max(1, Math.ceil(n / 8));
  xLabels.forEach((lab, i) => {
    if (i % step === 0 || i === n - 1) el('text', { x: x(i), y: H - 8, 'text-anchor': 'middle' }, svg).textContent = lab;
  });
  if (opts.mode === 'stack') {
    const base = new Array(n).fill(0);
    for (const s of series) {
      const topPts = s.values.map((v, i) => `${x(i)},${y(base[i] + Math.max(v, 0))}`);
      const basePts = base.map((b, i) => `${x(i)},${y(b)}`).reverse();
      const poly = el('polygon', { points: [...topPts, ...basePts].join(' '), class: s.cls, fill: 'var(--c)', stroke: 'var(--ink)', 'stroke-width': 1.5 }, svg);
      el('title', {}, poly).textContent = s.label;
      s.values.forEach((v, i) => (base[i] += Math.max(v, 0)));
    }
  } else {
    for (const s of series) {
      const pl = el('polyline', { points: s.values.map((v, i) => `${x(i)},${y(v)}`).join(' '), class: s.cls, fill: 'none', stroke: 'var(--c)', 'stroke-width': 3, 'stroke-linejoin': 'round', ...(s.dashed ? { 'stroke-dasharray': '6 5' } : {}) }, svg);
      el('title', {}, pl).textContent = s.label;
    }
  }
  el('line', { x1: L, x2: L, y1: T, y2: H - B, class: 'axis', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
  el('line', { x1: L, x2: W - R, y1: H - B, y2: H - B, class: 'axis', stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
  if (opts.marker && opts.marker.x >= 0 && opts.marker.x <= n - 1) {
    const mx = L + (opts.marker.x / (n - 1)) * (W - L - R);
    el('line', { x1: mx, x2: mx, y1: T, y2: H - B, stroke: '#ff3b6b', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, svg);
    const lab = el('text', { x: Math.min(mx + 6, W - 120), y: T + 12, style: 'fill:var(--color-text-primary);font-weight:800' }, svg);
    lab.textContent = opts.marker.label;
  }
}

/** Fills a legend list: [class, label, value]. */
export function legend(ul: HTMLElement, rows: [string, string, string][]) {
  ul.replaceChildren(
    ...rows.map(([cls, label, value]) => {
      const li = document.createElement('li');
      const a = document.createElement('span');
      const dot = document.createElement('i');
      dot.className = `swatch-dot ${cls}`;
      a.append(dot, label);
      const b = document.createElement('b');
      b.textContent = value;
      li.append(a, b);
      return li;
    }),
  );
}

export function downloadCsv(filename: string, rows: (string | number)[][]) {
  const cell = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  downloadText(filename, rows.map((r) => r.map(cell).join(',')).join('\n') + '\n', 'text/csv');
}
