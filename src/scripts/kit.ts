// Helpers for the kit components (Seg, PreviewStage, CodeExport, PresetStrip) and colour maths shared by Design tools.
import { copyText, downloadText, setStatus } from './tool-utils';

/* ---------- Components ---------- */

/** Current value of a Seg (radio group) and a way to listen for changes. */
export function seg(root: HTMLElement | null, onChange?: (v: string) => void) {
  const inputs = () => [...(root?.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? [])];
  if (onChange) inputs().forEach((i) => i.addEventListener('change', () => i.checked && onChange(i.value)));
  return {
    get value() {
      return inputs().find((i) => i.checked)?.value ?? '';
    },
    set value(v: string) {
      inputs().forEach((i) => (i.checked = i.value === v));
    },
  };
}

/** Wires a CodeExport block. Call set() with code for each format. */
export function codeExport(root: HTMLElement, status: HTMLElement) {
  let map: Record<string, string> = {};
  const out = root.querySelector('code')!;
  const exts = JSON.parse(root.dataset.exts || '{}') as Record<string, string>;
  const choice = seg(root.querySelector('.seg'), () => show());
  const show = () => (out.textContent = map[choice.value] ?? '');
  root.querySelector('[data-copy]')!.addEventListener('click', () => copyText(map[choice.value] ?? '', status));
  root.querySelector('[data-download]')!.addEventListener('click', () => {
    const text = map[choice.value];
    if (!text) return setStatus(status, 'error', 'There is nothing to download yet.');
    downloadText(`${root.dataset.file || 'code'}${choice.value === 'css' || exts[choice.value] === 'css' ? '' : '-' + choice.value}.${exts[choice.value] || 'txt'}`, text);
  });
  return {
    set(m: Record<string, string>) {
      map = m;
      show();
    },
    get format() {
      return choice.value;
    },
  };
}

export type Preset = { label: string; swatch?: string; apply: () => void };

/** Fills a PresetStrip with buttons. The pressed one is marked until something else changes. */
export function presetStrip(root: HTMLElement, items: Preset[]) {
  root.replaceChildren();
  const buttons = items.map((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'preset-btn' + (p.swatch ? '' : ' text-only');
    b.setAttribute('aria-pressed', 'false');
    if (p.swatch) {
      const sw = document.createElement('span');
      sw.className = 'sw';
      sw.setAttribute('aria-hidden', 'true');
      sw.style.cssText = p.swatch;
      b.append(sw);
    }
    b.append(p.label);
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      p.apply();
    });
    root.append(b);
    return b;
  });
  return { clear: () => buttons.forEach((x) => x.setAttribute('aria-pressed', 'false')) };
}

/** Writes the size of an element (W x H) into a PreviewStage readout. */
export function watchSize(stage: HTMLElement, target: HTMLElement) {
  const out = stage.querySelector<HTMLElement>('[data-size]');
  if (!out) return;
  const ro = new ResizeObserver(() => (out.textContent = `${Math.round(target.offsetWidth)} × ${Math.round(target.offsetHeight)} px`));
  ro.observe(target);
}

/* ---------- Share settings in the address (query string) ---------- */

export function readParams(): URLSearchParams {
  return new URLSearchParams(location.search);
}

let paramTimer = 0;
/** Keeps the page address in step with the settings so a link opens the same result. Nothing is sent anywhere. */
export function writeParams(values: Record<string, string | number | boolean>) {
  clearTimeout(paramTimer);
  paramTimer = window.setTimeout(() => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(values)) p.set(k, String(v));
    history.replaceState(null, '', `${location.pathname}?${p}`);
  }, 250);
}

export async function copyLink(status: HTMLElement) {
  await copyText(location.href, status);
}

/* ---------- Colour maths ---------- */

export type RGB = { r: number; g: number; b: number };

const clamp = (n: number, lo = 0, hi = 255) => Math.min(hi, Math.max(lo, n));

export function parseHex(v: string): RGB | null {
  let s = v.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(s)) s = [...s].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(s)) return null;
  return { r: parseInt(s.slice(0, 2), 16), g: parseInt(s.slice(2, 4), 16), b: parseInt(s.slice(4, 6), 16) };
}

export const toHex = ({ r, g, b }: RGB) => '#' + [r, g, b].map((v) => Math.round(clamp(v)).toString(16).padStart(2, '0')).join('');

export function toHsl({ r, g, b }: RGB) {
  const [R, G, B] = [r, g, b].map((v) => v / 255);
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === R) h = ((G - B) / d) % 6;
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s: s * 100, l: l * 100 };
}

export function fromHsl(h: number, s: number, l: number): RGB {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
}

export function toHsb({ r, g, b }: RGB) {
  const [R, G, B] = [r, g, b].map((v) => v / 255);
  const max = Math.max(R, G, B);
  const d = max - Math.min(R, G, B);
  const h = toHsl({ r, g, b }).h;
  return { h, s: max ? (d / max) * 100 : 0, b: max * 100 };
}

export function toCmyk({ r, g, b }: RGB) {
  const [R, G, B] = [r, g, b].map((v) => v / 255);
  const k = 1 - Math.max(R, G, B);
  if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
  return { c: ((1 - R - k) / (1 - k)) * 100, m: ((1 - G - k) / (1 - k)) * 100, y: ((1 - B - k) / (1 - k)) * 100, k: k * 100 };
}

