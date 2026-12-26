// Numbers behind the photo storage calculator. The article "how many pictures can 32GB hold" uses the same ones.

export const cardSizes = [8, 16, 32, 64, 128, 256, 512, 1000, 2000];

/** Typical size of one photo, in MB. Sources are listed in the article. */
export const photoKinds = [
  { name: 'Phone, 12 MP HEIC', mb: 2.5 },
  { name: 'Phone, 12 MP JPG', mb: 3.5 },
  { name: 'iPhone, 48 MP HEIF Max', mb: 5 },
  { name: 'Camera, 24 MP JPG', mb: 9 },
  { name: 'Phone, 108 MP', mb: 20 },
  { name: 'Camera, 24 MP RAW', mb: 27 },
  { name: 'iPhone, 48 MP ProRAW', mb: 75 },
];

/** Formatting takes a little space, so about 95% of the size on the label holds photos. */
export const usableMb = (gb: number) => gb * 1000 * 0.95;

/** Rounded down to three figures, because the photo size is only typical. */
export function photosThatFit(gb: number, mb: number, usedGb = 0): number {
  const n = Math.max(0, usableMb(gb) - usedGb * 1000) / mb;
  const step = 10 ** Math.max(0, Math.floor(Math.log10(n || 1)) - 2);
  return Math.floor(n / step + 1e-9) * step;
}
