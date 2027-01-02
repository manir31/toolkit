// Picks the tools shown under each tool page, so related pages link to each other.
// Hand picked lists come first. The rest is filled with tools whose names and descriptions share the rarest words.
import { readyTools, type Tool } from './tools';

/** Hand picked neighbours for the main tools. */
const picks: Record<string, string[]> = {
  'word-counter': ['character-counter', 'readability-score-checker', 'keyword-density-checker', 'reading-time-calculator', 'syllable-counter', 'paragraph-counter'],
  'character-counter': ['word-counter', 'social-media-character-limits', 'social-post-counter', 'sentence-counter', 'case-converter', 'remove-extra-spaces'],
  'case-converter': ['title-case-converter', 'sentence-case-converter', 'word-counter', 'character-counter', 'remove-extra-spaces', 'slug-generator'],
  'qr-code-generator': ['wifi-qr-code-generator', 'vcard-qr-code-generator', 'url-qr-code-generator', 'barcode-generator', 'qr-menu-maker', 'image-resizer'],
  'json-formatter': ['json-validator', 'json-to-csv', 'json-to-yaml', 'json-to-typescript', 'json-diff', 'json-minifier'],
  'password-generator': ['password-strength-checker', 'passphrase-generator', 'pin-code-generator', 'hash-generator', 'random-string-generator', 'text-encryption'],
  'percentage-calculator': ['percentage-increase-calculator', 'percentage-decrease-calculator', 'discount-calculator', 'tip-calculator', 'grade-calculator', 'fraction-calculator'],
  'bmi-calculator': ['calorie-calculator', 'ideal-weight-calculator', 'body-fat-calculator', 'bmr-calculator', 'tdee-calculator', 'waist-to-hip-ratio-calculator'],
  'jpg-to-pdf': ['pdf-to-jpg', 'merge-pdf', 'compress-pdf', 'png-to-pdf', 'tiff-to-pdf', 'heic-to-pdf'],
  'print-image-on-multiple-pages': ['image-splitter', 'image-resizer', 'jpg-to-pdf', 'image-compressor', 'image-converter', 'merge-pdf'],
  'photo-storage-calculator': ['image-compressor', 'image-resizer', 'image-converter', 'exif-tool', 'zip-tool', 'social-image-sizes'],
  'print-multiple-photos-on-one-page': ['print-image-on-multiple-pages', 'collage-maker', 'contact-sheet', 'jpg-to-pdf', 'passport-photo-maker', 'image-resizer'],
  'inches-to-pixels-calculator': ['image-size-checker', 'image-resizer', 'px-to-rem-converter', 'print-image-on-multiple-pages', 'print-multiple-photos-on-one-page', 'social-image-sizes'],
  'image-size-checker': ['inches-to-pixels-calculator', 'image-resizer', 'exif-tool', 'print-image-on-multiple-pages', 'image-compressor', 'social-image-sizes'],
  'merge-images': ['collage-maker', 'print-multiple-photos-on-one-page', 'contact-sheet', 'jpg-to-pdf', 'image-resizer', 'image-splitter'],
  'csv-to-pdf': ['csv-to-html-table', 'csv-to-json', 'text-to-pdf', 'csv-cleaner', 'merge-pdf', 'compress-pdf'],
  'svg-to-pdf': ['svg-to-png', 'jpg-to-pdf', 'svg-optimizer', 'tiff-to-pdf', 'merge-pdf', 'compress-pdf'],
  'resize-image-512x512': ['resize-image-256x256', 'resize-image-1000x1000', 'make-square-image', 'image-to-ico', 'image-compressor', 'image-resizer'],
  'resize-image-256x256': ['resize-image-512x512', 'resize-image-300x300', 'make-square-image', 'image-to-ico', 'circle-crop', 'image-resizer'],
  'resize-image-300x300': ['resize-image-256x256', 'resize-image-512x512', 'make-square-image', 'profile-picture-maker', 'image-compressor', 'image-resizer'],
  'youtube-banner-resizer': ['youtube-thumbnail-resizer', 'resize-image-1920x1080', 'social-image-sizes', 'image-compressor', 'image-resizer', 'resize-image-1024x576'],
  'tiff-to-pdf': ['jpg-to-pdf', 'pdf-to-jpg', 'merge-pdf', 'compress-pdf', 'image-converter', 'pdf-page-organizer'],
  'heic-to-pdf': ['jpg-to-pdf', 'image-converter', 'compress-pdf', 'merge-pdf', 'pdf-page-organizer', 'png-to-pdf'],
  'delete-pdf-pages': ['pdf-page-organizer', 'split-pdf', 'merge-pdf', 'rotate-pdf', 'compress-pdf', 'pdf-delete-blank'],
  'text-to-pdf': ['pdf-to-text', 'add-text-to-pdf', 'jpg-to-pdf', 'docx-to-pdf', 'merge-pdf', 'word-counter'],
  'pdf-to-text': ['text-to-pdf', 'pdf-to-excel', 'pdf-word-counter', 'word-counter', 'pdf-to-jpg', 'split-pdf'],
  'split-pdf': ['delete-pdf-pages', 'pdf-page-organizer', 'merge-pdf', 'compress-pdf', 'rotate-pdf', 'reverse-pdf-pages'],
  'image-cropper': ['image-resizer', 'circle-crop', 'image-compressor', 'image-rotate-flip', 'photo-editor', 'remove-background'],
  'favicon-generator': ['text-to-favicon-generator', 'image-to-ico', 'app-icon-generator', 'svg-to-png', 'meta-tag-generator', 'image-resizer'],
  'unit-converter': ['length-converter', 'weight-converter', 'temperature-converter', 'volume-converter', 'area-converter', 'speed-converter'],
  'loan-calculator': ['mortgage-calculator', 'car-loan-calculator', 'credit-utilization-calculator', 'amortization-schedule', 'compound-interest-calculator', 'debt-to-income-calculator'],
  'compound-interest-calculator': ['simple-interest-calculator', 'savings-goal-calculator', 'retirement-calculator', 'inflation-calculator', 'rule-of-72-calculator', 'loan-calculator'],
  'invoice-generator': ['vat-gst-calculator', 'sales-tax-calculator', 'timesheet-calculator', 'number-to-words', 'expense-tracker', 'business-card-maker'],
  base64: ['image-to-base64', 'url-encoder-decoder', 'base32-encoder', 'jwt-decoder', 'text-to-binary', 'json-formatter'],
  'regex-tester': ['regex-library', 'regex-match-extractor', 'regex-escape', 'find-and-replace', 'extract-emails', 'json-formatter'],
  'csv-to-json': ['json-to-csv', 'csv-validator', 'csv-cleaner', 'csv-to-sql-insert', 'json-formatter', 'csv-sort-filter'],
  'remove-background': ['change-image-background', 'remove-color-background', 'image-cropper', 'sticker-maker', 'profile-picture-maker', 'image-compressor'],
  'video-compressor': ['video-trimmer', 'mute-video', 'video-to-gif', 'video-to-mp3', 'video-speed-changer', 'gif-compressor'],
  'image-compressor': ['image-resizer', 'image-converter', 'image-cropper', 'compress-pdf', 'gif-compressor', 'photo-editor'],
  'image-resizer': ['image-compressor', 'image-cropper', 'social-image-sizes', 'make-square-image', 'image-converter', 'photo-editor'],
  'merge-pdf': ['split-pdf', 'compress-pdf', 'jpg-to-pdf', 'pdf-page-organizer', 'sign-pdf', 'pdf-page-numbers'],
  'credit-utilization-calculator': ['credit-card-payoff-calculator', 'debt-to-income-calculator', 'budget-planner', 'percentage-calculator', 'loan-calculator', 'net-worth-calculator'],
};

