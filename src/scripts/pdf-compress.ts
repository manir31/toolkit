// Shrinks a PDF on the device by re-saving the pictures inside it smaller, while text and vectors stay sharp and searchable.
// JPEG pictures are decoded and saved again at a lower size and quality. Plain 8 bit RGB or gray pictures
// (Flate) are turned into JPEG when that is smaller. Pictures with masks keep their mask object.
import { PDFDocument, PDFName, PDFRawStream, PDFNumber, PDFDict, PDFArray } from 'pdf-lib';
import { unzlibSync } from 'fflate';

export type CompressOpts = { maxSide: number; quality: number; gray: boolean; strip: boolean };

export const PRESETS: Record<string, CompressOpts & { label: string; note: string }> = {
  extreme: { label: 'Extreme', note: 'About 96 dpi. Smallest file, pictures look soft.', maxSide: 1100, quality: 0.5, gray: false, strip: true },
  balanced: { label: 'Balanced', note: 'About 144 dpi. Good on screen. Recommended.', maxSide: 1650, quality: 0.7, gray: false, strip: true },
  light: { label: 'Light', note: 'About 200 dpi. Good for printing, smaller saving.', maxSide: 2300, quality: 0.85, gray: false, strip: false },
};

type Img = { ref: any; stream: PDFRawStream; dict: PDFDict; size: number };

const nameOf = (d: PDFDict, key: string) => {
  const v = d.get(PDFName.of(key));
  if (v instanceof PDFName) return v.asString();
  if (v instanceof PDFArray && v.size() === 1) {
    const x = v.get(0);
    return x instanceof PDFName ? x.asString() : '';
  }
  return v ? 'other' : '';
};
const numOf = (d: PDFDict, key: string) => {
  const v = d.get(PDFName.of(key));
  return v instanceof PDFNumber ? v.asNumber() : 0;
};

function images(doc: PDFDocument): Img[] {
  const out: Img[] = [];
  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const d = obj.dict;
    if (nameOf(d, 'Subtype') !== '/Image') continue;
    out.push({ ref, stream: obj, dict: d, size: obj.contents.length });
  }
  return out;
}

function unpredict(data: Uint8Array, w: number, bpp: number): Uint8Array {
  const row = w * bpp;
  const rows = Math.floor(data.length / (row + 1));
  const out = new Uint8Array(rows * row);
  for (let y = 0; y < rows; y++) {
    const f = data[y * (row + 1)];
    const inp = data.subarray(y * (row + 1) + 1, (y + 1) * (row + 1));
    const o = y * row;
    for (let x = 0; x < row; x++) {
      const a = x >= bpp ? out[o + x - bpp] : 0;
      const b = y ? out[o - row + x] : 0;
      const c = y && x >= bpp ? out[o - row + x - bpp] : 0;
      let v = inp[x];
      if (f === 1) v += a;
      else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      out[o + x] = v & 255;
    }
  }
  return out;
}

/** Decodes one picture to a canvas, or returns null when it is a kind we leave alone. */
async function decode(img: Img): Promise<HTMLCanvasElement | ImageBitmap | null> {
  const d = img.dict;
  const filter = nameOf(d, 'Filter');
  const cs = nameOf(d, 'ColorSpace');
  if (d.get(PDFName.of('ImageMask'))) return null;
  if (filter === '/DCTDecode') {
    if (cs !== '/DeviceRGB' && cs !== '/DeviceGray') return null;
    try {
      return await createImageBitmap(new Blob([img.stream.contents as BlobPart], { type: 'image/jpeg' }));
    } catch {
      return null;
    }
  }
  if (filter === '/FlateDecode' && numOf(d, 'BitsPerComponent') === 8 && (cs === '/DeviceRGB' || cs === '/DeviceGray')) {
    const w = numOf(d, 'Width');
    const h = numOf(d, 'Height');
    if (!w || !h || w * h > 40e6) return null;
    const ch = cs === '/DeviceRGB' ? 3 : 1;
    let raw: Uint8Array;
    try {
      raw = unzlibSync(img.stream.contents);
    } catch {
      return null;
    }
    const parms = d.get(PDFName.of('DecodeParms'));
    const pred = parms instanceof PDFDict ? numOf(parms, 'Predictor') : 0;
    if (pred >= 10) raw = unpredict(raw, w, ch);
    else if (pred > 1) return null;
    if (raw.length < w * h * ch) return null;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d')!;
    const id = g.createImageData(w, h);
    for (let i = 0, j = 0; i < w * h; i++, j += ch) {
      id.data[i * 4] = raw[j];
      id.data[i * 4 + 1] = raw[j + (ch === 3 ? 1 : 0)];
      id.data[i * 4 + 2] = raw[j + (ch === 3 ? 2 : 0)];
      id.data[i * 4 + 3] = 255;
    }
    g.putImageData(id, 0, 0);
    return c;
  }
  return null;
}

