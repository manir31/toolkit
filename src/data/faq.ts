// Questions and answers shown at the bottom of every tool page, and sent to search engines as FAQ data.
// Every tool gets a base set made from its own name, description and steps. A few popular tools add questions of their own below.
import type { Tool } from './tools';
import { seo } from './seo';

export type Faq = { q: string; a: string };

const sentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

/** Extra questions written by hand for tools people ask the most about. */
const extra: Record<string, Faq[]> = {
  'image-compressor': [
    { q: 'Which format gives the smallest picture?', a: 'WebP usually gives the smallest file at a similar look. JPG works everywhere, so pick JPG if the place you upload to does not accept WebP.' },
    { q: 'How do I get a picture under a size limit such as 100 KB?', a: 'Lower the largest width first, then lower the quality, and watch the size shown for each picture. Width has the biggest effect on file size.' },
  ],
  'image-converter': [
    { q: 'Can I open iPhone HEIC photos?', a: 'Yes. Drop HEIC photos in and save them as JPG or PNG so they open on any device.' },
  ],
  'image-resizer': [
    { q: 'Will resizing make my picture blurry?', a: 'Making a picture smaller keeps it sharp. Making it much larger can look soft, because no new detail is added.' },
  ],
  'merge-pdf': [
    { q: 'Can I choose the order of the files?', a: 'Yes. Move the files up or down in the list, or remove one, before you press merge.' },
    { q: 'Do the pages lose quality when I merge?', a: 'No. The pages are copied as they are, so text stays selectable and pictures keep their quality.' },
  ],
  'split-pdf': [
    { q: 'Can I split a PDF into files under a size limit?', a: 'Yes. Open the Size tab, type the largest size for each file, and the pages are packed into files that stay under it.' },
    { q: 'Can I split a PDF at its bookmarks?', a: 'Yes. In the Range tab choose Bookmarks, and every top level bookmark starts a new file. If the PDF has no bookmarks, use Custom or Fixed instead.' },
    { q: 'Can I join my ranges back into one PDF?', a: 'Yes. In the Range tab tick "Merge all ranges in one PDF file", or in the Pages tab keep the merge box ticked.' },
  ],
  'compress-pdf': [
    { q: 'What is the difference between Strong and Light?', a: 'Strong turns each page into a picture, which makes the file much smaller and suits scans, but the text can no longer be selected. Light keeps the text and tidies the file, which saves less.' },
  ],
  'jpg-to-pdf': [
    { q: 'Can I mix different picture types in one PDF?', a: 'Yes. Most common picture types work, including PNG and iPhone HEIC photos, and each picture becomes one page.' },
    { q: 'Which page size should I choose?', a: 'US Letter suits most printing. Same as the picture makes every page the exact shape of its picture.' },
  ],
  'pdf-to-images': [
    { q: 'Which picture format should I save pages as?', a: 'JPG gives small files, PNG keeps text and lines crisp, and WebP is the smallest. Pick High or Very high quality if you plan to print or zoom in.' },
    { q: 'Can I convert only some pages?', a: 'Yes. Type the pages you want in the Pages box, for example 1 to 3, 7, and leave it empty for every page.' },
  ],
  'unlock-pdf': [
    { q: 'Can it open a PDF if I forgot the password?', a: 'No. You need to know the password. Nothing is guessed or cracked. The unlocked copy is made of page pictures, so its text can no longer be selected.' },
  ],
  'qr-code-generator': [
    { q: 'Does the QR code expire?', a: 'No. The code holds your link or text directly, so it keeps working for as long as the link does. There is no account and no short link that could be switched off.' },
    { q: 'What does error correction do?', a: 'Higher levels let a scanner read the code even if part of it is scuffed or covered, but they make the code denser. Medium suits screens, and High suits print that may get damaged.' },
  ],
  'wifi-qr-code-generator': [
    { q: 'Which security type should I choose?', a: 'WPA or WPA2 is right for almost every home router. Choose No password only for an open network.' },
    { q: 'Is it safe to put my WiFi password in a QR code?', a: 'The code is made on your device and the password is not sent anywhere. Anyone who can scan the code can join your network, so treat it like the written password.' },
  ],
  'word-counter': [
    { q: 'What does the counter show?', a: 'It shows words, characters, sentences and an estimated reading time, and it updates as you type or paste.' },
  ],
  'password-generator': [
    { q: 'Are the passwords really random?', a: 'Yes. They are made with your browser’s secure random generator, on your device, and are never sent or stored anywhere.' },
    { q: 'How long should my password be?', a: 'You can pick a length from 6 to 100 characters. Longer is stronger, and 16 or more is a good start.' },
  ],
  'uuid-generator': [
    { q: 'How are the IDs made?', a: 'They are random UUIDs made with your browser’s secure random generator, so you can use them as unique IDs.' },
  ],
  'hash-generator': [
    { q: 'Which hash types are supported?', a: 'MD5, SHA-1, SHA-256, SHA-384 and SHA-512.' },
    { q: 'Can I turn a hash back into the original text?', a: 'No. A hash is one way by design. MD5 and SHA-1 are fine for checking files but should not be used to protect passwords.' },
  ],
  'base64': [
    { q: 'Does it work with accented letters and emoji?', a: 'Yes. Text is handled as UTF-8, so accented letters, other alphabets and emoji convert correctly.' },
  ],
  'json-formatter': [
    { q: 'Why does it say my JSON is not valid?', a: 'JSON needs double quotes around names and text, no trailing commas, and matching brackets. The error message points to the place where it stopped understanding your text.' },
  ],
  'jwt-decoder': [
    { q: 'Is it safe to paste a token?', a: 'Decoding happens in your browser and the token is not sent anywhere. Still, treat a live token like a password and avoid sharing it.' },
  ],
  'regex-tester': [
    { q: 'Which regular expression flavour does it use?', a: 'It uses JavaScript regular expressions, the same ones your browser and Node.js run.' },
  ],
  'text-to-speech': [
    { q: 'Why do the voices sound different on my other device?', a: 'The voices come from your browser and your device, so the list and the quality change between computers and phones.' },
  ],
  'voice-recorder': [
    { q: 'Why does my browser ask for the microphone?', a: 'A browser must ask your permission before any page can record. The recording stays on your device, and you can say no at any time.' },
  ],
  'video-compressor': [
    { q: 'How long does compressing take?', a: 'It depends on the length of the video and the speed of your device, because the work happens in your browser. Keep the tab open until it finishes. You can cancel at any time.' },
  ],
  'bmi-calculator': [
    { q: 'Is BMI a medical diagnosis?', a: 'No. BMI is a rough screening number and it does not look at muscle, age or build. Talk to a doctor about your health.' },
  ],
  'loan-calculator': [
    { q: 'Is the result what my bank will charge?', a: 'It is an estimate from the numbers you type. Real offers can include fees, insurance and different ways of counting interest.' },
  ],
  'mortgage-calculator': [
    { q: 'Does the result include taxes and insurance?', a: 'It covers the loan itself from the numbers you type. Property tax, insurance and fees from your lender are extra, so ask your lender for the full cost.' },
  ],
  'invoice-generator': [
    { q: 'Is my invoice saved anywhere?', a: 'Nothing is sent to a server. Your business details and recent clients are kept in this browser so you can fill them in faster next time. Invoices themselves are not stored, so keep your own copy of every PDF.' },
  ],
};

