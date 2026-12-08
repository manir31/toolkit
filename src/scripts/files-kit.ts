// Shared helpers for the File workbench: folder drops, ZIP directory reading, deep type detection and hex dumps.
// Everything runs on this device.
import { detectType, headBytes, ext } from './file-utils';

export type Picked = { file: File; path: string };

/** Reads every file from a drop, walking into folders (keeps their relative paths). */
export async function filesFromDrop(dt: DataTransfer): Promise<Picked[]> {
  const items = [...dt.items].filter((i) => i.kind === 'file');
  const entries = items.map((i) => (i as DataTransferItem & { webkitGetAsEntry?: () => FileSystemEntry | null }).webkitGetAsEntry?.() ?? null);
  if (!entries.some(Boolean)) return [...dt.files].map((f) => ({ file: f, path: f.name }));
  const out: Picked[] = [];
  async function walk(entry: FileSystemEntry, prefix: string) {
    if (entry.isFile) {
      const file = await new Promise<File>((res, rej) => (entry as FileSystemFileEntry).file(res, rej));
      out.push({ file, path: prefix + file.name });
    } else if (entry.isDirectory) {
      const reader = (entry as FileSystemDirectoryEntry).createReader();
      for (;;) {
        const batch = await new Promise<FileSystemEntry[]>((res, rej) => reader.readEntries(res, rej));
        if (!batch.length) break;
        for (const e of batch) await walk(e, `${prefix}${entry.name}/`);
      }
    }
  }
  for (const e of entries) if (e) await walk(e, '');
  return out;
}

