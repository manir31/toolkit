// Reads and changes the frame times inside a GIF file without touching the pictures.
// The file keeps its exact quality and size, and there is no frame limit.

/** Where each frame time sits in the file, and the time browsers use for it (in hundredths of a second). */
export type GifTiming = { width: number; height: number; delays: { at: number; cs: number }[] };

export function readTiming(bytes: Uint8Array): GifTiming {
  const head = String.fromCharCode(...bytes.subarray(0, 6));
  if (head !== 'GIF87a' && head !== 'GIF89a') throw new Error('This file is not a GIF.');
  const u16 = (i: number) => bytes[i] | (bytes[i + 1] << 8);
  const table = (packed: number) => (packed & 0x80 ? 3 * 2 ** ((packed & 7) + 1) : 0);
  const skipBlocks = (i: number) => {
    while (i < bytes.length && bytes[i] !== 0) i += bytes[i] + 1;
    return i + 1;
  };
  const delays: GifTiming['delays'] = [];
  let i = 13 + table(bytes[10]);
  while (i < bytes.length && bytes[i] !== 0x3b) {
    if (bytes[i] === 0x21) {
      if (bytes[i + 1] === 0xf9) {
        const cs = u16(i + 4);
        // Browsers play a time of 0 or 1 as a tenth of a second.
        delays.push({ at: i + 4, cs: cs < 2 ? 10 : cs });
      }
      i = skipBlocks(i + 2);
    } else if (bytes[i] === 0x2c) {
      i = skipBlocks(i + 10 + table(bytes[i + 9]) + 1);
    } else break;
  }
  if (delays.length < 2) throw new Error('This GIF has no moving frames with a time to change.');
  return { width: u16(6), height: u16(8), delays };
}

/** A copy of the file at a new speed. 2 is twice as fast. Also returns the real total time. */
export function changeSpeed(bytes: Uint8Array, timing: GifTiming, rate: number): { bytes: Uint8Array; totalCs: number; capped: boolean } {
  const out = bytes.slice();
  let owed = 0;
  let totalCs = 0;
  let capped = false;
  for (const { at, cs } of timing.delays) {
    // Carry the rounding over to the next frame, so the total time stays right.
    const exact = cs / rate + owed;
    const n = Math.min(65535, Math.max(2, Math.round(exact)));
    if (cs / rate < 1.99) capped = true;
    owed = Math.max(-1, Math.min(1, exact - n));
    out[at] = n & 255;
    out[at + 1] = n >> 8;
    totalCs += n;
  }
  return { bytes: out, totalCs, capped };
}
