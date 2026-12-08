// Shared pieces for the Text tools: live stats, Undo and Redo, auto save,
// find and highlight, sample text and "Send to" another text tool.
import { putHandoff } from './handoff';

export const SAMPLE_TEXT = `Pebblebox keeps every tool in your browser. Nothing you type here is uploaded, so you can paste drafts, notes and private emails without worry.

Good writing is usually short and clear. Long sentences that keep adding one more idea after another idea tend to lose the reader somewhere around the middle, and then the point is really quite hard to find again.

Try the tools on this sample. Change the case, find a word, or remove duplicate lines. Every change can be undone.`;

export type TextStats = {
  words: number;
  chars: number;
  charsNoSpace: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingSec: number;
  speakingSec: number;
};

const WORD_RE = /[\p{L}\p{N}][\p{L}\p{N}'’_-]*/gu;

export function countWords(s: string): number {
  return (s.match(WORD_RE) ?? []).length;
}

export function sentencesOf(s: string): { text: string; start: number }[] {
  const out: { text: string; start: number }[] = [];
  const re = /[^.!?\n]+(?:[.!?]+["')\]]*|(?=\n)|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m[0].length === 0) { re.lastIndex++; continue; }
    const lead = m[0].length - m[0].trimStart().length;
    const text = m[0].trim();
    if (text && /[\p{L}\p{N}]/u.test(text)) out.push({ text, start: m.index + lead });
  }
  return out;
}

export function textStats(s: string): TextStats {
  const words = countWords(s);
  const trimmed = s.trim();
  return {
    words,
    chars: [...s].length,
    charsNoSpace: [...s.replace(/\s/g, '')].length,
    sentences: trimmed ? sentencesOf(s).length : 0,
    paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0,
    lines: s ? s.split('\n').length : 0,
    readingSec: Math.round((words / 238) * 60),
    speakingSec: Math.round((words / 140) * 60),
  };
}

export function formatDuration(sec: number): string {
  if (sec <= 0) return '0 s';
  if (sec < 60) return `${sec} s`;
  const m = Math.floor(sec / 60);
  const r = sec % 60;
  if (m < 60) return r ? `${m} m ${r} s` : `${m} m`;
  return `${Math.floor(m / 60)} h ${m % 60} m`;
}

export const fmt = (n: number) => n.toLocaleString('en-US');

/** Fills elements marked data-kpi="words" (and so on) inside root with stats for the text. */
export function paintKpis(root: ParentNode, s: string) {
  const st = textStats(s);
  const values: Record<string, string> = {
    words: fmt(st.words),
    chars: fmt(st.chars),
    charsNoSpace: fmt(st.charsNoSpace),
    sentences: fmt(st.sentences),
    paragraphs: fmt(st.paragraphs),
    lines: fmt(st.lines),
    reading: formatDuration(st.readingSec),
    speaking: formatDuration(st.speakingSec),
  };
  root.querySelectorAll<HTMLElement>('[data-kpi]').forEach((el) => {
    const v = values[el.dataset.kpi!];
    if (v !== undefined) el.textContent = v;
  });
  return st;
}

/** Undo and Redo for a textarea. Snapshots are grouped while typing. */
export class TextHistory {
  private stack: string[] = [];
  private index = -1;
  private timer = 0;
  constructor(private el: HTMLTextAreaElement, private onChange: () => void, private undoBtn?: HTMLButtonElement | null, private redoBtn?: HTMLButtonElement | null) {
    this.push(el.value);
    el.addEventListener('input', () => {
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.push(el.value), 400);
    });
    el.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) { e.preventDefault(); this.flush(); this.undo(); }
      else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); this.redo(); }
    });
    undoBtn?.addEventListener('click', () => { this.flush(); this.undo(); });
    redoBtn?.addEventListener('click', () => this.redo());
    this.sync();
  }
  private flush() {
    clearTimeout(this.timer);
    if (this.el.value !== this.stack[this.index]) this.push(this.el.value);
  }
  push(value: string) {
    if (value === this.stack[this.index]) return;
    this.stack = this.stack.slice(0, this.index + 1);
    this.stack.push(value);
    if (this.stack.length > 200) this.stack.shift();
    this.index = this.stack.length - 1;
    this.sync();
  }
  /** Replaces the text as one undoable step. */
  set(value: string) {
    this.flush();
    this.el.value = value;
    this.push(value);
    this.onChange();
  }
  undo() {
    if (this.index <= 0) return;
    this.index--;
    this.el.value = this.stack[this.index];
    this.onChange();
    this.sync();
  }
  redo() {
    if (this.index >= this.stack.length - 1) return;
    this.index++;
    this.el.value = this.stack[this.index];
    this.onChange();
    this.sync();
  }
  private sync() {
    if (this.undoBtn) this.undoBtn.disabled = this.index <= 0;
    if (this.redoBtn) this.redoBtn.disabled = this.index >= this.stack.length - 1;
  }
}

