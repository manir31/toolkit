// Social helpers: 2026 platform specs, platform accurate character counting, and Unicode text styles.

export const SPECS_CHECKED = 'Dec 2026';

/* ---------- Text limits ---------- */

export type TextSpec = { id: string; name: string; limit: number; fold?: number; foldMobile?: number; count: 'x' | 'grapheme' | 'char'; note: string };
export const TEXT_SPECS: TextSpec[] = [
  { id: 'x', name: 'X', limit: 280, count: 'x', note: 'Links count as 23. Emoji and most Asian characters count as 2. Premium accounts can post longer.' },
  { id: 'threads', name: 'Threads', limit: 500, count: 'grapheme', note: 'Each emoji counts as 1.' },
  { id: 'bluesky', name: 'Bluesky', limit: 300, count: 'grapheme', note: 'Counted in visible characters (graphemes).' },
  { id: 'linkedin', name: 'LinkedIn', limit: 3000, fold: 210, foldMobile: 140, count: 'char', note: 'Text after about 210 characters (140 on phones) hides behind "see more".' },
  { id: 'instagram', name: 'Instagram', limit: 2200, fold: 125, foldMobile: 125, count: 'char', note: 'Captions cut at about 125 characters with "more". Up to 30 hashtags.' },
  { id: 'tiktok', name: 'TikTok', limit: 4000, fold: 100, foldMobile: 80, count: 'char', note: 'Captions fold after a line or two on the For You feed.' },
  { id: 'facebook', name: 'Facebook', limit: 63206, fold: 480, foldMobile: 250, count: 'char', note: 'Long posts fold behind "See more".' },
  { id: 'youtube', name: 'YouTube title', limit: 100, fold: 70, foldMobile: 60, count: 'char', note: 'Titles cut at about 70 characters in search.' },
  { id: 'pinterest', name: 'Pinterest', limit: 500, fold: 100, foldMobile: 60, count: 'char', note: 'Pin descriptions show the first part only.' },
  { id: 'mastodon', name: 'Mastodon', limit: 500, count: 'char', note: 'Links count as 23 on most servers.' },
];

const seg = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
export const graphemes = (s: string): string[] => (seg ? [...seg.segment(s)].map((x) => x.segment) : [...s]);

const URL_RE = /\b(?:https?:\/\/[^\s]+|(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|org|net|io|co|ai|dev|app|site|in|uk|me|ly|gg|tv|xyz)(?:\/[^\s]*)?)/gi;
const EMOJI = /\p{Extended_Pictographic}/u;
const xWeight = (cp: number) => (cp <= 4351 || (cp >= 8192 && cp <= 8205) || (cp >= 8208 && cp <= 8223) || (cp >= 8242 && cp <= 8247) ? 1 : 2);

/** Counts text the way each platform does. Returns the count and, for each grapheme, its running total. */
export function countFor(spec: TextSpec, text: string): { count: number; cut: number } {
  // cut is the string index where the limit is passed (or text.length when it fits).
  let count = 0;
  let cut = text.length;
  const urls: [number, number][] = [];
  if (spec.count === 'x' || spec.id === 'mastodon') {
    for (const m of text.matchAll(URL_RE)) urls.push([m.index!, m.index! + m[0].length]);
  }
  let i = 0;
  for (const g of graphemes(text)) {
    const u = urls.find(([a]) => a === i);
    if (u) {
      count += 23;
      // skip the rest of the URL's graphemes
      const startI = i;
      i += g.length;
      if (count > spec.limit && cut === text.length) cut = startI;
      continue;
    }
    const inUrl = urls.some(([a, b]) => i > a && i < b);
    if (!inUrl) {
      let w = 1;
      if (spec.count === 'x') w = EMOJI.test(g) ? 2 : [...g].reduce((n, c) => n + xWeight(c.codePointAt(0)!), 0);
      else if (spec.count === 'char') w = g.length; // UTF 16 units, like most counters
      count += w;
      if (count > spec.limit && cut === text.length) cut = i;
    }
    i += g.length;
  }
  return { count, cut };
}

/** Splits long text into numbered posts that each fit the limit, breaking at sentence or word ends. */
export function splitThread(text: string, spec: TextSpec): string[] {
  const words = text.trim().split(/(\s+)/);
  const posts: string[] = [];
  let cur = '';
  const room = spec.limit - 8; // leave space for " 12/12"
  for (const w of words) {
    const next = cur + w;
    if (countFor(spec, next.trim()).count > room && cur.trim()) {
      posts.push(cur.trim());
      cur = w.trimStart();
    } else cur = next;
  }
  if (cur.trim()) posts.push(cur.trim());
  return posts.length > 1 ? posts.map((p, k) => `${p} ${k + 1}/${posts.length}`) : posts;
}