export function fromCmyk(c: number, m: number, y: number, k: number): RGB {
  const K = k / 100;
  return { r: Math.round(255 * (1 - c / 100) * (1 - K)), g: Math.round(255 * (1 - m / 100) * (1 - K)), b: Math.round(255 * (1 - y / 100) * (1 - K)) };
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

/** OKLCH: lightness 0 to 1, chroma about 0 to 0.4, hue 0 to 360. */
export function toOklch({ r, g, b }: RGB) {
  const [R, G, B] = [r, g, b].map((v) => toLinear(v / 255));
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.sqrt(A * A + Bb * Bb);
  const H = C < 1e-4 ? 0 : ((Math.atan2(Bb, A) * 180) / Math.PI + 360) % 360;
  return { l: L, c: C, h: H };
}

function oklchToLinear(L: number, C: number, H: number) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}

/** Converts OKLCH to sRGB, lowering chroma until the colour fits the screen gamut. */
export function fromOklch(L: number, C: number, H: number): RGB {
  let c = C;
  for (let i = 0; i < 30; i++) {
    const lin = oklchToLinear(L, c, H);
    if (lin.every((v) => v >= -0.0005 && v <= 1.0005) || c < 0.001) {
      const [r, g, b] = lin.map((v) => Math.round(clamp(toGamma(clamp(v, 0, 1)), 0, 1) * 255));
      return { r, g, b };
    }
    c *= 0.92;
  }
  const [r, g, b] = oklchToLinear(L, 0, H).map((v) => Math.round(clamp(toGamma(clamp(v, 0, 1)), 0, 1) * 255));
  return { r, g, b };
}

export function luminance({ r, g, b }: RGB) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

export const contrast = (a: RGB, b: RGB) => {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** Moves the foreground lightness (in OKLCH) until it reaches the target contrast on the background. */
export function fixContrast(fg: RGB, bg: RGB, target = 4.5): RGB {
  if (contrast(fg, bg) >= target) return fg;
  const o = toOklch(fg);
  const darker = luminance(bg) > 0.18;
  let best = fg;
  for (let step = 1; step <= 100; step++) {
    const L = darker ? o.l - step / 100 : o.l + step / 100;
    if (L < 0 || L > 1) break;
    best = fromOklch(L, o.c, o.h);
    if (contrast(best, bg) >= target) return best;
  }
  return darker ? { r: 0, g: 0, b: 0 } : { r: 255, g: 255, b: 255 };
}

export const SHADE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const SHADE_L = [0.97, 0.936, 0.885, 0.808, 0.711, 0.637, 0.555, 0.49, 0.43, 0.38, 0.28];

/** A 50 to 950 shade ramp in the style of Tailwind, keeping the hue of the colour. */
export function shadeRamp(base: RGB): { step: number; rgb: RGB }[] {
  const o = toOklch(base);
  return SHADE_STEPS.map((step, i) => {
    const edge = Math.abs(i - 5) / 5;
    const c = o.c * (1 - edge * edge * 0.75);
    return { step, rgb: fromOklch(SHADE_L[i], c, o.h) };
  });
}

export const fmt = (n: number, d = 0) => {
  const v = Number(n.toFixed(d));
  return Object.is(v, -0) ? '0' : String(v);
};

export const cssRgb = (c: RGB) => `rgb(${c.r} ${c.g} ${c.b})`;
export const cssHsl = (c: RGB) => {
  const h = toHsl(c);
  return `hsl(${fmt(h.h)} ${fmt(h.s)}% ${fmt(h.l)}%)`;
};
export const cssOklch = (c: RGB) => {
  const o = toOklch(c);
  return `oklch(${fmt(o.l * 100, 1)}% ${fmt(o.c, 3)} ${fmt(o.h, 1)})`;
};

/** Reads any CSS colour the browser understands (names, rgb(), hsl(), oklch()) into RGB. */
export function parseAnyColor(text: string): RGB | null {
  const hex = parseHex(text);
  if (hex) return hex;
  const t = text.trim();
  if (!t) return null;
  const cmyk = /^(?:cmyk\()?\s*([\d.]+)%?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?\s*\)?$/i.exec(t);
  if (cmyk && /cmyk/i.test(t)) return fromCmyk(+cmyk[1], +cmyk[2], +cmyk[3], +cmyk[4]);
  if (!CSS.supports('color', t)) return null;
  const c = document.createElement('canvas');
  c.width = c.height = 1;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = '#000';
  ctx.fillStyle = t;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return { r, g, b };
}

/** Opens the system colour picker that can sample anywhere on screen, where the browser has one. */
export async function eyeDropper(): Promise<RGB | null> {
  const ED = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
  if (!ED) return null;
  try {
    const res = await new ED().open();
    return parseAnyColor(res.sRGBHex);
  } catch {
    return null;
  }
}
export const hasEyeDropper = () => typeof window !== 'undefined' && 'EyeDropper' in window;

/** Tailwind arbitrary value: spaces become underscores. */
export const twArb = (prop: string, value: string) => `${prop}-[${value.replace(/\s+/g, '_')}]`;
