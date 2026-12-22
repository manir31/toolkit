// Small result boxes shared by the calculators: a value on top and a label under it.
export type Row = [label: string, value: string, wide?: boolean];

export function showStats(box: HTMLElement, rows: Row[]) {
  box.replaceChildren(
    ...rows.map(([label, value, wide]) => {
      const d = document.createElement('div');
      d.className = 'stat' + (wide ? ' wide-stat' : '');
      const b = document.createElement('b');
      b.textContent = value;
      const s = document.createElement('span');
      s.textContent = label;
      d.append(b, s);
      return d;
    }),
  );
}
