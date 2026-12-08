// Shared engine for the Data workspace: reading files (CSV, TSV, JSON, XLSX), separator detection,
// type guessing, a sortable table preview and a tiny XLSX writer. Everything runs in the browser.
import { unzipSync, zipSync, strFromU8, strToU8 } from 'fflate';

export type Table = { headers: string[]; rows: string[][] };
export type ColType = 'number' | 'boolean' | 'date' | 'empty' | 'text';

export const DELIMS: Record<string, string> = { ',': 'Comma', ';': 'Semicolon', '\t': 'Tab', '|': 'Pipe' };

/** Picks the separator that splits the first lines into the most even number of columns. */
export function detectDelimiter(text: string): string {
  const lines = text.split(/\r?\n/).filter((l) => l.trim()).slice(0, 20);
  let best = ',';
  let bestScore = -1;
  for (const d of Object.keys(DELIMS)) {
    const counts = lines.map((l) => parseCsv(l, d)[0]?.length ?? 1);
    if (!counts.length) continue;
    const first = counts[0];
    if (first < 2) continue;
    const same = counts.filter((c) => c === first).length;
    const score = same * 100 + first;
    if (score > bestScore) { bestScore = score; best = d; }
  }
  return best;
}

/** RFC 4180 CSV parser. Quoted cells may hold separators, quotes ("") and new lines. */
export function parseCsv(text: string, d = ','): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let q = false;
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; } else q = false;
      } else cur += c;
    } else if (c === '"' && cur === '') q = true;
    else if (c === d) { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cur);
      rows.push(row);
      row = [];
      cur = '';
    } else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}

