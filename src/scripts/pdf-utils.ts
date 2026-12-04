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

/** Like openPdfJs, but with an optional password and clearer messages about passwords. */
export async function openPdfWithPassword(file: File, password = ''): Promise<PDFDocumentProxy> {
  const pdfjs = await import('pdfjs-dist');
  const worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  const data = new Uint8Array(await file.arrayBuffer());
  try {
    return await pdfjs.getDocument({ data, password }).promise;
  } catch (err) {
    const e = err as { name?: string; code?: number };
    if (e?.name === 'PasswordException') throw new Error(e.code === 2 ? 'That password is not correct.' : `"${file.name}" needs a password. Type it above.`);
    throw new Error(`"${file.name}" could not be opened. It may be damaged or not a real PDF.`);
  }
}

export interface TextLine { y: number; items: { str: string; x: number; w: number }[]; }

/** Reads the text of one page as lines (top to bottom), each with its pieces and their x positions. */
export async function pageLines(doc: PDFDocumentProxy, pageNumber: number): Promise<TextLine[]> {
  const page = await doc.getPage(pageNumber);
  const content = await page.getTextContent();
  const rows: TextLine[] = [];
  for (const it of content.items as { str?: string; transform?: number[]; width?: number }[]) {
    if (!it.str || !it.str.trim() || !it.transform) continue;
    const x = it.transform[4], y = it.transform[5];
    let row = rows.find((r) => Math.abs(r.y - y) < 3);
    if (!row) { row = { y, items: [] }; rows.push(row); }
    row.items.push({ str: it.str, x, w: it.width ?? 0 });
  }
  rows.sort((a, b) => b.y - a.y);
  rows.forEach((r) => r.items.sort((a, b) => a.x - b.x));
  page.cleanup();
  return rows;
}

export const rowText = (r: TextLine) => r.items.map((i) => i.str).join(' ').replace(/\s+/g, ' ').trim();

/** Joins page lines into paragraphs. A bigger vertical gap starts a new paragraph. */
export function paragraphs(rows: TextLine[]): string[] {
  const out: string[] = [];
  let cur = '', lastY = 0, gap = 0;
  const gaps = rows.slice(1).map((r, i) => rows[i].y - r.y).filter((g) => g > 0).sort((a, b) => a - b);
  gap = (gaps[Math.floor(gaps.length / 2)] || 12) * 1.5;
  rows.forEach((r, i) => {
    const t = rowText(r);
    if (i > 0 && lastY - r.y > gap) { if (cur) out.push(cur); cur = t; } else cur = cur ? cur + ' ' + t : t;
    lastY = r.y;
  });
  if (cur) out.push(cur);
  return out;
}

/** Draws every page as a picture and builds a new PDF from them. The look can be changed per page with fx. */
export async function rasterPdf(
  doc: PDFDocumentProxy,
  dpi: number,
  fx: (canvas: HTMLCanvasElement, pageNumber: number) => void | Promise<void>,
  onProgress?: (n: number, total: number) => void,
): Promise<Uint8Array> {
  const { PDFDocument } = await import('pdf-lib');
  const out = await PDFDocument.create();
  const scale = dpi / 72;
  for (let p = 1; p <= doc.numPages; p++) {
    onProgress?.(p, doc.numPages);
    const canvas = await renderPage(doc, p, scale);
    await fx(canvas, p);
    const blob = await canvasBlob(canvas, 'image/jpeg', 0.85);
    const img = await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    const page = out.addPage([canvas.width / scale, canvas.height / scale]);
    page.drawImage(img, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() });
    canvas.width = canvas.height = 1;
    await new Promise((r) => setTimeout(r, 0));
  }
  return out.save();
}

/** Splits text into lines that fit a width, for drawing with pdf-lib. */
export function wrapText(font: { widthOfTextAtSize(t: string, s: number): number }, text: string, size: number, maxWidth: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    if (!para.trim()) { out.push(''); continue; }
    let line = '';
    for (const word of para.split(/\s+/)) {
      const test = line ? line + ' ' + word : word;
      if (font.widthOfTextAtSize(test, size) <= maxWidth || !line) line = test; else { out.push(line); line = word; }
    }
    out.push(line);
  }
  return out;
}

/** The standard PDF fonts only draw Latin letters. Returns the first character that cannot be drawn, or null. */
export function firstBadChar(text: string): string | null {
  for (const ch of text) { const c = ch.codePointAt(0)!; if (c > 255 && !'‘’“”–—•…€™'.includes(ch)) return ch; }
  return null;
}