/** Keeps a textarea's text in this browser so a reload does not lose it. */
export function autosave(key: string, el: HTMLTextAreaElement | HTMLInputElement, after?: () => void) {
  const full = `toolkit:draft:${key}`;
  try {
    const saved = localStorage.getItem(full);
    if (saved && !el.value) {
      el.value = saved;
      after?.();
    }
  } catch { /* storage blocked */ }
  let t = 0;
  el.addEventListener('input', () => {
    clearTimeout(t);
    t = window.setTimeout(() => {
      try {
        if (el.value) localStorage.setItem(full, el.value.slice(0, 500_000));
        else localStorage.removeItem(full);
      } catch { /* full or blocked */ }
    }, 500);
  });
}

export function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export type FindOptions = { regex?: boolean; caseSensitive?: boolean; wholeWord?: boolean };

/** Builds a global RegExp for a find query, or returns an error message. */
export function buildFind(query: string, o: FindOptions): RegExp | string | null {
  if (!query) return null;
  let src = o.regex ? query : escapeRegex(query);
  if (o.wholeWord) src = `(?<![\\p{L}\\p{N}_])(?:${src})(?![\\p{L}\\p{N}_])`;
  try {
    return new RegExp(src, `g${o.caseSensitive ? '' : 'i'}u`);
  } catch (e) {
    return (e as Error).message.replace(/^Invalid regular expression: /, '');
  }
}

export function findRanges(text: string, re: RegExp, limit = 5000): [number, number][] {
  const out: [number, number][] = [];
  re.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) && out.length < limit) {
    if (m[0].length === 0) { re.lastIndex++; continue; }
    out.push([m.index, m.index + m[0].length]);
  }
  return out;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Paints marks behind a textarea. The textarea must sit inside .hl next to a .hl-back div.
 * Ranges are [start, end, className?] and must not overlap.
 */
export function paintHighlights(back: HTMLElement, text: string, ranges: [number, number, string?][]) {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);
  let html = '';
  let pos = 0;
  for (const [s, e, cls] of sorted) {
    if (s < pos) continue;
    html += esc(text.slice(pos, s));
    html += `<mark${cls ? ` class="${cls}"` : ''}>${esc(text.slice(s, e))}</mark>`;
    pos = e;
  }
  html += esc(text.slice(pos));
  // A trailing newline needs a character after it to keep heights equal.
  back.innerHTML = html + '​';
}

/** Keeps the highlight layer scrolled with its textarea. */
export function linkScroll(area: HTMLTextAreaElement, back: HTMLElement) {
  const sync = () => {
    back.scrollTop = area.scrollTop;
    back.scrollLeft = area.scrollLeft;
  };
  area.addEventListener('scroll', sync);
  new ResizeObserver(() => {
    back.style.height = `${area.offsetHeight}px`;
    sync();
  }).observe(area);
}

/** Opens another text tool with this text already filled in. Nothing leaves the browser. */
export async function sendTo(slug: string, text: string) {
  await putHandoff({ text });
  location.href = `/tools/${slug}/?drop=1`;
}

/** Shows a small toast with an optional Undo button for a few seconds. */
export function toast(message: string, undo?: () => void, ms = 5000) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  const span = document.createElement('span');
  span.textContent = message;
  el.append(span);
  if (undo) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-secondary btn-sm';
    b.textContent = 'Undo';
    b.addEventListener('click', () => {
      undo();
      el.remove();
    });
    el.append(b);
  }
  document.body.append(el);
  setTimeout(() => el.remove(), ms);
}

/** Lets a text file be dropped onto an element and read into a textarea. */
export function textFileDrop(zone: HTMLElement, onText: (text: string, name: string) => void) {
  zone.addEventListener('dragover', (e) => {
    if (!e.dataTransfer?.types.includes('Files')) return;
    e.preventDefault();
    e.stopPropagation();
    zone.dataset.drag = 'true';
  });
  zone.addEventListener('dragleave', () => delete zone.dataset.drag);
  zone.addEventListener('drop', async (e) => {
    const f = e.dataTransfer?.files?.[0];
    delete zone.dataset.drag;
    if (!f) return;
    e.preventDefault();
    e.stopPropagation();
    if (f.size > 5_000_000) return;
    onText(await f.text(), f.name);
  });
}
