// Small text tools that share one screen (src/tools/quick-text.astro).
// Each mode turns the text into a result. get(id) reads a control by id.
import type { Tool } from './tools';

type Get = (id: string) => string;
export type QuickMode = { run: (text: string, get: Get) => string; example: string; placeholder?: string };

const lines = (t: string) => t.split(/\r?\n/);

// Letters and numbers drawn from the Unicode maths block, so they paste into LinkedIn, X and bios.
const styled = (text: string, upper: number, lower: number, digit: number | null, exceptions: Record<string, string> = {}) =>
  Array.from(text)
    .map((ch) => {
      if (exceptions[ch]) return exceptions[ch];
      const c = ch.codePointAt(0)!;
      if (c >= 65 && c <= 90) return String.fromCodePoint(upper + c - 65);
      if (c >= 97 && c <= 122) return String.fromCodePoint(lower + c - 97);
      if (digit !== null && c >= 48 && c <= 57) return String.fromCodePoint(digit + c - 48);
      return ch;
    })
    .join('');

const wrapLines = (t: string, each: boolean, fn: (s: string) => string) =>
  each ? lines(t).map((l) => (l.trim() ? fn(l) : l)).join('\n') : t.trim() ? fn(t) : t;

export const quickTextModes: Record<string, QuickMode> = {
  'punctuation-remover': {
    example: 'Hello, world! It\'s a well-known fact: "less" is more... isn\'t it?',
    run: (t, g) => {
      const keepApos = !!g('keep-apos');
      const keepEnd = !!g('keep-end');
      return t.replace(/[\p{P}\p{S}]/gu, (m, off: number, all: string) => {
        if (keepEnd && /[.!?]/.test(m)) return m;
        const between = /\p{L}|\p{N}/u.test(all[off - 1] ?? '') && /\p{L}|\p{N}/u.test(all[off + 1] ?? '');
        if (keepApos && between && /['’\-]/.test(m)) return m;
        return '';
      });
    },
  },
  'remove-words': {
    example: 'This is a very good example, and it is really just a short one.',
    run: (t, g) => {
      const list = g('words').split(/[\s,;]+/).filter(Boolean);
      if (!list.length) return t;
      const esc = list.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
      const re = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${esc})(?![\\p{L}\\p{N}_])`, g('match-case') ? 'gu' : 'giu');
      return t.replace(re, '').replace(/[ \t]{2,}/g, ' ').replace(/ +([,.;:!?])/g, '$1').replace(/^[ \t]+|[ \t]+$/gm, '');
    },
  },
  'add-quotes-to-text': {
    example: 'apple\nbanana\ncherry',
    run: (t, g) => {
      const [open, close] = g('qstyle').split('|');
      const scope = g('qscope');
      const q = (s: string) => `${open}${s}${close}`;
      if (scope === 'all') return t.trim() ? q(t.trim()) : '';
      if (scope === 'word') return t.replace(/\S+/g, (w) => q(w));
      const items = lines(t).filter((l) => l.trim()).map((l) => q(l.trim()));
      return items.join(g('qjoin') || '\n');
    },
  },
  'column-to-comma': {
    example: 'red\ngreen\nblue\ngreen',
    run: (t, g) => {
      let items = lines(t).map((l) => l.trim()).filter(Boolean);
      if (g('cdedupe')) items = [...new Set(items)];
      const w = g('cwrap');
      return items.map((i) => `${w}${i}${w}`).join(g('csep') || ',');
    },
  },
  'double-space-generator': {
    example: 'First line of text.\nSecond line of text. It has two sentences.',
    run: (t, g) => {
      const m = g('dsmode');
      if (m === 'words') return t.replace(/ +/g, '  ');
      if (m === 'after') return t.replace(/([.!?])\s+/g, '$1  ');
      if (m === 'letters') return Array.from(t).join(' ');
      return lines(t).join('\n\n');
    },
  },
  'sort-paragraphs': {
    example: 'Banana is yellow.\n\nApple is red or green.\n\nCherry is small.',
    run: (t, g) => {
      const paras = t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
      const o = g('porder');
      const cmp = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true }).compare;
      if (o === 'za') paras.sort((a, b) => cmp(b, a));
      else if (o === 'short') paras.sort((a, b) => a.length - b.length);
      else if (o === 'long') paras.sort((a, b) => b.length - a.length);
      else paras.sort(cmp);
      return paras.join('\n\n');
    },
  },
  'multiply-words': {
    example: 'hello world',
    run: (t, g) => {
      const n = Math.min(100, Math.max(1, Math.floor(Number(g('times')) || 1)));
      const s = g('mscope');
      if (s === 'all') return Array(n).fill(t.trim()).join(' ');
      if (s === 'line') return lines(t).map((l) => (l.trim() ? Array(n).fill(l.trim()).join(' ') : l)).join('\n');
      return t.replace(/\S+/g, (w) => Array(n).fill(w).join(' '));
    },
  },
  'discord-text-formatter': {
    example: 'Game night starts at 8 pm\nBring snacks',
    run: (t, g) => {
      const s = g('dstyle');
      const each = !!g('dline');
      if (s === 'block') return t.trim() ? '```\n' + t.trim() + '\n```' : '';
      const map: Record<string, (x: string) => string> = {
        bold: (x) => `**${x}**`,
        italic: (x) => `*${x}*`,
        bolditalic: (x) => `***${x}***`,
        underline: (x) => `__${x}__`,
        strike: (x) => `~~${x}~~`,
        spoiler: (x) => `||${x}||`,
        code: (x) => `\`${x}\``,
        quote: (x) => `> ${x}`,
        h1: (x) => `# ${x}`,
        h2: (x) => `## ${x}`,
        h3: (x) => `### ${x}`,
        sub: (x) => `-# ${x}`,
      };
      const lineOnly = ['quote', 'h1', 'h2', 'h3', 'sub'].includes(s);
      return wrapLines(t, each || lineOnly, map[s] ?? ((x) => x));
    },
  },
  'linkedin-text-formatter': {
    example: 'Three things I learned this year\nShip small\nAsk early\nWrite it down',
    run: (t, g) => {
      const s = g('lstyle');
      const fmt = (x: string) =>
        s === 'italic' ? styled(x, 0x1d434, 0x1d44e, null, { h: '\u210e' })
        : s === 'bolditalic' ? styled(x, 0x1d468, 0x1d482, null)
        : s === 'mono' ? styled(x, 0x1d670, 0x1d68a, 0x1d7f6)
        : styled(x, 0x1d5d4, 0x1d5ee, 0x1d7ec);
      const b = g('lbullet');
      let n = 0;
      return lines(t).map((l) => {
        if (!l.trim()) return l;
        n++;
        const mark = b === '1. ' ? `${n}. ` : b;
        return mark + fmt(l);
      }).join('\n');
    },
  },
  'add-symbols-to-text': {
    example: 'Add a little sparkle to every word',
    run: (t, g) => {
      const sym = g('symbol') || '★';
      const p = g('spos');
      if (p === 'between') return lines(t).map((l) => l.trim().split(/\s+/).filter(Boolean).join(` ${sym} `)).join('\n');
      if (p === 'after') return t.replace(/\S+/g, (w) => `${w} ${sym}`);
      return lines(t).map((l) => {
        if (!l.trim()) return l;
        if (p === 'start') return `${sym} ${l}`;
        if (p === 'end') return `${l} ${sym}`;
        return `${sym} ${l} ${sym}`;
      }).join('\n');
    },
  },
  'decimal-to-text': {
    example: '72 101 108 108 111 32 87 111 114 108 100',
    run: (t, g) => {
      if (g('ddir') === 'encode') return Array.from(t).map((c) => c.codePointAt(0)).join(' ');
      const nums = t.split(/[^0-9]+/).filter(Boolean).map(Number);
      if (nums.some((n) => n > 0x10ffff)) throw new Error('A number is too large to be a character code.');
      return nums.map((n) => String.fromCodePoint(n)).join('');
    },
  },
};

