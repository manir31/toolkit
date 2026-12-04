// Shared image helpers for the image and social tools.

export type Loaded = { source: CanvasImageSource; width: number; height: number; close: () => void };

const isHeic = (file: File) => /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);

/** Decodes any picture the browser (or the HEIC decoder) can read. Throws a friendly error if it cannot. */
export async function loadImage(file: File): Promise<Loaded> {
  let blob: Blob = file;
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