/** Tools that act differently from the usual "runs fully in the browser" story. */
const overridePrivacy: Record<string, string> = {
  'http-client': 'The request is sent straight from your browser to the address you type, and nothing passes through Pebblebox. The site you call can see the request, so do not send secrets to sites you do not trust.',
  'anagram-solver': 'The word list is downloaded from Pebblebox the first time you use the tool. The letters you type stay on your device.',
  'wordle-helper': 'The word list is downloaded from Pebblebox the first time you use the tool. Your guesses stay on your device.',
};

const overridePhone: Record<string, string> = {
  'screen-recorder': 'Screen recording needs a desktop browser that supports it, such as Chrome or Edge on a computer. Most phone browsers cannot record the screen.',
  'video-compressor': 'It works in modern phone browsers. The work happens on your phone, so keep the tab open and expect long videos to take a while.',
};

export function faqFor(tool: Tool, categoryName: string): Faq[] {
  const name = tool.name;
  const list: Faq[] = [];

  list.push({
    q: `What is ${name}?`,
    a: `${sentence(tool.description)} It is one of the free ${categoryName} tools on Pebblebox, and it runs in your browser.`,
  });

  if (tool.howTo?.length) {
    list.push({
      q: `How do I use ${name}?`,
      a: tool.howTo.map((s, i) => `${i + 1}. ${sentence(s)}`).join(' '),
    });
  }

  list.push(...(extra[tool.slug] ?? extra[tool.variantOf ?? ''] ?? extra[tool.ui ?? ''] ?? []));
  list.push(...(seo[tool.slug]?.faq ?? []));

  list.push({
    q: `Is ${name} free to use?`,
    a: `Yes. ${name} is free, and you do not need an account or a sign up.`,
  });

  list.push({
    q: `Does ${name} upload my files or text?`,
    a: overridePrivacy[tool.slug] ?? `No. ${name} runs in your browser, so what you type or choose stays on your device and is never sent to a server.`,
  });

  list.push({
    q: `Does ${name} work on my phone?`,
    a: overridePhone[tool.slug] ?? `Yes. It works in current versions of Chrome, Safari, Edge and Firefox on phones, tablets and computers. Very large files can be slow on an older phone.`,
  });

  if (['pdf', 'images', 'media'].includes(tool.category)) {
    list.push({
      q: 'Does it change my original file?',
      a: 'No. Your original file is not touched. You download the result as a new file.',
    });
  }

  return list;
}