const leads = new Set(Object.keys(picks));

/** Tools that belong together but share few words. Each one links to the next ones in its row. */
const families: string[][] = [
  ['spin-the-wheel', 'random-name-picker', 'coin-flip', 'dice-roller', 'random-number-generator', 'random-team-generator', 'list-randomizer', 'secret-santa-picker', 'magic-8-ball'],
  ['truth-or-dare', 'would-you-rather', 'hangman', 'tic-tac-toe', 'memory-card-game', 'number-guessing-game', 'sudoku-solver', 'wordle-helper', 'anagram-solver', 'love-calculator'],
  ['typing-speed-test', 'reaction-time-test', 'cps-click-test', 'keyboard-tester', 'memory-card-game', 'number-guessing-game', 'stopwatch-timer'],
  ['tournament-bracket', 'scoreboard', 'random-team-generator', 'spin-the-wheel', 'stopwatch-timer', 'countdown-timer', 'dice-roller'],
  ['zodiac-sign-finder', 'chinese-zodiac-finder', 'age-calculator', 'birthday-countdown', 'day-of-the-week-finder', 'love-calculator', 'magic-8-ball'],
  ['morse-code', 'nato-alphabet-converter', 'braille-converter', 'pig-latin-translator', 'leetspeak-converter', 'text-to-binary', 'caesar-cipher', 'text-reverse'],
  ['strikethrough-text-generator', 'underline-text-generator', 'cursive-text-generator', 'bubble-text-generator', 'small-caps-text-generator', 'wide-text-generator', 'zalgo-text-generator', 'upside-down-text', 'fancy-text'],
  ['hex-to-hsl-converter', 'hex-to-rgb-converter', 'rgb-to-hex-converter', 'hsl-to-rgb-converter', 'cmyk-rgb-converter', 'color-converter', 'color-name-finder', 'contrast-checker'],
  ['zip-tool', 'zip-browser', 'batch-rename', 'file-compare', 'duplicate-files', 'folder-inspector', 'file-type-detector', 'file-inspector', 'hex-viewer'],
  ['pomodoro-timer', 'to-do-list', 'habit-tracker', 'kanban-board', 'notes-pad', 'countdown-timer', 'stopwatch-timer', 'world-clock'],
];
for (const row of families) {
  row.forEach((slug, i) => {
    picks[slug] ??= [...row.slice(i + 1), ...row.slice(0, i)].slice(0, 6);
  });
}

