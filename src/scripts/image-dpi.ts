// Reads the DPI number stored inside a picture file. It is only a note for printers, so many files have none.

/** JPG files made without camera data keep the number in the JFIF header. */
function fromJfif(b: DataView): number | null {
  if (b.byteLength < 4 || b.getUint16(0) !== 0xffd8) return null;
  let i = 2;
  while (i + 18 <= b.byteLength && b.getUint8(i) === 0xff) {
    const marker = b.getUint8(i + 1);
    if (marker === 0xda) break;
    if (marker === 0xe0 && b.getUint32(i + 4) === 0x4a464946) {
      const unit = b.getUint8(i + 11);
      const x = b.getUint16(i + 12);
      return unit === 1 ? x : unit === 2 ? x * 2.54 : null;
    }
    i += 2 + b.getUint16(i + 2);
  }
  return null;
}

/** PNG files keep pixels for each metre in a pHYs block. */
function fromPng(b: DataView): number | null {
  if (b.byteLength < 8 || b.getUint32(0) !== 0x89504e47) return null;
  let i = 8;
  while (i + 17 <= b.byteLength) {
    const type = b.getUint32(i + 4);
    if (type === 0x70485973) return b.getUint8(i + 16) === 1 ? b.getUint32(i + 8) * 0.0254 : null;
    if (type === 0x49444154) return null;
    i += 12 + b.getUint32(i);
  }
  return null;
}

/** The stored DPI, or null when the file does not say. */
export async function readDpi(file: File): Promise<number | null> {
  let dpi: number | null = null;
  try {
    const { default: exifr } = await import('exifr');
    const tags = await exifr.parse(file, { tiff: true, exif: false, gps: false, translateValues: false, pick: ['XResolution', 'ResolutionUnit'] });
    if (tags?.XResolution > 1 && tags.ResolutionUnit !== 1) dpi = tags.XResolution * (tags.ResolutionUnit === 3 ? 2.54 : 1);
  } catch {
    // No camera data in this file.
  }
  if (!dpi) {
    const head = new DataView(await file.slice(0, 262144).arrayBuffer());
    dpi = fromJfif(head) ?? fromPng(head);
  }
  return dpi && dpi > 1 ? Math.round(dpi) : null;
}
