// Security helpers: a pattern based strength estimate (in the spirit of zxcvbn), crack time scenarios,
// secure random picks, the EFF word list, MD5 for checksums, and the Generate, Check, Hash handoff.
// Everything runs in the browser. Nothing is sent anywhere.

/* ---------- Secure random ---------- */

/** Unbiased random whole number from 0 to max minus 1, from the browser's secure random source. */
export function randInt(max: number): number {
  if (max <= 1) return 0;
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return buf[0] % max;
}
export const pickChar = (s: string) => s[randInt(s.length)];
export function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- EFF word list ---------- */

let eff: Promise<string[]> | null = null;
/** The EFF long word list (7,776 words), loaded from this site the first time it is needed. */
export function effWords(): Promise<string[]> {
  eff ??= fetch('/data/eff-large-wordlist.txt').then((r) => r.text()).then((t) => t.split('\n').map((w) => w.trim()).filter(Boolean));
  return eff;
}

/* ---------- Handoff between Security tools (this tab only) ---------- */

const KEY = 'pebblebox:sec-handoff';
export function sendTo(path: string, value: string) {
  try { sessionStorage.setItem(KEY, value); } catch { /* storage blocked */ }
  location.href = path;
}
export function receive(): string | null {
  try {
    const v = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return v;
  } catch {
    return null;
  }
}

/* ---------- Strength estimate ---------- */

export type Token = { i: number; j: number; kind: 'dictionary' | 'common' | 'sequence' | 'repeat' | 'keyboard' | 'date' | 'year' | 'brute'; label: string; log10: number };
export type Strength = { log10: number; score: 0 | 1 | 2 | 3 | 4; tokens: Token[]; warning: string; tips: string[] };

const COMMON = 'password 123456 123456789 12345678 12345 qwerty abc123 football monkey letmein dragon 111111 baseball iloveyou trustno1 1234567 sunshine master welcome shadow ashley jesus michael ninja mustang password1 superman batman starwars login admin princess solo qwertyuiop passw0rd hello freedom whatever charlie donald azerty secret loveme summer winter spring autumn flower hottie lovely zaq1zaq1 qazwsx 654321 000000 666666 121212 696969 123123 1q2w3e4r 1qaz2wsx google computer internet cheese pepper ginger cookie chocolate orange banana apple samsung iphone soccer hockey jordan hunter killer george harley ranger thomas robert daniel andrew joshua matthew jennifer jessica michelle amanda nicole biteme access mother father family friend money silver golden diamond london paris india chennai mumbai delhi tamil hello123 welcome1 admin123 changeme default guest test test123 pass root user love god angel baby'.split(' ');
const COMMON_RANK = new Map(COMMON.map((w, i) => [w, i + 1]));
let effSet: Map<string, number> | null = null;
/** Loads the word list used for dictionary checks. Call once before strength() for best results. */
export async function loadDictionary() {
  if (effSet) return;
  const words = await effWords();
  effSet = new Map(words.filter((w) => w.length >= 3).map((w, i) => [w, 2000 + i]));
}

const L33T: Record<string, string> = { '4': 'a', '@': 'a', '8': 'b', '(': 'c', '3': 'e', '6': 'g', '1': 'i', '!': 'i', '|': 'l', '0': 'o', '$': 's', '5': 's', '7': 't', '+': 't', '2': 'z', '9': 'g' };
const unleet = (s: string) => [...s.toLowerCase()].map((c) => L33T[c] ?? c).join('');

