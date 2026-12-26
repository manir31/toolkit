// Works out where photos go on a sheet of paper. All lengths are in inches.

export type Sheet = { pw: number; ph: number; cw: number; ch: number; cols: number; rows: number; x0: number; y0: number; gap: number };

export const sheetMargin = 0.25;

const centre = (pw: number, ph: number, cw: number, ch: number, cols: number, rows: number, gap: number): Sheet => ({
  pw, ph, cw, ch, cols, rows, gap,
  x0: (pw - cols * cw - (cols - 1) * gap) / 2,
  y0: (ph - rows * ch - (rows - 1) * gap) / 2,
});

/** The way to place prints of one size that fits the most on a sheet. The paper and the prints may both be turned. */
export function sheetForSize(paper: [number, number], print: [number, number], gap: number): Sheet | null {
  let best: Sheet | null = null;
  const fit = (room: number, size: number) => Math.floor((room - sheetMargin * 2 + gap) / (size + gap) + 1e-6);
  for (const [pw, ph] of [paper, [paper[1], paper[0]]])
    for (const [cw, ch] of [print, [print[1], print[0]]]) {
      const cols = fit(pw, cw);
      const rows = fit(ph, ch);
      if (cols > 0 && rows > 0 && (!best || cols * rows > best.cols * best.rows)) best = centre(pw, ph, cw, ch, cols, rows, gap);
    }
  return best;
}

/** Splits the sheet into equal boxes. The paper is turned when that suits the shape of the photos better. */
export function sheetForCount(paper: [number, number], count: number, gap: number, photoRatio: number): Sheet {
  const [short, long] = ({ 1: [1, 1], 2: [1, 2], 4: [2, 2], 6: [2, 3], 9: [3, 3], 12: [3, 4], 20: [4, 5] } as Record<number, [number, number]>)[count];
  const make = (pw: number, ph: number, cols: number, rows: number) =>
    centre(pw, ph, (pw - sheetMargin * 2 - (cols - 1) * gap) / cols, (ph - sheetMargin * 2 - (rows - 1) * gap) / rows, cols, rows, gap);
  const upright = make(paper[0], paper[1], short, long);
  const side = make(paper[1], paper[0], long, short);
  const off = (s: Sheet) => Math.abs(Math.log(s.cw / s.ch / photoRatio));
  return off(side) < off(upright) - 1e-6 ? side : upright;
}