/* ---------- Image specs (2026) ---------- */

export type ImgSpec = { platform: string; use: string; w: number; h: number; safe?: 'reel' | 'tiktok' | 'story' | 'linkedin-cover' | 'yt-banner' | 'x-header' | 'circle' };
export const IMG_SPECS: ImgSpec[] = [
  { platform: 'Instagram', use: 'Feed square', w: 1080, h: 1080 },
  { platform: 'Instagram', use: 'Feed portrait 4:5', w: 1080, h: 1350 },
  { platform: 'Instagram', use: 'Feed tall 3:4 (grid)', w: 1080, h: 1440 },
  { platform: 'Instagram', use: 'Feed landscape', w: 1080, h: 566 },
  { platform: 'Instagram', use: 'Story', w: 1080, h: 1920, safe: 'story' },
  { platform: 'Instagram', use: 'Reel', w: 1080, h: 1920, safe: 'reel' },
  { platform: 'Instagram', use: 'Profile photo', w: 320, h: 320, safe: 'circle' },
  { platform: 'X', use: 'Post landscape', w: 1600, h: 900 },
  { platform: 'X', use: 'Post portrait', w: 1080, h: 1350 },
  { platform: 'X', use: 'Header', w: 1500, h: 500, safe: 'x-header' },
  { platform: 'X', use: 'Profile photo', w: 400, h: 400, safe: 'circle' },
  { platform: 'X', use: 'Link card', w: 1200, h: 628 },
  { platform: 'LinkedIn', use: 'Post square', w: 1080, h: 1080 },
  { platform: 'LinkedIn', use: 'Post portrait', w: 1080, h: 1350 },
  { platform: 'LinkedIn', use: 'Personal banner', w: 1584, h: 396, safe: 'linkedin-cover' },
  { platform: 'LinkedIn', use: 'Company banner', w: 1128, h: 191 },
  { platform: 'LinkedIn', use: 'Link image', w: 1200, h: 627 },
  { platform: 'LinkedIn', use: 'Profile photo', w: 400, h: 400, safe: 'circle' },
  { platform: 'YouTube', use: 'Thumbnail', w: 1280, h: 720 },
  { platform: 'YouTube', use: 'Channel banner', w: 2560, h: 1440, safe: 'yt-banner' },
  { platform: 'YouTube', use: 'Profile photo', w: 800, h: 800, safe: 'circle' },
  { platform: 'YouTube', use: 'Shorts', w: 1080, h: 1920, safe: 'reel' },
  { platform: 'TikTok', use: 'Video or photo', w: 1080, h: 1920, safe: 'tiktok' },
  { platform: 'TikTok', use: 'Profile photo', w: 200, h: 200, safe: 'circle' },
  { platform: 'Facebook', use: 'Post square', w: 1080, h: 1080 },
  { platform: 'Facebook', use: 'Post portrait', w: 1080, h: 1350 },
  { platform: 'Facebook', use: 'Story', w: 1080, h: 1920, safe: 'story' },
  { platform: 'Facebook', use: 'Page cover', w: 851, h: 315 },
  { platform: 'Facebook', use: 'Link image', w: 1200, h: 630 },
  { platform: 'Threads', use: 'Post portrait', w: 1080, h: 1350 },
  { platform: 'Threads', use: 'Link image', w: 1200, h: 600 },
  { platform: 'Threads', use: 'Profile photo', w: 320, h: 320, safe: 'circle' },
  { platform: 'Bluesky', use: 'Post landscape', w: 1600, h: 900 },
  { platform: 'Bluesky', use: 'Banner', w: 1500, h: 500, safe: 'x-header' },
  { platform: 'Bluesky', use: 'Profile photo', w: 400, h: 400, safe: 'circle' },
  { platform: 'Pinterest', use: 'Standard pin', w: 1000, h: 1500 },
  { platform: 'Pinterest', use: 'Board cover', w: 800, h: 450 },
];
export const PLATFORMS = [...new Set(IMG_SPECS.map((s) => s.platform))];