type Def = { slug: string; name: string; description: string; parent: string; steps: string[] };

const defs: Def[] = [
  { slug: 'punctuation-remover', name: 'Punctuation Remover', description: 'Strip commas, full stops, quotes and other punctuation marks from your text.', parent: 'remove-extra-spaces', steps: ['Paste your text on the left.', 'Choose whether to keep apostrophes, hyphens and sentence endings.', 'Copy the clean text.'] },
  { slug: 'remove-words', name: 'Remove Words from Text', description: 'Delete chosen words from a text, such as filler words.', parent: 'remove-extra-spaces', steps: ['Paste your text on the left.', 'Type the words to delete, separated by commas.', 'Copy the result.'] },
  { slug: 'add-quotes-to-text', name: 'Add Quotes to Text', description: 'Put quotation marks around each line, each word or the whole text.', parent: 'remove-extra-spaces', steps: ['Paste your text on the left.', 'Pick a quote style and what to wrap.', 'Copy the result.'] },
  { slug: 'column-to-comma', name: 'Column to Comma Separated List', description: 'Turn a column of lines into one comma separated list.', parent: 'remove-extra-spaces', steps: ['Paste your column on the left, one item per line.', 'Pick a separator and, if you like, quotes around each item.', 'Copy the list.'] },
  { slug: 'double-space-generator', name: 'Double Space Generator', description: 'Add a double space between words, after sentences or a blank line between lines.', parent: 'remove-extra-spaces', steps: ['Paste your text on the left.', 'Choose where the extra space goes.', 'Copy the result.'] },
  { slug: 'sort-paragraphs', name: 'Sort Paragraphs', description: 'Sort paragraphs A to Z, Z to A or by length.', parent: 'remove-extra-spaces', steps: ['Paste paragraphs separated by a blank line.', 'Choose the order.', 'Copy the sorted text.'] },
  { slug: 'multiply-words', name: 'Multiply Words', description: 'Repeat each word, each line or the whole text as many times as you need.', parent: 'remove-extra-spaces', steps: ['Type or paste your text.', 'Set how many times and what to repeat.', 'Copy the result.'] },
  { slug: 'discord-text-formatter', name: 'Discord Text Formatter', description: 'Add Discord bold, italic, spoiler, code, quote and heading marks to your message.', parent: 'remove-extra-spaces', steps: ['Type your message on the left.', 'Pick a style.', 'Copy it and paste it into Discord.'] },
  { slug: 'linkedin-text-formatter', name: 'LinkedIn Text Formatter', description: 'Make bold, italic and monospace text for LinkedIn posts, with bullet lines.', parent: 'remove-extra-spaces', steps: ['Type your post on the left.', 'Pick a style and a bullet.', 'Copy it and paste it into LinkedIn.'] },
  { slug: 'add-symbols-to-text', name: 'Add Symbols to Text', description: 'Put a symbol or emoji between words or at the ends of lines.', parent: 'remove-extra-spaces', steps: ['Type your text on the left.', 'Type the symbol and pick where it goes.', 'Copy the result.'] },
  { slug: 'decimal-to-text', name: 'Decimal to Text Converter', description: 'Turn decimal character codes such as 72 101 108 into text, or text into codes.', parent: 'text-to-decimal', steps: ['Choose a direction.', 'Paste your numbers or text.', 'Copy the result.'] },
];

export const quickTextTools: Tool[] = defs.map((d) => ({
  slug: d.slug,
  name: d.name,
  category: 'text',
  description: d.description,
  icon: 'type',
  status: 'ready' as const,
  variantOf: d.parent,
  ui: 'quick-text',
  howTo: d.steps,
}));
