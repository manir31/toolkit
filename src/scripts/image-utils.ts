// Shared image helpers for the image and social tools.

export type Loaded = { source: CanvasImageSource; width: number; height: number; close: () => void };

const isHeic = (file: File) => /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
export const isSvg = (file: File) => file.type === 'image/svg+xml' || /\.svg$/i.test(file.name);

/** Draws an SVG drawing to a canvas, sharp enough to print. Some SVG files carry no width or height, so the viewBox is used. */
async function rasterSvg(file: File): Promise<Loaded> {
  const text = await file.text();
  const url = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    let w = img.naturalWidth;
    let h = img.naturalHeight;
    if (!w || !h) {
      const vb = /viewBox\s*=\s*["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)/i.exec(text);
      w = vb ? Number(vb[1]) : 800;
      h = vb ? Number(vb[2]) : 600;
    }
    // Draw at about 2000 pixels on the long side so lines stay crisp in the PDF.
    const k = Math.min(8, Math.max(1, 2000 / Math.max(w, h)));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k));
    c.height = Math.max(1, Math.round(h * k));
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return { source: c, width: c.width, height: c.height, close: () => {} };
  } catch {
    throw new Error(`Could not read "${file.name}". It may not be a valid SVG file.`);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const isTiff = (file: File) => /tiff?$/i.test(file.type) || /\.tiff?$/i.test(file.name);

/** Reads every page of a TIFF file onto canvases. Browsers cannot open TIFF, so a small decoder does it on the device. */
export async function decodeTiff(file: File): Promise<HTMLCanvasElement[]> {
  const UTIF = (await import('utif2')).default as any;
  const buf = await file.arrayBuffer();
  const ifds = UTIF.decode(buf);
  if (!ifds.length) throw new Error(`Could not read "${file.name}". It may not be a TIFF file.`);
  const out: HTMLCanvasElement[] = [];
  for (const ifd of ifds) {
    UTIF.decodeImage(buf, ifd);
    const rgba = new Uint8ClampedArray(UTIF.toRGBA8(ifd));
    const c = document.createElement('canvas');
    c.width = ifd.width;
    c.height = ifd.height;
    c.getContext('2d')!.putImageData(new ImageData(rgba, ifd.width, ifd.height), 0, 0);
    out.push(c);
  }
  return out;
}

/** Turns each TIFF in the list into one PNG file per page, so every page can be placed on its own. Other files pass through. */
export async function expandTiffs(files: File[]): Promise<File[]> {
  const out: File[] = [];
  for (const f of files) {
    if (!isTiff(f)) { out.push(f); continue; }
    const pages = await decodeTiff(f);
    const base = f.name.replace(/\.[^.]+$/, '');
    for (let i = 0; i < pages.length; i++) {
      const blob = await canvasToBlob(pages[i], 'image/png');
      out.push(new File([blob!], pages.length > 1 ? `${base} page ${i + 1}.png` : `${base}.png`, { type: 'image/png' }));
    }
  }
  return out;
}

/** Decodes any picture the browser (or the HEIC decoder) can read. Throws a friendly error if it cannot. */
export async function loadImage(file: File): Promise<Loaded> {
  let blob: Blob = file;
  if (isSvg(file)) return rasterSvg(file);
  if (isTiff(file)) {
    const [first] = await decodeTiff(file);
    return { source: first, width: first.width, height: first.height, close: () => {} };
  }
  if (isHeic(file)) {
    const { default: heic2any } = await import('heic2any');
    const out = await heic2any({ blob: file, toType: 'image/png' });
    blob = Array.isArray(out) ? out[0] : out;
  }
  try {
    const bmp = await createImageBitmap(blob);
    return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
  } catch {
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return { source: img, width: img.naturalWidth, height: img.naturalHeight, close: () => URL.revokeObjectURL(url) };
    } catch {
      URL.revokeObjectURL(url);
      throw new Error(`Could not read "${file.name}". It may not be a picture this browser can open.`);
    }
  }
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality));
}

const support = new Map<string, boolean>();
/** True when this browser can write the given image type from a canvas. */
export async function canEncode(type: string): Promise<boolean> {
  if (support.has(type)) return support.get(type)!;
  const c = document.createElement('canvas');
  c.width = c.height = 2;
  const blob = await canvasToBlob(c, type, 0.8);
  const ok = !!blob && blob.type === type;
  support.set(type, ok);
  return ok;
}

export const extFor = (type: string) => ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif' })[type] ?? 'img';