/** Areas that apps cover with buttons or crop away, as fractions of the frame: [x, y, w, h, label]. */
export const SAFE_ZONES: Record<string, [number, number, number, number, string][]> = {
  reel: [[0, 0, 1, 0.12, 'Top bar'], [0, 0.68, 1, 0.32, 'Caption and buttons'], [0.86, 0.35, 0.14, 0.4, 'Like, comment, share']],
  tiktok: [[0, 0, 1, 0.1, 'Top tabs'], [0, 0.72, 0.84, 0.28, 'Caption and sound'], [0.86, 0.3, 0.14, 0.55, 'Buttons']],
  story: [[0, 0, 1, 0.13, 'Profile and progress bar'], [0, 0.87, 1, 0.13, 'Reply bar']],
  'linkedin-cover': [[0.03, 0.45, 0.22, 0.55, 'Profile photo on desktop']],
  'yt-banner': [[0, 0, 1, 0.353, 'Cropped on phones'], [0, 0.647, 1, 0.353, 'Cropped on phones'], [0, 0.353, 0.198, 0.294, 'Cropped on desktop'], [0.802, 0.353, 0.198, 0.294, 'Cropped on desktop']],
  'x-header': [[0, 0, 1, 0.125, 'Cropped on some screens'], [0, 0.875, 1, 0.125, 'Cropped on some screens'], [0.02, 0.6, 0.2, 0.4, 'Profile photo']],
  circle: [],
};

/* ---------- Unicode styles ---------- */

const cp = (n: number) => String.fromCodePoint(n);
function blocks(upper: number, lower: number, digit?: number, ex: Record<string, string> = {}) {
  return (s: string) => [...s].map((ch) => {
    if (ex[ch]) return ex[ch];
    const c = ch.codePointAt(0)!;
    if (c >= 65 && c <= 90) return cp(upper + c - 65);
    if (c >= 97 && c <= 122) return cp(lower + c - 97);
    if (digit !== undefined && c >= 48 && c <= 57) return cp(digit + c - 48);
    return ch;
  }).join('');
}
const table = (from: string, to: string) => {
  const t = [...to];
  const map = new Map([...from].map((c, i) => [c, t[i]]));
  return (s: string) => [...s].map((c) => map.get(c) ?? c).join('');
};
const combine = (mark: string) => (s: string) => [...s].map((c) => (/\s/.test(c) ? c : c + mark)).join('');
const wrap = (a: string, b: string) => (s: string) => (s.trim() ? `${a}${s}${b}` : s);
const between = (sep: string) => (s: string) => [...s].join(sep);
const upperOnly = (base: number) => (s: string) => [...s.toUpperCase()].map((ch) => { const c = ch.codePointAt(0)!; return c >= 65 && c <= 90 ? cp(base + c - 65) : ch; }).join('');
const flip = table("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!'\"_;", "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀ᗺƆᗡƎℲ⅁HIſʞ˥WNOԀΌᴚS⊥∩ΛMX⅄Z0ƖᄅƐㄣϛ9ㄥ86˙'¿¡,„‾؛");