// Links added for pages that already rank near page one. They sit below `leads`, so they do not change how other pages are ranked.
picks['readability-score-checker'] = ['syllable-counter', 'word-counter', 'sentence-counter', 'paragraph-counter', 'keyword-density-checker', 'reading-time-calculator'];
picks['debt-to-income-calculator'] = ['credit-utilization-calculator', 'credit-card-payoff-calculator', 'loan-calculator', 'budget-planner', 'net-worth-calculator', 'compound-interest-calculator'];
picks['text-to-hex'] = ['hex-to-text-converter']; // Hex decoder and Hex encoder use this list too.
picks['age-calculator'] = picks['age-calculator'].map((s) => (s === 'love-calculator' ? 'baby-age-calculator' : s));

const bySlug = new Map(readyTools.map((t) => [t.slug, t]));
for (const [slug, list] of Object.entries(picks)) {
  for (const s of [slug, ...list]) if (!bySlug.has(s)) throw new Error(`Related tools list points to a missing tool: ${s}`);
}

// Words that say nothing about what a tool does.
const SKIP = new Set('a an the and or of to in on for with from your you any it its into as by at one more tool free online make get see find work out use that is are be this than them each up'.split(' '));
const wordsOf = (s: string) => new Set((s.toLowerCase().match(/[a-z0-9]+/g) ?? []).map((w) => w.replace(/s$/, '')).filter((w) => w.length > 1 && !SKIP.has(w)));

const main = readyTools.filter((t) => !t.variantOf);
const nameWords = new Map(readyTools.map((t) => [t.slug, wordsOf(t.name)]));
const textWords = new Map(readyTools.map((t) => [t.slug, wordsOf(`${t.name} ${t.description}`)]));
const seen = new Map<string, number>();
for (const t of main) for (const w of textWords.get(t.slug)!) seen.set(w, (seen.get(w) ?? 0) + 1);
const rarity = (w: string) => Math.log(main.length / (seen.get(w) ?? main.length));

function score(a: Tool, b: Tool): number {
  const an = nameWords.get(a.slug)!, bn = nameWords.get(b.slug)!, at = textWords.get(a.slug)!, bt = textWords.get(b.slug)!;
  let n = a.category === b.category ? 2 : 0;
  // Main tools get a small lead, so they collect more links from their own category.
  if (n && leads.has(b.slug)) n += 3;
  for (const w of bt) if (at.has(w)) n += rarity(w) * (an.has(w) && bn.has(w) ? 2 : 0.7);
  return n;
}

export function relatedTo(tool: Tool, count = 6): Tool[] {
  const parent = tool.variantOf ? bySlug.get(tool.variantOf) : undefined;
  // A page that reuses another tool links to that tool first, then to the neighbours of both.
  const chosen = [...(parent ? [parent] : []), ...(picks[tool.slug] ?? picks[tool.variantOf ?? ''] ?? []).map((s) => bySlug.get(s)!)];
  const rest = main
    .map((t) => ({ t, s: score(tool, t) }))
    .sort((x, y) => y.s - x.s || x.t.slug.localeCompare(y.t.slug))
    .map((x) => x.t);
  return [...new Set([...chosen, ...rest])].filter((t) => t.slug !== tool.slug).slice(0, count);
}
