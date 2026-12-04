/** Small helpers for the file tools. Everything runs on the device. */

export async function sha256Hex(data: Blob): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', await data.arrayBuffer());
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function headBytes(file: Blob, n = 32): Promise<Uint8Array> {
  return new Uint8Array(await file.slice(0, n).arrayBuffer());
}

/** Well known file signatures. Each row: bytes to match at the start (or at an offset), a name and an extension. */
const SIGS: { sig: number[]; at?: number; name: string; ext: string }[] = [
  { sig: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], name: 'PNG image', ext: 'png' },
  { sig: [0xff, 0xd8, 0xff], name: 'JPEG image', ext: 'jpg' },
  { sig: [0x47, 0x49, 0x46, 0x38], name: 'GIF image', ext: 'gif' },
  { sig: [0x42, 0x4d], name: 'BMP image', ext: 'bmp' },
  { sig: [0x49, 0x49, 0x2a, 0x00], name: 'TIFF image', ext: 'tif' },
  { sig: [0x4d, 0x4d, 0x00, 0x2a], name: 'TIFF image', ext: 'tif' },
  { sig: [0x00, 0x00, 0x01, 0x00], name: 'ICO icon', ext: 'ico' },
  { sig: [0x25, 0x50, 0x44, 0x46], name: 'PDF document', ext: 'pdf' },
  { sig: [0x50, 0x4b, 0x03, 0x04], name: 'ZIP archive (also docx, xlsx, pptx, jar, apk)', ext: 'zip' },
  { sig: [0x50, 0x4b, 0x05, 0x06], name: 'ZIP archive (empty)', ext: 'zip' },
  { sig: [0x1f, 0x8b], name: 'GZIP compressed file', ext: 'gz' },
  { sig: [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c], name: '7-Zip archive', ext: '7z' },
  { sig: [0x52, 0x61, 0x72, 0x21, 0x1a, 0x07], name: 'RAR archive', ext: 'rar' },
  { sig: [0x42, 0x5a, 0x68], name: 'BZIP2 compressed file', ext: 'bz2' },
  { sig: [0xfd, 0x37, 0x7a, 0x58, 0x5a, 0x00], name: 'XZ compressed file', ext: 'xz' },
  { sig: [0x75, 0x73, 0x74, 0x61, 0x72], at: 257, name: 'TAR archive', ext: 'tar' },
  { sig: [0x49, 0x44, 0x33], name: 'MP3 audio (with ID3 tag)', ext: 'mp3' },
  { sig: [0xff, 0xfb], name: 'MP3 audio', ext: 'mp3' },
  { sig: [0x4f, 0x67, 0x67, 0x53], name: 'Ogg media', ext: 'ogg' },
  { sig: [0x66, 0x4c, 0x61, 0x43], name: 'FLAC audio', ext: 'flac' },
  { sig: [0x1a, 0x45, 0xdf, 0xa3], name: 'Matroska or WebM video', ext: 'webm' },
  { sig: [0x66, 0x74, 0x79, 0x70], at: 4, name: 'MP4 or MOV media (ISO base media)', ext: 'mp4' },
  { sig: [0x7f, 0x45, 0x4c, 0x46], name: 'ELF program (Linux)', ext: 'elf' },
  { sig: [0x4d, 0x5a], name: 'Windows program (EXE or DLL)', ext: 'exe' },
  { sig: [0xca, 0xfe, 0xba, 0xbe], name: 'Java class or Mach-O universal binary', ext: 'class' },
  { sig: [0x00, 0x61, 0x73, 0x6d], name: 'WebAssembly module', ext: 'wasm' },
  { sig: [0x53, 0x51, 0x4c, 0x69, 0x74, 0x65, 0x20, 0x66], name: 'SQLite database', ext: 'sqlite' },
  { sig: [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1], name: 'Old Microsoft Office file (doc, xls, ppt)', ext: 'doc' },
  { sig: [0x7b, 0x5c, 0x72, 0x74, 0x66], name: 'RTF document', ext: 'rtf' },
  { sig: [0x77, 0x4f, 0x46, 0x46], name: 'WOFF font', ext: 'woff' },
  { sig: [0x77, 0x4f, 0x46, 0x32], name: 'WOFF2 font', ext: 'woff2' },
  { sig: [0x00, 0x01, 0x00, 0x00], name: 'TrueType font', ext: 'ttf' },
  { sig: [0x4f, 0x54, 0x54, 0x4f], name: 'OpenType font', ext: 'otf' },
];

/** Returns a guess for what a file really is, from its first bytes. */
export function detectType(head: Uint8Array): { name: string; ext: string } | null {
  const at = (s: number[], off = 0) => s.every((b, i) => head[off + i] === b);
  const str = (a: number, b: number) => String.fromCharCode(...head.slice(a, b));
  if (str(0, 4) === 'RIFF') { const k = str(8, 12); return k === 'WEBP' ? { name: 'WebP image', ext: 'webp' } : k === 'WAVE' ? { name: 'WAV audio', ext: 'wav' } : k === 'AVI ' ? { name: 'AVI video', ext: 'avi' } : { name: 'RIFF container', ext: '' }; }
  if (str(4, 8) === 'ftyp') { const brand = str(8, 12); if (/^(heic|heix|mif1|msf1)/.test(brand)) return { name: 'HEIC or HEIF image', ext: 'heic' }; if (brand === 'avif') return { name: 'AVIF image', ext: 'avif' }; if (/^M4A/.test(brand)) return { name: 'M4A audio', ext: 'm4a' }; if (brand === 'qt  ') return { name: 'QuickTime video', ext: 'mov' }; return { name: 'MP4 video', ext: 'mp4' }; }
  for (const s of SIGS) if (at(s.sig, s.at ?? 0)) return { name: s.name, ext: s.ext };
  // Text based formats have no signature, so look at the start of the text.
  const text = new TextDecoder('utf-8', { fatal: false }).decode(head).trimStart();
  if (/^<\?xml/i.test(text)) return /<svg/i.test(text) ? { name: 'SVG image', ext: 'svg' } : { name: 'XML document', ext: 'xml' };
  if (/^<svg/i.test(text)) return { name: 'SVG image', ext: 'svg' };
  if (/^<!doctype html|^<html/i.test(text)) return { name: 'HTML page', ext: 'html' };
  if (/^[{[]/.test(text)) return { name: 'Probably JSON text', ext: 'json' };
  if (/^#!/.test(text)) return { name: 'Script (starts with a shebang line)', ext: 'sh' };
  return null;
}

/** True when the first bytes look like readable text. */
export function looksLikeText(head: Uint8Array): boolean {
  if (!head.length) return true;
  let odd = 0;
  for (const b of head) if (b === 0 || (b < 9) || (b > 13 && b < 32 && b !== 27)) odd++;
  return odd / head.length < 0.02;
}

export const ext = (name: string) => (name.includes('.') ? name.split('.').pop()!.toLowerCase() : '');