const ROWS = ['`1234567890-=', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./', '1234567890', 'qwertzuiop', 'azertyuiop', 'qsdfghjklm', 'wxcvbn'];
const NUMPAD = ['789', '456', '123', '741', '852', '963', '7410', '8520', '9630'];
function isKeyboardRun(s: string) {
  if (s.length < 4) return false;
  const lower = s.toLowerCase();
  const all = [...ROWS, ...NUMPAD];
  for (let k = 0; k <= lower.length - 3; k++) {
    // every 3 char window has to sit on a keyboard row, forwards or backwards
    const w = lower.slice(k, k + 3);
    if (!all.some((r) => r.includes(w) || [...r].reverse().join('').includes(w))) return false;
  }
  return true;
}
function isSequence(s: string) {
  if (s.length < 3) return false;
  const d = s.charCodeAt(1) - s.charCodeAt(0);
  if (Math.abs(d) !== 1) return false;
  for (let k = 2; k < s.length; k++) if (s.charCodeAt(k) - s.charCodeAt(k - 1) !== d) return false;
  return true;
}
function repeatUnit(s: string): string | null {
  for (let n = 1; n <= s.length / 2; n++) {
    if (s.length % n) continue;
    const u = s.slice(0, n);
    if (u.repeat(s.length / n) === s) return u;
  }
  return null;
}
function cardinality(s: string) {
  let c = 0;
  if (/[a-z]/.test(s)) c += 26;
  if (/[A-Z]/.test(s)) c += 26;
  if (/\d/.test(s)) c += 10;
  if (/[^a-zA-Z0-9]/.test(s)) c += 33;
  return Math.max(c, 10);
}
const capsFactor = (s: string) => (s === s.toLowerCase() ? 1 : s === s.toUpperCase() || (s[0] === s[0].toUpperCase() && s.slice(1) === s.slice(1).toLowerCase()) ? 2 : 8);

function matches(pw: string): Token[] {
  const out: Token[] = [];
  const n = pw.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 2; j < Math.min(n, i + 24); j++) {
      const sub = pw.slice(i, j + 1);
      const len = sub.length;
      const low = sub.toLowerCase();
      const un = unleet(sub);
      const leet = un !== low;
      const rev = [...low].reverse().join('');
      for (const [w, reversed] of [[low, false], [un, false], [rev, true]] as [string, boolean][]) {
        const common = COMMON_RANK.get(w);
        const dict = effSet?.get(w);
        if (common || (dict && len >= 4)) {
          const rank = common ?? dict!;
          const g = rank * capsFactor(sub) * (leet && w === un ? 4 : 1) * (reversed ? 2 : 1);
          out.push({ i, j, kind: common ? 'common' : 'dictionary', label: common ? 'Common password' : reversed ? 'Word written backwards' : leet && w === un ? 'Word with swapped letters' : 'Dictionary word', log10: Math.log10(g) });
        }
      }
      if (len >= 3 && isSequence(low)) out.push({ i, j, kind: 'sequence', label: 'Sequence like abc or 123', log10: Math.log10((/^[a1]/.test(low) ? 4 : 26) * len) });
      const unit = len >= 3 ? repeatUnit(sub) : null;
      if (unit) out.push({ i, j, kind: 'repeat', label: unit.length === 1 ? 'Repeated character' : 'Repeated pattern', log10: Math.log10(Math.pow(cardinality(unit), unit.length) * (len / unit.length)) });
      if (isKeyboardRun(sub)) out.push({ i, j, kind: 'keyboard', label: 'Keyboard pattern', log10: Math.log10(40 * len * 2) });
      if (len === 4 && /^(19|20)\d\d$/.test(sub)) out.push({ i, j, kind: 'year', label: 'Year', log10: Math.log10(150) });
      if (len >= 6 && len <= 10 && /^\d{1,4}[-/.]?\d{1,2}[-/.]?\d{2,4}$/.test(sub)) out.push({ i, j, kind: 'date', label: 'Date', log10: Math.log10(365 * 120) });
    }
  }
  return out;
}

/** Estimates how many guesses it takes to find the password, and which parts are weak. */
export function strength(pw: string): Strength {
  const n = pw.length;
  if (!n) return { log10: 0, score: 0, tokens: [], warning: '', tips: [] };
  const all = matches(pw);
  // Cheapest way to build the password from patterns and plain random characters.
  const best: { cost: number; tok: Token[] }[] = Array.from({ length: n + 1 }, () => ({ cost: Infinity, tok: [] }));
  best[0] = { cost: 0, tok: [] };
  const full = Math.log10(cardinality(pw));
  const charCost = (ch: string) => Math.min(full, Math.log10(/[a-z]/.test(ch) || /[A-Z]/.test(ch) ? 26 : /\d/.test(ch) ? 10 : 33));
  for (let k = 0; k < n; k++) {
    if (best[k].cost === Infinity) continue;
    // one plain character
    const brute = k === 0 || k === n - 1 ? charCost(pw[k]) : full;
    const c1 = best[k].cost + brute;
    if (c1 < best[k + 1].cost) {
      const prev = best[k].tok[best[k].tok.length - 1];
      const tok = prev && prev.kind === 'brute' && prev.j === k - 1 ? [...best[k].tok.slice(0, -1), { ...prev, j: k, log10: prev.log10 + brute }] : [...best[k].tok, { i: k, j: k, kind: 'brute' as const, label: 'Random characters', log10: brute }];
      best[k + 1] = { cost: c1, tok };
    }
    for (const m of all) {
      if (m.i !== k) continue;
      const c = best[k].cost + m.log10 + 0.3;
      if (c < best[m.j + 1].cost) best[m.j + 1] = { cost: c, tok: [...best[k].tok, m] };
    }
  }
  const { cost, tok } = best[n];
  const log10 = Math.max(0, cost);
  const score = (log10 < 3 ? 0 : log10 < 6 ? 1 : log10 < 8 ? 2 : log10 < 10 ? 3 : 4) as Strength['score'];
  const weak = tok.filter((t) => t.kind !== 'brute');
  const kinds = new Set(weak.map((t) => t.kind));
  let warning = '';
  if (kinds.has('common')) warning = 'This is one of the most used passwords.';
  else if (kinds.has('keyboard')) warning = 'Keyboard patterns like qwerty are easy to guess.';
  else if (kinds.has('sequence')) warning = 'Sequences like abc or 1234 are easy to guess.';
  else if (kinds.has('repeat')) warning = 'Repeats like aaa or abcabc add very little.';
  else if (kinds.has('year') || kinds.has('date')) warning = 'Dates and years are easy to guess, especially recent ones.';
  else if (kinds.has('dictionary')) warning = 'Real words are tried early, even with swapped letters like 0 for o.';
  const tips: string[] = [];
  if (n < 14) tips.push('Make it longer. Length helps more than symbols.');
  if (weak.length) tips.push('Avoid words, names, dates and patterns, or use four or more random words.');
  if (score < 3) tips.push('Use a password manager and let it make a random password for you.');
  return { log10, score, tokens: tok, warning, tips };
}

