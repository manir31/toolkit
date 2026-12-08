// Wires the DataWorkspace component: open or drop a file, paste, Example, separator auto detect,
// dataset summary, and the Raw / Table switch. Calls onChange whenever the data changes.
import { seg } from './kit';
import { DELIMS, detectDelimiter, fileSize, kpis, parseCsv, readDataFile, renderTable, toTable, type Table, type TableOpts } from './data-kit';
import { setStatus, clearStatus } from './tool-utils';

export type DataState = { text: string; delimiter: string; table: Table; ragged: number; name: string };

type Opts = {
  example: string;
  status: HTMLElement;
  onChange: (s: DataState) => void;
  /** For JSON tools: turns the text into a table for the preview, or throws. */
  jsonTable?: (text: string) => Table;
  tableOpts?: () => TableOpts;
  extraKpis?: (s: DataState) => [string, string | number, string?][];
};

export function dataWorkspace(o: Opts) {
  const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
  const input = $<HTMLTextAreaElement>('dk-input');
  const tableBox = $('dk-table');
  const isJson = !!$('dk').dataset.json;
  const delim = seg($('dk-delim'), () => run());
  const header = document.getElementById('dk-header') as HTMLInputElement | null;
  const filter = $<HTMLInputElement>('dk-filter');
  let name = '';
  let state: DataState = { text: '', delimiter: ',', table: { headers: [], rows: [] }, ragged: 0, name: '' };

  const view = seg($('dk-view'), () => show());
  function show() {
    const raw = view.value === 'raw' || !input.value.trim();
    input.hidden = !raw;
    tableBox.hidden = raw;
    $('dk-filter-wrap').hidden = raw;
  }

  let timer = 0;
  function run() {
    clearTimeout(timer);
    timer = window.setTimeout(compute, input.value.length > 200_000 ? 250 : 60);
  }

  function compute() {
    const text = input.value;
    let table: Table = { headers: [], rows: [] };
    let ragged = 0;
    let d = ',';
    let problem = '';
    if (text.trim()) {
      if (isJson) {
        try {
          table = o.jsonTable ? o.jsonTable(text) : table;
        } catch (e) {
          problem = (e as Error).message;
        }
      } else {
        d = delim.value === 'auto' ? detectDelimiter(text) : delim.value;
        const det = $('dk-detected');
        det.hidden = delim.value !== 'auto';
        det.textContent = `Detected: ${DELIMS[d] ?? 'Comma'}`;
        const t = toTable(parseCsv(text, d), header?.checked ?? true);
        table = t;
        ragged = t.ragged;
      }
    } else if (!isJson) $('dk-detected').hidden = true;
    state = { text, delimiter: d, table, ragged, name };
    const cells = table.rows.length * table.headers.length;
    const empty = table.rows.reduce((n, r) => n + r.filter((c) => c.trim() === '').length, 0);
    if (text.trim() && !problem) {
      kpis($('dk-kpis'), [
        ['Rows', table.rows.length],
        ['Columns', table.headers.length],
        ['Empty cells', cells ? `${((empty / cells) * 100).toFixed(1)}%` : '0%'],
        [isJson ? 'Problems' : 'Uneven rows', ragged, ragged ? 'bad' : 'good'],
        ['Size', fileSize(new Blob([text]).size)],
        ...(o.extraKpis ? o.extraKpis(state) : []),
      ]);
    } else $('dk-kpis').replaceChildren();
    if (table.headers.length) renderTable(tableBox, table, { ...(o.tableOpts?.() ?? {}), filter: filter.value, caption: 'Preview of your data' });
    else tableBox.replaceChildren();
    show();
    o.onChange(state);
  }

  async function open(file: File) {
    try {
      const loaded = await readDataFile(file);
      if (isJson && loaded.kind !== 'json') throw new Error('This tool needs a JSON file.');
      name = file.name.replace(/\.[^.]+$/, '');
      input.value = loaded.text;
      if (loaded.note) setStatus(o.status, 'info', loaded.note);
      else clearStatus(o.status);
      if (loaded.kind === 'json' && !isJson) setStatus(o.status, 'info', 'That looks like JSON. Opened as text.');
      compute();
    } catch (e) {
      setStatus(o.status, 'error', (e as Error).message || 'Could not open that file.');
    }
  }

  $<HTMLInputElement>('dk-file').addEventListener('change', (e) => {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) open(f);
    (e.target as HTMLInputElement).value = '';
  });
  const drop = $('dk-drop');
  const dk = $('dk');
  dk.addEventListener('dragover', (e) => { e.preventDefault(); drop.dataset.drag = 'true'; });
  dk.addEventListener('dragleave', (e) => { if (!dk.contains(e.relatedTarget as Node)) delete drop.dataset.drag; });
  dk.addEventListener('drop', (e) => {
    e.preventDefault();
    delete drop.dataset.drag;
    const f = e.dataTransfer?.files?.[0];
    if (f) open(f);
  });
  $('dk-example').addEventListener('click', () => { name = 'example'; input.value = o.example; clearStatus(o.status); compute(); });
  $('dk-clear').addEventListener('click', () => { input.value = ''; name = ''; clearStatus(o.status); compute(); input.focus(); });
  input.addEventListener('input', run);
  header?.addEventListener('change', run);
  filter.addEventListener('input', () => {
    if (state.table.headers.length) renderTable(tableBox, state.table, { ...(o.tableOpts?.() ?? {}), filter: filter.value, caption: 'Preview of your data' });
  });

  // Paste anywhere and the home page drop box put text into the first textarea; listen for that too.
  input.addEventListener('change', run);
  show();
  if (input.value.trim()) compute();

  return {
    get state() { return state; },
    refresh: compute,
    setText(t: string) { input.value = t; compute(); },
    get name() { return name || 'data'; },
  };
}
