// Helpers for the PDF tools. The reading library (pdf.js) is only loaded when a tool needs it.
import type { PDFDocumentProxy } from 'pdfjs-dist';

export async function openPdfJs(file: File): Promise<PDFDocumentProxy> {
  const pdfjs = await import('pdfjs-dist');
  const worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  const data = new Uint8Array(await file.arrayBuffer());
  try {
    return await pdfjs.getDocument({ data }).promise;
  } catch (err) {
    const name = (err as Error)?.name ?? '';
    if (name === 'PasswordException') throw new Error(`"${file.name}" is protected with a password, so it cannot be opened here.`);
    throw new Error(`"${file.name}" could not be opened. It may be damaged or not a real PDF.`);
  }
}

/** Draws one page (1 based) onto a new canvas. scale 1 is 72 dpi. */
export async function renderPage(doc: PDFDocumentProxy, pageNumber: number, scale: number): Promise<HTMLCanvasElement> {
  const page = await doc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport, canvas }).promise;
  page.cleanup();
  return canvas;
}

/**
 * Turns text like "1-3, 5, 8-" into a list of page numbers (1 based, in the order given, no repeats).
 * Throws an Error with a friendly message when something is wrong.
 */
export function parseRanges(input: string, total: number): number[] {
  const out: number[] = [];
  const seen = new Set<number>();
  const parts = input.split(/[,;\s]+/).filter(Boolean);
  if (!parts.length) throw new Error('Type the pages you want, for example 1-3, 5.');
  for (const part of parts) {
    const m = /^(\d*)-(\d*)$/.exec(part) ?? /^(\d+)$/.exec(part);
    if (!m) throw new Error(`"${part}" is not a page or a range. Use numbers like 1-3, 5.`);
    const single = m.length === 2;
    const a = single ? Number(m[1]) : m[1] === '' ? 1 : Number(m[1]);
    const b = single ? a : m[2] === '' ? total : Number(m[2]);
    if (a < 1 || b < 1 || a > total || b > total) throw new Error(`"${part}" is outside this PDF, which has ${total} page${total === 1 ? '' : 's'}.`);
    const step = a <= b ? 1 : -1;
    for (let p = a; step === 1 ? p <= b : p >= b; p += step) {
      if (!seen.has(p)) {
        seen.add(p);
        out.push(p);
      }
    }
  }
  return out;
}

export const isPdf = (f: File) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
export const isImage = (f: File) => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name);

/** Turns a canvas into a Blob (PNG or JPG). */
export function canvasBlob(canvas: HTMLCanvasElement, type = 'image/png', quality = 0.92): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not make the picture.'))), type, quality));
}

/** Frees the memory pdf.js holds for a document. Safe to call more than once. */
export async function closePdf(doc: PDFDocumentProxy) {
  try {
    await doc.loadingTask.destroy();
  } catch {
    /* already closed */
  }
}
