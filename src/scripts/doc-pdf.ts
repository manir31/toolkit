import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { wrapText } from './pdf-utils';

/** One piece of a document: a heading, a paragraph, a list item, a code line group, a rule or a page break. */
export type Block = { t: 'h1' | 'h2' | 'h3' | 'p' | 'li' | 'pre' | 'hr' | 'break'; text?: string };

const SWAP: Record<string, string> = { '‘': "'", '’': "'", '“': '"', '”': '"', '–': '-', '—': '-', '•': '*', '…': '...', ' ': ' ', '→': '->', '←': '<-', '✓': 'v', '✔': 'v' };
/** The standard PDF fonts draw Latin letters only, so swap the rest for a close match or a question mark. */
export const toLatin = (s: string) => s.replace(/\t/g, '    ').replace(/[^\x20-\x7E\xA0-\xFF\n]/g, (ch) => SWAP[ch] ?? '?').replace(/ /g, ' ');

export async function blocksToPdf(blocks: Block[], opts: { landscape?: boolean; size?: number; slides?: boolean } = {}): Promise<{ bytes: Uint8Array; pages: number }> {
  const doc = await PDFDocument.create();
  const reg = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const mono = await doc.embedFont(StandardFonts.Courier);
  const base = opts.size ?? (opts.slides ? 20 : 11);
  const [W, H] = opts.landscape ? [841.89, 595.28] : [595.28, 841.89];
  const M = 56;
  let page = doc.addPage([W, H]);
  let y = H - M;
  const newPage = () => { page = doc.addPage([W, H]); y = H - M; };
  const draw = (text: string, font: PDFFont, size: number, x: number, color = rgb(0.08, 0.08, 0.08)) => {
    page.drawText(text, { x, y: y - size, size, font, color });
  };
  const sizes = { h1: base * 1.9, h2: base * 1.5, h3: base * 1.2, p: base, li: base, pre: base * 0.85 };
  for (const b of blocks) {
    if (b.t === 'break') { if (y < H - M - 1) newPage(); continue; }
    if (b.t === 'hr') { y -= 6; page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.8, color: rgb(0.6, 0.6, 0.6) }); y -= 10; continue; }
    const size = sizes[b.t];
    const font = b.t === 'pre' ? mono : b.t === 'p' || b.t === 'li' ? reg : bold;
    const indent = b.t === 'li' ? 18 : 0;
    const text = toLatin(b.t === 'li' ? b.text ?? '' : b.text ?? '');
    const lines = b.t === 'pre' ? text.split('\n') : wrapText(font, text, size, W - M * 2 - indent);
    const lh = size * 1.4;
    if (b.t.startsWith('h') && y - lh * 2 < M) newPage();
    if (b.t.startsWith('h')) y -= size * 0.5;
    lines.forEach((line, i) => {
      if (y - lh < M) newPage();
      if (b.t === 'li' && i === 0) draw('*', reg, size, M + 4);
      draw(line, font, size, M + indent);
      y -= lh;
    });
    y -= b.t === 'li' ? 2 : size * 0.45;
  }
  return { bytes: await doc.save(), pages: doc.getPageCount() };
}

const BLOCK_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'pre', 'tr', 'blockquote', 'hr', 'div', 'section', 'article', 'header', 'footer', 'table', 'ul', 'ol', 'dd', 'dt']);

/** Turns HTML into plain blocks. Pictures, scripts and styles are left out. */
export function htmlToBlocks(html: string): Block[] {
  const dom = new DOMParser().parseFromString(html, 'text/html');
  dom.querySelectorAll('script,style,noscript,template,head').forEach((n) => n.remove());
  const out: Block[] = [];
  const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
  const walk = (el: Element) => {
    const tag = el.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) { const t = clean(el.textContent ?? ''); if (t) out.push({ t: tag === 'h1' ? 'h1' : tag === 'h2' ? 'h2' : 'h3', text: t }); return; }
    if (tag === 'hr') { out.push({ t: 'hr' }); return; }
    if (tag === 'pre') { out.push({ t: 'pre', text: (el.textContent ?? '').replace(/\n+$/, '') }); return; }
    if (tag === 'li') {
      const own = Array.from(el.childNodes).filter((n) => !(n instanceof Element && /^(ul|ol)$/i.test(n.tagName))).map((n) => n.textContent ?? '').join('');
      const t = clean(own); if (t) out.push({ t: 'li', text: t });
      el.querySelectorAll(':scope > ul, :scope > ol').forEach((n) => walk(n));
      return;
    }
    if (tag === 'tr') { const t = Array.from(el.children).map((c) => clean(c.textContent ?? '')).filter(Boolean).join('  |  '); if (t) out.push({ t: 'p', text: t }); return; }
    if (tag === 'p' || tag === 'blockquote' || tag === 'dd' || tag === 'dt') {
      const hasBlock = Array.from(el.children).some((c) => BLOCK_TAGS.has(c.tagName.toLowerCase()));
      if (!hasBlock) { const t = clean(el.textContent ?? ''); if (t) out.push({ t: 'p', text: t }); return; }
    }
    // A container: read the text that sits directly in it, in order, and then its block children.
    let run = '';
    const flush = () => { const t = clean(run); if (t) out.push({ t: 'p', text: t }); run = ''; };
    el.childNodes.forEach((n) => {
      if (n.nodeType === 3) run += n.textContent ?? '';
      else if (n instanceof Element) {
        const tn = n.tagName.toLowerCase();
        if (tn === 'br') run += ' ';
        else if (BLOCK_TAGS.has(tn) || /^h[1-6]$/.test(tn)) { flush(); walk(n); }
        else run += n.textContent ?? '';
      }
    });
    flush();
  };
  walk(dom.body);
  return out;
}

