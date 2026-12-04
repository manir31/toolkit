// Helpers for the GIF tools: read every frame of a GIF as full pictures, and write frames back as a GIF.
import { parseGIF, decompressFrames } from 'gifuct-js';
import { GIFEncoder, quantize, applyPalette } from 'gifenc';

export interface GifFrame { data: Uint8ClampedArray; width: number; height: number; delay: number; }
export interface GifInfo { width: number; height: number; frames: GifFrame[]; }

const MAX_FRAMES = 600;

export async function readGif(file: File): Promise<GifInfo> {
  let parsed;
  try { parsed = parseGIF(await file.arrayBuffer()); } catch { throw new Error(`"${file.name}" is not a GIF this tool can read.`); }
  const raw = decompressFrames(parsed, true);
  if (!raw.length) throw new Error('This GIF has no frames.');
  if (raw.length > MAX_FRAMES) throw new Error(`This GIF has ${raw.length} frames. Please use one with up to ${MAX_FRAMES}.`);
  const width = parsed.lsd.width, height = parsed.lsd.height;
  if (width * height * raw.length > 400_000_000) throw new Error('This GIF is too large to process in the browser. Try a smaller one.');
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const patchCanvas = document.createElement('canvas'); const pctx = patchCanvas.getContext('2d')!;
  const frames: GifFrame[] = [];
  let restore: ImageData | null = null, prevDisposal = 0, prevDims = { left: 0, top: 0, width, height };
  for (const f of raw) {
    if (prevDisposal === 2) ctx.clearRect(prevDims.left, prevDims.top, prevDims.width, prevDims.height);
    else if (prevDisposal === 3 && restore) ctx.putImageData(restore, 0, 0);
    restore = f.disposalType === 3 ? ctx.getImageData(0, 0, width, height) : null;
    patchCanvas.width = f.dims.width; patchCanvas.height = f.dims.height;
    pctx.putImageData(new ImageData(new Uint8ClampedArray(f.patch), f.dims.width, f.dims.height), 0, 0);
    ctx.drawImage(patchCanvas, f.dims.left, f.dims.top);
    const snap = ctx.getImageData(0, 0, width, height);
    frames.push({ data: new Uint8ClampedArray(snap.data), width, height, delay: Math.max(20, f.delay || 100) });
    prevDisposal = f.disposalType; prevDims = f.dims;
  }
  return { width, height, frames };
}

/** Draws an already full size frame onto a new canvas, optionally cropped and resized. */
export function frameToCanvas(f: GifFrame, crop?: { x: number; y: number; w: number; h: number }, outW?: number, outH?: number): HTMLCanvasElement {
  const src = document.createElement('canvas'); src.width = f.width; src.height = f.height;
  src.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(f.data), f.width, f.height), 0, 0);
  const c = crop ?? { x: 0, y: 0, w: f.width, h: f.height };
  const out = document.createElement('canvas'); out.width = outW ?? c.w; out.height = outH ?? c.h;
  const o = out.getContext('2d', { willReadFrequently: true })!;
  o.imageSmoothingQuality = 'high';
  o.drawImage(src, c.x, c.y, c.w, c.h, 0, 0, out.width, out.height);
  return out;
}

export function canvasFrame(c: HTMLCanvasElement, delay: number): GifFrame {
  const d = c.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, c.width, c.height);
  return { data: new Uint8ClampedArray(d.data), width: c.width, height: c.height, delay };
}

export async function writeGif(frames: GifFrame[], colors = 256, onProgress?: (n: number, total: number) => void): Promise<Blob> {
  const gif = GIFEncoder();
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    const palette = quantize(f.data, colors);
    gif.writeFrame(applyPalette(f.data, palette), f.width, f.height, { palette, delay: f.delay });
    onProgress?.(i + 1, frames.length);
    if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0));
  }
  gif.finish();
  return new Blob([gif.bytes() as BlobPart], { type: 'image/gif' });
}