export const quoteCell = (c: string, d = ',', all = false) => (all || c.includes(d) || /["\n\r]/.test(c) || /^\s|\s$/.test(c) ? `"${c.replace(/"/g, '""')}"` : c);
export const toCsv = (rows: string[][], d = ',', all = false) => rows.map((r) => r.map((c) => quoteCell(c ?? '', d, all)).join(d)).join('\n');

/** Turns parsed rows into a table, padding short rows so every row has the same width. */
export function toTable(rows: string[][], header = true): Table & { ragged: number } {
  const width = Math.max(0, ...rows.map((r) => r.length));
  let ragged = 0;
  const pad = (r: string[]) => {
    if (r.length !== width) ragged++;
    return Array.from({ length: width }, (_, i) => r[i] ?? '');
  };
  if (!rows.length) return { headers: [], rows: [], ragged: 0 };
  const headers = header ? pad(rows[0]).map((h, i) => h.trim() || `Column ${i + 1}`) : Array.from({ length: width }, (_, i) => `Column ${i + 1}`);
  const body = (header ? rows.slice(1) : rows).map(pad);
  return { headers: dedupe(headers), rows: body, ragged };
}

function dedupe(names: string[]) {
  const seen = new Map<string, number>();
  return names.map((n) => {
    const k = seen.get(n) ?? 0;
    seen.set(n, k + 1);
    return k ? `${n}_${k + 1}` : n;
  });
}

const NUM = /^[-+]?(\d{1,3}(,\d{3})+|\d+)?(\.\d+)?([eE][-+]?\d+)?$/;
export const isNumber = (v: string) => v.trim() !== '' && NUM.test(v.trim()) && /\d/.test(v);
export const toNumber = (v: string) => Number(v.trim().replace(/,/g, ''));
const isBool = (v: string) => /^(true|false|yes|no)$/i.test(v.trim());
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}(:\d{2})?)?/.test(v.trim()) || /^\d{1,2}[/.]\d{1,2}[/.]\d{2,4}$/.test(v.trim());

/** Guesses the type of a column from its non empty cells. */
export function columnType(values: string[]): ColType {
  const filled = values.filter((v) => v.trim() !== '');
  if (!filled.length) return 'empty';
  if (filled.every(isNumber)) return 'number';
  if (filled.every(isBool)) return 'boolean';
  if (filled.every(isDate)) return 'date';
  return 'text';
}

/** Casts one cell for JSON output. */
export function cast(v: string): unknown {
  const t = v.trim();
  if (t === '') return null;
  if (/^(true|false)$/i.test(t)) return t.toLowerCase() === 'true';
  if (/^null$/i.test(t)) return null;
  if (/^[-+]?(\d+)(\.\d+)?([eE][-+]?\d+)?$/.test(t) && !/^[-+]?0\d/.test(t) && t.length < 16) return Number(t);
  return v;
}

/* ---------- Reading files ---------- */

export type Loaded = { kind: 'csv' | 'json'; text: string; name: string; note?: string };

/** Reads a dropped or chosen file. XLSX is turned into CSV text (first sheet). */
export async function readDataFile(file: File): Promise<Loaded> {
  const name = file.name;
  if (/\.xlsx$/i.test(name) || file.type.includes('spreadsheetml')) {
    const rows = await readXlsx(new Uint8Array(await file.arrayBuffer()));
    return { kind: 'csv', text: toCsv(rows), name, note: 'First sheet of the workbook was opened.' };
  }
  if (/\.xls$/i.test(name)) throw new Error('Old .xls files are not supported. Save the sheet as .xlsx or .csv and try again.');
  const text = await file.text();
  if (/\.(json|ndjson|geojson)$/i.test(name) || /^\s*[[{]/.test(text)) return { kind: 'json', text, name };
  return { kind: 'csv', text, name };
}

/** Minimal XLSX reader: shared strings, inline strings, numbers and booleans from the first sheet. */
export function readXlsx(bytes: Uint8Array): string[][] {
  const files = unzipSync(bytes);
  const xml = (p: string) => (files[p] ? new DOMParser().parseFromString(strFromU8(files[p]), 'application/xml') : null);
  const shared: string[] = [];
  const ss = xml('xl/sharedStrings.xml');
  ss?.querySelectorAll('si').forEach((si) => shared.push([...si.querySelectorAll('t')].map((t) => t.textContent ?? '').join('')));
  const wb = xml('xl/workbook.xml');
  const rels = xml('xl/_rels/workbook.xml.rels');
  let sheetPath = 'xl/worksheets/sheet1.xml';
  const first = wb?.querySelector('sheet');
  const rid = first?.getAttribute('r:id') ?? first?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
  if (rid && rels) {
    const rel = [...rels.querySelectorAll('Relationship')].find((r) => r.getAttribute('Id') === rid);
    const target = rel?.getAttribute('Target');
    if (target) sheetPath = target.startsWith('/') ? target.slice(1) : 'xl/' + target.replace(/^\.\//, '');
  }
  const sheet = xml(sheetPath);
  if (!sheet) throw new Error('Could not find a sheet in this workbook.');
  const out: string[][] = [];
  const colIndex = (ref: string) => {
    const letters = /^[A-Z]+/.exec(ref)?.[0] ?? 'A';
    return [...letters].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
  };
  sheet.querySelectorAll('sheetData > row').forEach((row) => {
    const r: string[] = [];
    row.querySelectorAll('c').forEach((c, k) => {
      const ref = c.getAttribute('r');
      const i = ref ? colIndex(ref) : k;
      const t = c.getAttribute('t');
      const v = c.querySelector('v')?.textContent ?? '';
      let value = v;
      if (t === 's') value = shared[Number(v)] ?? '';
      else if (t === 'inlineStr') value = [...c.querySelectorAll('is t')].map((x) => x.textContent ?? '').join('');
      else if (t === 'b') value = v === '1' ? 'TRUE' : 'FALSE';
      while (r.length < i) r.push('');
      r[i] = value;
    });
    const at = Number(row.getAttribute('r')) - 1;
    while (Number.isFinite(at) && out.length < at) out.push([]);
    out.push(r);
  });
  return out.filter((r) => r.some((x) => x !== ''));
}

const xmlEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');

/** Minimal XLSX writer: one sheet, numbers stay numbers, everything else is text. */
export function writeXlsx(rows: string[][], sheetName = 'Sheet1'): Blob {
  const col = (i: number) => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  const body = rows.map((r, ri) => `<row r="${ri + 1}">${r.map((v, ci) => {
    const ref = `${col(ci)}${ri + 1}`;
    if (ri > 0 && /^[-+]?\d+(\.\d+)?$/.test(v.trim()) && v.trim().length < 16 && !/^[-+]?0\d/.test(v.trim())) return `<c r="${ref}"><v>${v.trim()}</v></c>`;
    return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(v ?? '')}</t></is></c>`;
  }).join('')}</row>`).join('');
  const files: Record<string, Uint8Array> = {
    '[Content_Types].xml': strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),
    '_rels/.rels': strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'),
    'xl/workbook.xml': strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xmlEsc(sheetName)}" sheetId="1" r:id="rId1"/></sheets></workbook>`),
    'xl/_rels/workbook.xml.rels': strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'),
    'xl/worksheets/sheet1.xml': strToU8(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${body}</sheetData></worksheet>`),
  };
  return new Blob([zipSync(files) as BlobPart], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/* ---------- Sortable table preview ---------- */

export type TableOpts = {
  maxRows?: number;
  /** Column index to CSS class, for highlighting (for example 'src' or 'new'). */
  mark?: Record<number, string>;
  filter?: string;
  caption?: string;
};

const TYPE_LABEL: Record<ColType, string> = { number: '123', boolean: 'yes/no', date: 'date', empty: 'empty', text: 'abc' };

/** Draws a sortable table with a type badge on each column. Click a header to sort. */
export function renderTable(box: HTMLElement, t: Table, opts: TableOpts = {}) {
  const max = opts.maxRows ?? 300;
  const state = (box as HTMLElement & { _sort?: { col: number; dir: 1 | -1 } })._sort;
  let rows = t.rows;
  if (opts.filter) {
    const f = opts.filter.toLowerCase();
    rows = rows.filter((r) => r.some((c) => c.toLowerCase().includes(f)));
  }
  const types = t.headers.map((_, i) => columnType(t.rows.slice(0, 500).map((r) => r[i] ?? '')));
  if (state) {
    const { col, dir } = state;
    const num = types[col] === 'number';
    rows = [...rows].sort((a, b) => {
      const x = a[col] ?? '', y = b[col] ?? '';
      if (num) return ((isNumber(x) ? toNumber(x) : -Infinity) - (isNumber(y) ? toNumber(y) : -Infinity)) * dir;
      return x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' }) * dir;
    });
  }
  const table = document.createElement('table');
  table.className = 'data-table dk-table';
  if (opts.caption) {
    const cap = document.createElement('caption');
    cap.className = 'sr-only';
    cap.textContent = opts.caption;
    table.append(cap);
  }
  const thead = table.createTHead().insertRow();
  const corner = document.createElement('th');
  corner.scope = 'col';
  corner.className = 'dk-idx';
  corner.innerHTML = '<span class="sr-only">Row</span>#';
  thead.append(corner);
  t.headers.forEach((h, i) => {
    const th = document.createElement('th');
    th.scope = 'col';
    if (opts.mark?.[i]) th.className = `dk-${opts.mark[i]}`;
    const sorted = state?.col === i;
    th.setAttribute('aria-sort', sorted ? (state!.dir === 1 ? 'ascending' : 'descending') : 'none');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dk-sort';
    b.innerHTML = `<span class="dk-name"></span><span class="dk-type" data-type="${types[i]}">${TYPE_LABEL[types[i]]}</span><span aria-hidden="true" class="dk-arrow">${sorted ? (state!.dir === 1 ? '▲' : '▼') : '↕'}</span>`;
    b.querySelector('.dk-name')!.textContent = h;
    b.addEventListener('click', () => {
      const cur = (box as HTMLElement & { _sort?: { col: number; dir: 1 | -1 } })._sort;
      (box as HTMLElement & { _sort?: { col: number; dir: 1 | -1 } })._sort = cur?.col === i ? (cur.dir === 1 ? { col: i, dir: -1 } : undefined) : { col: i, dir: 1 };
      renderTable(box, t, opts);
      (box.querySelectorAll('.dk-sort')[i] as HTMLElement)?.focus();
    });
    th.append(b);
    thead.append(th);
  });
  const tb = table.createTBody();
  rows.slice(0, max).forEach((r, ri) => {
    const tr = tb.insertRow();
    const idx = document.createElement('th');
    idx.scope = 'row';
    idx.className = 'dk-idx';
    idx.textContent = String(ri + 1);
    tr.append(idx);
    t.headers.forEach((_, i) => {
      const td = tr.insertCell();
      const v = r[i] ?? '';
      td.textContent = v;
      if (v === '') td.className = 'dk-empty';
      if (opts.mark?.[i]) td.classList.add(`dk-${opts.mark[i]}`);
      if (types[i] === 'number') td.classList.add('dk-num');
    });
  });
  const wrap = document.createElement('div');
  wrap.className = 'table-wrap dk-wrap';
  wrap.tabIndex = 0;
  wrap.setAttribute('role', 'region');
  wrap.setAttribute('aria-label', opts.caption || 'Table preview');
  wrap.append(table);
  const foot = document.createElement('p');
  foot.className = 'kit-hint';
  foot.textContent = rows.length > max ? `Showing the first ${max} of ${rows.length.toLocaleString()} rows. Every row is still converted.` : `${rows.length.toLocaleString()} row${rows.length === 1 ? '' : 's'}${opts.filter ? ' match the filter' : ''}.`;
  box.replaceChildren(wrap, foot);
}

/* ---------- KPI strip ---------- */

export function kpis(box: HTMLElement, items: [string, string | number, string?][]) {
  box.replaceChildren(
    ...items.map(([label, value, kind]) => {
      const d = document.createElement('div');
      d.className = 'dk-kpi' + (kind ? ` ${kind}` : '');
      const b = document.createElement('b');
      b.textContent = typeof value === 'number' ? value.toLocaleString() : value;
      const s = document.createElement('span');
      s.textContent = label;
      d.append(b, s);
      return d;
    }),
  );
}

/* ---------- JSON syntax colours ---------- */

const htmlEsc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
/** Wraps keys, strings, numbers and literals in spans for colour. Input is JSON text. */
export function highlightJson(json: string, limit = 200_000): string {
  if (json.length > limit) return htmlEsc(json);
  return htmlEsc(json).replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)/g, (m, str, colon, lit, num) => {
    if (str) return colon ? `<span class="j-key">${str}</span>${colon}` : `<span class="j-str">${str}</span>`;
    if (lit) return `<span class="j-lit">${lit}</span>`;
    if (num) return `<span class="j-num">${num}</span>`;
    return m;
  });
}

/** Finds the line and column of a JSON parse error, where the browser tells the position. */
export function jsonErrorAt(text: string, err: Error): { line: number; col: number; msg: string } | null {
  const m = /position (\d+)/i.exec(err.message);
  let pos = m ? Number(m[1]) : -1;
  const lc = /line (\d+) column (\d+)/i.exec(err.message);
  if (lc) return { line: +lc[1], col: +lc[2], msg: err.message };
  if (pos < 0) return null;
  pos = Math.min(pos, text.length);
  const before = text.slice(0, pos).split('\n');
  return { line: before.length, col: before[before.length - 1].length + 1, msg: err.message };
}

export function fileSize(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