/** Reads text, headings, lists and tables from a .docx file. */
export async function docxToBlocks(data: Uint8Array): Promise<Block[]> {
  const { unzipSync, strFromU8 } = await import('fflate');
  const files = unzipSync(data, { filter: (f) => f.name === 'word/document.xml' });
  const xml = files['word/document.xml'];
  if (!xml) throw new Error('This does not look like a Word .docx file.');
  const dom = new DOMParser().parseFromString(strFromU8(xml), 'application/xml');
  const out: Block[] = [];
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const para = (p: Element) => {
    let text = '';
    let brk = false;
    p.querySelectorAll('*').forEach((n) => {
      if (n.namespaceURI !== W) return;
      if (n.localName === 't') text += n.textContent ?? '';
      else if (n.localName === 'tab') text += '    ';
      else if (n.localName === 'br') { if (n.getAttributeNS(W, 'type') === 'page') brk = true; else text += '\n'; }
    });
    const style = p.getElementsByTagNameNS(W, 'pStyle')[0]?.getAttributeNS(W, 'val') ?? '';
    const isList = p.getElementsByTagNameNS(W, 'numPr').length > 0 || /list/i.test(style);
    const t: Block['t'] = /^(title|heading ?1)$/i.test(style) ? 'h1' : /^heading ?2$/i.test(style) ? 'h2' : /^heading ?[3-9]$/i.test(style) ? 'h3' : isList ? 'li' : 'p';
    if (text.trim()) out.push({ t, text: text.trim() });
    if (brk) out.push({ t: 'break' });
  };
  const body = dom.getElementsByTagNameNS(W, 'body')[0];
  const walk = (parent: Element) => {
    Array.from(parent.children).forEach((c) => {
      if (c.namespaceURI !== W) return;
      if (c.localName === 'p') para(c);
      else if (c.localName === 'tbl') {
        Array.from(c.getElementsByTagNameNS(W, 'tr')).forEach((tr) => {
          const cells = Array.from(tr.getElementsByTagNameNS(W, 'tc')).map((tc) => Array.from(tc.getElementsByTagNameNS(W, 't')).map((x) => x.textContent ?? '').join('').trim());
          if (cells.some(Boolean)) out.push({ t: 'p', text: cells.join('  |  ') });
        });
      } else if (c.localName === 'sdt') { const content = c.getElementsByTagNameNS(W, 'sdtContent')[0]; if (content) walk(content); }
    });
  };
  if (body) walk(body);
  return out;
}

/** Reads the text of every slide in a .pptx file. Each slide becomes one page. */
export async function pptxToBlocks(data: Uint8Array): Promise<Block[]> {
  const { unzipSync, strFromU8 } = await import('fflate');
  const files = unzipSync(data, { filter: (f) => /^ppt\/slides\/slide\d+\.xml$/.test(f.name) });
  const names = Object.keys(files).sort((a, b) => Number(a.match(/(\d+)\.xml/)![1]) - Number(b.match(/(\d+)\.xml/)![1]));
  if (!names.length) throw new Error('This does not look like a PowerPoint .pptx file.');
  const out: Block[] = [];
  names.forEach((n, idx) => {
    const dom = new DOMParser().parseFromString(strFromU8(files[n]), 'application/xml');
    const paras = Array.from(dom.getElementsByTagName('a:p')).map((p) => Array.from(p.getElementsByTagName('a:t')).map((t) => t.textContent ?? '').join('').trim()).filter(Boolean);
    if (idx) out.push({ t: 'break' });
    out.push({ t: 'h3', text: `Slide ${idx + 1}` });
    paras.forEach((t, i) => out.push({ t: i === 0 ? 'h2' : 'li', text: t }));
  });
  return out;
}