async function reencode(src: HTMLCanvasElement | ImageBitmap, o: CompressOpts): Promise<{ bytes: Uint8Array; w: number; h: number } | null> {
  const s = Math.min(1, o.maxSide / Math.max(src.width, src.height));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(src.width * s));
  c.height = Math.max(1, Math.round(src.height * s));
  const g = c.getContext('2d')!;
  g.imageSmoothingQuality = 'high';
  if (o.gray) g.filter = 'grayscale(1)';
  g.drawImage(src, 0, 0, c.width, c.height);
  const blob: Blob | null = await new Promise((r) => c.toBlob(r, 'image/jpeg', o.quality));
  c.width = c.height = 0;
  if (!blob) return null;
  return { bytes: new Uint8Array(await blob.arrayBuffer()), w: Math.round(src.width * s), h: Math.round(src.height * s) };
}

export async function imageBytes(file: File): Promise<{ total: number; images: number; count: number }> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true, updateMetadata: false });
  const list = images(doc);
  return { total: file.size, images: list.reduce((s, x) => s + x.size, 0), count: list.length };
}

/** Estimates the result size by compressing a few of the biggest pictures. */
export async function estimate(file: File, o: CompressOpts): Promise<number> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true, updateMetadata: false });
  const list = images(doc).sort((a, b) => b.size - a.size);
  const all = list.reduce((s, x) => s + x.size, 0);
  if (!all) return file.size * 0.97;
  let before = 0;
  let after = 0;
  for (const img of list.slice(0, 4)) {
    const bmp = await decode(img);
    if (!bmp) continue;
    const r = await reencode(bmp, o);
    if ('close' in bmp) bmp.close();
    if (!r) continue;
    before += img.size;
    after += Math.min(img.size, r.bytes.length);
  }
  const ratio = before ? after / before : 1;
  return Math.round(file.size - all + all * ratio);
}

export async function compressPdf(file: File, o: CompressOpts, onStep?: (i: number, n: number) => void, signal?: { cancelled: boolean }): Promise<{ bytes: Uint8Array; changed: number; total: number }> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true, updateMetadata: false });
  const list = images(doc);
  let changed = 0;
  for (let i = 0; i < list.length; i++) {
    if (signal?.cancelled) throw new Error('Stopped.');
    onStep?.(i, list.length);
    const img = list[i];
    const bmp = await decode(img);
    if (!bmp) continue;
    const r = await reencode(bmp, o);
    if ('close' in bmp) bmp.close();
    if (!r || r.bytes.length >= img.size) continue;
    const d = img.dict.clone(doc.context);
    d.set(PDFName.of('Filter'), PDFName.of('DCTDecode'));
    d.delete(PDFName.of('DecodeParms'));
    d.delete(PDFName.of('Decode'));
    d.set(PDFName.of('Width'), PDFNumber.of(r.w));
    d.set(PDFName.of('Height'), PDFNumber.of(r.h));
    d.set(PDFName.of('BitsPerComponent'), PDFNumber.of(8));
    // Browser JPEGs are always three channel, so the colour space is RGB even for gray pictures.
    d.set(PDFName.of('ColorSpace'), PDFName.of('DeviceRGB'));
    d.set(PDFName.of('Length'), PDFNumber.of(r.bytes.length));
    doc.context.assign(img.ref, PDFRawStream.of(d, r.bytes));
    changed++;
    await new Promise((res) => setTimeout(res, 0));
  }
  if (o.strip) {
    doc.setTitle('');
    doc.setAuthor('');
    doc.setSubject('');
    doc.setKeywords([]);
    doc.setProducer('');
    doc.setCreator('');
    doc.catalog.delete(PDFName.of('Metadata'));
  }
  const bytes = await doc.save({ useObjectStreams: true });
  return { bytes, changed, total: list.length };
}