export type UStyle = { id: string; name: string; group: 'Clean' | 'Script' | 'Gothic' | 'Bubble' | 'Decorative'; fn: (s: string) => string };
export const STYLES: UStyle[] = [
  { id: 'bold', name: 'Bold', group: 'Clean', fn: blocks(0x1d400, 0x1d41a, 0x1d7ce) },
  { id: 'italic', name: 'Italic', group: 'Clean', fn: blocks(0x1d434, 0x1d44e, undefined, { h: 'ℎ' }) },
  { id: 'bolditalic', name: 'Bold italic', group: 'Clean', fn: blocks(0x1d468, 0x1d482) },
  { id: 'sans', name: 'Sans', group: 'Clean', fn: blocks(0x1d5a0, 0x1d5ba, 0x1d7e2) },
  { id: 'sansbold', name: 'Sans bold', group: 'Clean', fn: blocks(0x1d5d4, 0x1d5ee, 0x1d7ec) },
  { id: 'sansitalic', name: 'Sans italic', group: 'Clean', fn: blocks(0x1d608, 0x1d622) },
  { id: 'sansbolditalic', name: 'Sans bold italic', group: 'Clean', fn: blocks(0x1d63c, 0x1d656) },
  { id: 'mono', name: 'Monospace', group: 'Clean', fn: blocks(0x1d670, 0x1d68a, 0x1d7f6) },
  { id: 'smallcaps', name: 'Small caps', group: 'Clean', fn: table('abcdefghijklmnopqrstuvwxyz', 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ') },
  { id: 'wide', name: 'Wide', group: 'Clean', fn: (s) => [...s].map((ch) => { const c = ch.codePointAt(0)!; if (c === 32) return '　'; if (c >= 33 && c <= 126) return cp(0xff01 + c - 33); return ch; }).join('') },
  { id: 'super', name: 'Superscript', group: 'Clean', fn: table('abcdefghijklmnoprstuvwxyzABDEGHIJKLMNOPRTUVW0123456789+-=()', 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻᴬᴮᴰᴱᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᴿᵀᵁⱽᵂ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾') },
  { id: 'script', name: 'Script', group: 'Script', fn: blocks(0x1d49c, 0x1d4b6, undefined, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' }) },
  { id: 'boldscript', name: 'Bold script', group: 'Script', fn: blocks(0x1d4d0, 0x1d4ea) },
  { id: 'wings', name: 'Wings', group: 'Script', fn: wrap('꧁ ', ' ꧂') },
  { id: 'gothic', name: 'Gothic', group: 'Gothic', fn: blocks(0x1d504, 0x1d51e, undefined, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' }) },
  { id: 'boldgothic', name: 'Bold gothic', group: 'Gothic', fn: blocks(0x1d56c, 0x1d586) },
  { id: 'double', name: 'Double struck', group: 'Gothic', fn: blocks(0x1d538, 0x1d552, 0x1d7d8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }) },
  { id: 'circled', name: 'Circled', group: 'Bubble', fn: (s) => [...s].map((ch) => { const c = ch.codePointAt(0)!; if (c >= 65 && c <= 90) return cp(0x24b6 + c - 65); if (c >= 97 && c <= 122) return cp(0x24d0 + c - 97); if (c >= 49 && c <= 57) return cp(0x2460 + c - 49); if (c === 48) return '⓪'; return ch; }).join('') },
  { id: 'negcircled', name: 'Dark bubbles', group: 'Bubble', fn: upperOnly(0x1f150) },
  { id: 'squared', name: 'Squared', group: 'Bubble', fn: upperOnly(0x1f130) },
  { id: 'negsquared', name: 'Dark squares', group: 'Bubble', fn: upperOnly(0x1f170) },
  { id: 'paren', name: 'In brackets', group: 'Bubble', fn: (s) => [...s.toLowerCase()].map((ch) => { const c = ch.codePointAt(0)!; return c >= 97 && c <= 122 ? cp(0x249c + c - 97) : ch; }).join('') },
  { id: 'underline', name: 'Underline', group: 'Decorative', fn: combine('̲') },
  { id: 'dunderline', name: 'Double underline', group: 'Decorative', fn: combine('̳') },
  { id: 'strike', name: 'Strikethrough', group: 'Decorative', fn: combine('̶') },
  { id: 'slash', name: 'Slashed', group: 'Decorative', fn: combine('̸') },
  { id: 'overline', name: 'Overline', group: 'Decorative', fn: combine('̅') },
  { id: 'wave', name: 'Wavy strike', group: 'Decorative', fn: combine('̴') },
  { id: 'dots', name: 'Dotted', group: 'Decorative', fn: combine('̤') },
  { id: 'umlaut', name: 'Rock dots', group: 'Decorative', fn: combine('̈') },
  { id: 'flip', name: 'Upside down', group: 'Decorative', fn: (s) => [...flip(s)].reverse().join('') },
  { id: 'spaced', name: 'Spaced out', group: 'Decorative', fn: between(' ') },
  { id: 'hearts', name: 'Hearts between', group: 'Decorative', fn: between('♥') },
  { id: 'stars', name: 'Stars', group: 'Decorative', fn: wrap('★ ', ' ★') },
  { id: 'sparkles', name: 'Sparkles', group: 'Decorative', fn: wrap('✨ ', ' ✨') },
  { id: 'lenticular', name: 'Thick brackets', group: 'Decorative', fn: wrap('【', '】') },
  { id: 'corner', name: 'Corner brackets', group: 'Decorative', fn: wrap('『', '』') },
  { id: 'arrows', name: 'Arrows', group: 'Decorative', fn: wrap('→ ', ' ←') },
  { id: 'flowers', name: 'Flowers', group: 'Decorative', fn: wrap('✿ ', ' ✿') },
  { id: 'music', name: 'Music', group: 'Decorative', fn: wrap('♫ ', ' ♫') },
  { id: 'cross', name: 'Crossed', group: 'Decorative', fn: combine('̽') },
];

/** Turns styled letters back into plain ones and removes added marks. */
let reverse: Map<string, string> | null = null;
export function stripStyles(s: string): string {
  if (!reverse) {
    reverse = new Map();
    const plain = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (const st of STYLES) {
      if (['flip', 'spaced', 'hearts'].includes(st.id)) continue;
      for (const ch of plain) {
        const out = st.fn(ch);
        if ([...out].length === 1 && out !== ch && !reverse.has(out)) reverse.set(out, ch);
      }
    }
    reverse.set('　', ' ');
  }
  return [...s].map((c) => reverse!.get(c) ?? c).join('').replace(/[̤̲̅̈-̸̽]/g, '');
}