/** Files from an <input type="file"> (with webkitdirectory they carry their folder path). */
export const filesFromInput = (input: HTMLInputElement): Picked[] =>
  [...(input.files ?? [])].map((f) => ({ file: f, path: (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name }));

/* ---------- ZIP central directory ---------- */

export type ZipEntry = { name: string; size: number; csize: number; method: number; encrypted: boolean; dir: boolean; modified: Date | null };

/** Lists a ZIP's contents from its central directory, without unpacking anything. */
export function zipEntries(bytes: Uint8Array): ZipEntry[] {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('This is not a ZIP file, or it is damaged.');
  let count = dv.getUint16(eocd + 10, true);
  let off = dv.getUint32(eocd + 16, true);
  if (off === 0xffffffff || count === 0xffff) {
    // ZIP64
    const loc = eocd - 20;
    if (loc >= 0 && dv.getUint32(loc, true) === 0x07064b50) {
      const z64 = Number(dv.getBigUint64(loc + 8, true));
      count = Number(dv.getBigUint64(z64 + 32, true));
      off = Number(dv.getBigUint64(z64 + 48, true));
    }
  }
  const out: ZipEntry[] = [];
  const dec = new TextDecoder();
  for (let k = 0; k < count && off + 46 <= bytes.length; k++) {
    if (dv.getUint32(off, true) !== 0x02014b50) break;
    const flags = dv.getUint16(off + 8, true);
    const method = dv.getUint16(off + 10, true);
    const time = dv.getUint16(off + 12, true);
    const date = dv.getUint16(off + 14, true);
    let csize = dv.getUint32(off + 20, true);
    let size = dv.getUint32(off + 24, true);
    const nlen = dv.getUint16(off + 28, true);
    const xlen = dv.getUint16(off + 30, true);
    const clen = dv.getUint16(off + 32, true);
    const name = dec.decode(bytes.subarray(off + 46, off + 46 + nlen));
    // ZIP64 extra field
    let x = off + 46 + nlen;
    const xend = x + xlen;
    while (x + 4 <= xend) {
      const id = dv.getUint16(x, true);
      const len = dv.getUint16(x + 2, true);
      if (id === 0x0001) {
        let p = x + 4;
        if (size === 0xffffffff) { size = Number(dv.getBigUint64(p, true)); p += 8; }
        if (csize === 0xffffffff) { csize = Number(dv.getBigUint64(p, true)); }
      }
      x += 4 + len;
    }
    const modified = date ? new Date(1980 + (date >> 9), ((date >> 5) & 15) - 1, date & 31, time >> 11, (time >> 5) & 63, (time & 31) * 2) : null;
    out.push({ name, size, csize, method, encrypted: !!(flags & 1), dir: name.endsWith('/'), modified });
    off += 46 + nlen + xlen + clen;
  }
  return out;
}

/* ---------- Deep type detection ---------- */

export type Detected = { name: string; ext: string; detail?: string };

const ZIP_KINDS: [RegExp, Detected][] = [
  [/^word\/document\.xml$/m, { name: 'Word document', ext: 'docx' }],
  [/^xl\/workbook\.xml$/m, { name: 'Excel workbook', ext: 'xlsx' }],
  [/^ppt\/presentation\.xml$/m, { name: 'PowerPoint deck', ext: 'pptx' }],
  [/^AndroidManifest\.xml$/m, { name: 'Android app (APK)', ext: 'apk' }],
  [/^META-INF\/MANIFEST\.MF$/m, { name: 'Java archive (JAR)', ext: 'jar' }],
  [/^META-INF\/container\.xml$/m, { name: 'EPUB e-book', ext: 'epub' }],
  [/^Payload\/.+\.app\//m, { name: 'iPhone app (IPA)', ext: 'ipa' }],
  [/^manifest\.json$/m, { name: 'Browser extension or app package', ext: 'zip' }],
];

/** Detects a file's real type from its bytes, looking inside ZIP containers too. */
export async function deepDetect(file: File): Promise<{ type: Detected | null; head: Uint8Array }> {
  const head = await headBytes(file, 512);
  let type: Detected | null = detectType(head);
  if (type && type.ext === 'zip' && file.size < 400 * 1024 * 1024) {
    try {
      const tail = new Uint8Array(await file.slice(Math.max(0, file.size - 70000)).arrayBuffer());
      // The central directory may start before the tail: read the whole file only when needed.
      let entries: ZipEntry[];
      try { entries = zipEntries(tail); } catch { entries = zipEntries(new Uint8Array(await file.arrayBuffer())); }
      const names = entries.map((e) => e.name).join('\n');
      const mt = entries.find((e) => e.name === 'mimetype');
      if (mt && /opendocument/.test(await mimetypeText(file))) {
        const t = await mimetypeText(file);
        type = { name: t.includes('text') ? 'OpenDocument text' : t.includes('spreadsheet') ? 'OpenDocument spreadsheet' : 'OpenDocument file', ext: t.includes('text') ? 'odt' : t.includes('spreadsheet') ? 'ods' : 'odp' };
      } else {
        for (const [re, d] of ZIP_KINDS) if (re.test(names)) { type = d; break; }
      }
      if (type?.ext === 'zip') type = { ...type, name: 'ZIP archive' };
      type = { ...type!, detail: `${entries.filter((e) => !e.dir).length} files inside` };
    } catch { /* keep the plain ZIP guess */ }
  }
  return { type, head };
}

async function mimetypeText(file: File) {
  // In OpenDocument files the first entry is a stored "mimetype" file right after its 30 byte header.
  const h = new Uint8Array(await file.slice(0, 200).arrayBuffer());
  return new TextDecoder().decode(h.subarray(38, 120)).replace(/[^\x20-\x7e]/g, ' ');
}

/** Extensions that mean the same kind of file. */
const SAME: Record<string, string[]> = {
  jpg: ['jpg', 'jpeg', 'jpe', 'jfif'], tif: ['tif', 'tiff'], mp4: ['mp4', 'm4v', 'mov'], mov: ['mov', 'mp4'], heic: ['heic', 'heif'],
  webm: ['webm', 'mkv'], htm: ['html', 'htm'], html: ['html', 'htm'], mp3: ['mp3'], doc: ['doc', 'xls', 'ppt', 'msg'],
  zip: ['zip'], sh: ['sh', 'bash', 'py', 'pl', 'rb'], json: ['json', 'geojson', 'webmanifest', 'map'], xml: ['xml', 'rss', 'atom', 'plist'],
  exe: ['exe', 'dll', 'sys', 'scr'], ttf: ['ttf'], sqlite: ['sqlite', 'db', 'sqlite3'], gz: ['gz', 'tgz'], ogg: ['ogg', 'oga', 'ogv', 'opus'],
};
/** 'match', 'mismatch' or 'unknown' for a file name against what its bytes say. */
export function extMatch(name: string, d: Detected | null): 'match' | 'mismatch' | 'unknown' {
  if (!d || !d.ext) return 'unknown';
  const e = ext(name);
  if (!e) return 'mismatch';
  return (SAME[d.ext] ?? [d.ext]).includes(e) ? 'match' : 'mismatch';
}

/* ---------- Hex dump ---------- */

/** Classic hex view: offset, 16 bytes in hex, then the same bytes as text. */
export function hexDump(bytes: Uint8Array, start = 0, width = 16): string {
  const lines: string[] = [];
  for (let i = 0; i < bytes.length; i += width) {
    const row = bytes.subarray(i, i + width);
    const hex = [...row].map((b) => b.toString(16).padStart(2, '0')).join(' ').padEnd(width * 3 - 1, ' ');
    const asc = [...row].map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : '.')).join('');
    lines.push(`${(start + i).toString(16).padStart(8, '0')}  ${hex}  ${asc}`);
  }
  return lines.join('\n');
}

const ICONS: [RegExp, string][] = [
  [/\.(png|jpe?g|gif|webp|svg|bmp|ico|avif|heic)$/i, '🖼'],
  [/\.(mp4|mov|webm|mkv|avi)$/i, '🎬'],
  [/\.(mp3|wav|ogg|flac|m4a)$/i, '🎵'],
  [/\.pdf$/i, '📕'],
  [/\.(zip|gz|7z|rar|tar)$/i, '🗜'],
  [/\.(js|ts|json|css|html?|xml|py|rb|go|rs|java|c|cpp|h|sh|md|ya?ml|toml)$/i, '📜'],
  [/\.(txt|csv|tsv|log)$/i, '📄'],
];
export const fileIcon = (name: string) => ICONS.find(([re]) => re.test(name))?.[1] ?? '📦';

export const isPreviewText = (name: string) => /\.(txt|md|csv|tsv|log|json|js|mjs|ts|tsx|jsx|css|scss|html?|xml|svg|py|rb|go|rs|java|c|cpp|h|sh|ya?ml|toml|ini|env|sql|gitignore)$/i.test(name) || !/\.[a-z0-9]+$/i.test(name);
export const isPreviewImage = (name: string) => /\.(png|jpe?g|gif|webp|bmp|ico|avif|svg)$/i.test(name);
export const mimeFor = (name: string) => ({ png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', ico: 'image/x-icon', avif: 'image/avif', svg: 'image/svg+xml' })[ext(name)] ?? 'application/octet-stream';