/** Draws an image onto a new canvas, scaled to the given size, on a white background when the output has no transparency. */
export function drawToCanvas(img: Loaded, width: number, height: number, background?: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img.source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

let crcTable: Uint32Array | null = null;
function crc32(buf: Uint8Array): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/**
 * Makes a small 8 bit PNG with at most `colors` colours (like TinyPNG): the picture is reduced to a palette,
 * then saved as an indexed PNG. Keeps transparency.
 */
export async function encodeIndexedPng(canvas: HTMLCanvasElement, colors = 256): Promise<Blob> {
  const { quantize, applyPalette } = await import('gifenc');
  const { zlibSync } = await import('fflate');
  const { width: w, height: h } = canvas;
  const rgba = canvas.getContext('2d')!.getImageData(0, 0, w, h).data;
  const palette = quantize(rgba, colors, { format: 'rgba4444' }) as number[][];
  const index = applyPalette(rgba, palette, 'rgba4444') as Uint8Array;
  const raw = new Uint8Array((w + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w + 1)] = 0;
    raw.set(index.subarray(y * w, y * w + w), y * (w + 1) + 1);
  }
  const chunks: Uint8Array[] = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])];
  const chunk = (type: string, data: Uint8Array) => {
    const out = new Uint8Array(12 + data.length);
    const dv = new DataView(out.buffer);
    dv.setUint32(0, data.length);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
    chunks.push(out);
  };
  const ihdr = new Uint8Array(13);
  const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, w);
  dv.setUint32(4, h);
  ihdr.set([8, 3, 0, 0, 0], 8);
  chunk('IHDR', ihdr);
  const plte = new Uint8Array(palette.length * 3);
  const trns = new Uint8Array(palette.length);
  let hasAlpha = false;
  palette.forEach((c, i) => {
    plte.set([c[0], c[1], c[2]], i * 3);
    trns[i] = c.length > 3 ? c[3] : 255;
    if (trns[i] < 255) hasAlpha = true;
  });
  chunk('PLTE', plte);
  if (hasAlpha) chunk('tRNS', trns);
  chunk('IDAT', zlibSync(raw, { level: 9 }));
  chunk('IEND', new Uint8Array(0));
  return new Blob(chunks as BlobPart[], { type: 'image/png' });
}

/**
 * Finds the highest quality that keeps a lossy picture under maxBytes. Shrinks the size as a last resort.
 * Returns the blob and the quality used.
 */
export async function encodeToTarget(
  draw: (scale: number) => HTMLCanvasElement,
  type: string,
  maxBytes: number,
): Promise<{ blob: Blob; quality: number; scale: number }> {
  let scale = 1;
  for (let round = 0; round < 8; round++) {
    const canvas = draw(scale);
    let lo = 0.05;
    let hi = 0.95;
    let best: Blob | null = null;
    let bestQ = lo;
    const first = await canvasToBlob(canvas, type, hi);
    if (first && first.size <= maxBytes) return { blob: first, quality: hi, scale };
    for (let i = 0; i < 7; i++) {
      const q = (lo + hi) / 2;
      const b = await canvasToBlob(canvas, type, q);
      if (!b) break;
      if (b.size <= maxBytes) {
        best = b;
        bestQ = q;
        lo = q;
      } else hi = q;
    }
    if (best) return { blob: best, quality: bestQ, scale };
    scale *= 0.8;
  }
  const canvas = draw(scale);
  const blob = (await canvasToBlob(canvas, type, 0.05))!;
  return { blob, quality: 0.05, scale };
}

/**
 * Copies the EXIF block (camera, date, GPS) from a JPEG into another JPEG.
 * The orientation tag is reset to normal, because the pixels were already turned upright when decoded.
 */
export async function copyJpegExif(source: Blob, target: Blob): Promise<Blob> {
  const src = new Uint8Array(await source.arrayBuffer());
  if (src[0] !== 0xff || src[1] !== 0xd8) return target;
  let i = 2;
  let app1: Uint8Array | null = null;
  while (i + 4 < src.length && src[i] === 0xff) {
    const marker = src[i + 1];
    const len = (src[i + 2] << 8) | src[i + 3];
    if (marker === 0xe1 && String.fromCharCode(...src.subarray(i + 4, i + 8)) === 'Exif') {
      app1 = src.slice(i, i + 2 + len);
      break;
    }
    if (marker === 0xda) break;
    i += 2 + len;
  }
  if (!app1) return target;
  // Reset orientation (tag 0x0112) in IFD0.
  const t = 10;
  const le = app1[t] === 0x49;
  const dv = new DataView(app1.buffer, app1.byteOffset, app1.byteLength);
  const u16 = (o: number) => dv.getUint16(o, le);
  const ifd = t + dv.getUint32(t + 4, le);
  if (ifd + 2 < app1.length) {
    const n = u16(ifd);
    for (let k = 0; k < n; k++) {
      const e = ifd + 2 + k * 12;
      if (e + 12 > app1.length) break;
      if (u16(e) === 0x0112) dv.setUint16(e + 8, 1, le);
    }
  }
  const out = new Uint8Array(await target.arrayBuffer());
  if (out[0] !== 0xff || out[1] !== 0xd8) return target;
  // Skip a JFIF APP0 in the new file so EXIF sits right after it.
  let at = 2;
  if (out[2] === 0xff && out[3] === 0xe0) at = 4 + ((out[4] << 8) | out[5]);
  return new Blob([out.subarray(0, at), app1, out.subarray(at)] as BlobPart[], { type: 'image/jpeg' });
}

/** True when any pixel is partly see through. Checks a small copy for speed. */
export function hasTransparency(img: Loaded): boolean {
  const c = document.createElement('canvas');
  const s = Math.min(1, 256 / Math.max(img.width, img.height));
  c.width = Math.max(1, Math.round(img.width * s));
  c.height = Math.max(1, Math.round(img.height * s));
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(img.source, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  for (let i = 3; i < d.length; i += 4) if (d[i] < 250) return true;
  return false;
}