/** Four standard attack speeds (guesses per second). */
export const SCENARIOS: [string, number, string][] = [
  ['Online, rate limited', 100 / 3600, '100 tries an hour'],
  ['Online, no limit', 10, '10 tries a second'],
  ['Offline, slow hash', 1e4, '10 thousand a second'],
  ['Offline, fast GPU', 1e10, '10 billion a second'],
];

export function crackTime(log10Guesses: number, perSecond: number): string {
  const secs = Math.pow(10, log10Guesses) / 2 / perSecond;
  if (!Number.isFinite(secs) || secs > 3.15e7 * 1e6) return 'centuries';
  const units: [number, string][] = [[3.15e9, 'century'], [3.15e7, 'year'], [2.63e6, 'month'], [86400, 'day'], [3600, 'hour'], [60, 'minute'], [1, 'second']];
  if (secs < 1) return 'instantly';
  for (const [s, name] of units) {
    if (secs >= s) {
      const v = Math.round(secs / s);
      return `${v.toLocaleString()} ${name === 'century' ? (v === 1 ? 'century' : 'centuries') : name + (v === 1 ? '' : 's')}`;
    }
  }
  return 'instantly';
}

export const SCORE_LABEL = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'];

/* ---------- MD5 (for checksums only, never for passwords) ---------- */

export function md5(): { update(b: Uint8Array): void; hex(): string } {
  const K = new Int32Array(64);
  for (let i = 0; i < 64; i++) K[i] = (Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
  const S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
  const buf = new Uint8Array(64);
  let used = 0;
  let total = 0;
  const M = new Int32Array(16);
  function block(b: Uint8Array) {
    for (let i = 0; i < 16; i++) M[i] = b[i * 4] | (b[i * 4 + 1] << 8) | (b[i * 4 + 2] << 16) | (b[i * 4 + 3] << 24);
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F: number, g: number;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = (F + A + K[i] + M[g]) | 0;
      A = D; D = C; C = B;
      B = (B + ((F << S[i]) | (F >>> (32 - S[i])))) | 0;
    }
    a0 = (a0 + A) | 0; b0 = (b0 + B) | 0; c0 = (c0 + C) | 0; d0 = (d0 + D) | 0;
  }
  return {
    update(data: Uint8Array) {
      total += data.length;
      let k = 0;
      if (used) {
        const take = Math.min(64 - used, data.length);
        buf.set(data.subarray(0, take), used);
        used += take;
        k = take;
        if (used === 64) { block(buf); used = 0; }
      }
      for (; k + 64 <= data.length; k += 64) block(data.subarray(k, k + 64));
      if (k < data.length) { buf.set(data.subarray(k), 0); used = data.length - k; }
    },
    hex() {
      const bits = total * 8;
      const pad = new Uint8Array(((used < 56 ? 56 : 120) - used) + 8);
      pad[0] = 0x80;
      const dv = new DataView(pad.buffer);
      dv.setUint32(pad.length - 8, bits >>> 0, true);
      dv.setUint32(pad.length - 4, Math.floor(bits / 4294967296), true);
      const t = total;
      this.update(pad);
      total = t;
      const out = new Uint8Array(16);
      const v = new DataView(out.buffer);
      [a0, b0, c0, d0].forEach((x, i) => v.setInt32(i * 4, x, true));
      return [...out].map((b) => b.toString(16).padStart(2, '0')).join('');
    },
  };
}

export const toHexStr = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

/** Colours each character by kind for a monospace password view. */
export function colorize(el: HTMLElement, text: string) {
  el.replaceChildren(
    ...[...text].map((ch) => {
      const s = document.createElement('span');
      s.textContent = ch;
      s.className = /[a-zA-Z]/.test(ch) ? 'ch-l' : /\d/.test(ch) ? 'ch-n' : ch === ' ' ? 'ch-sp' : 'ch-s';
      return s;
    }),
  );
}
