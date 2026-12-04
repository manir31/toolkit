// The single list of everything on the site.
// To add a tool: add a row here, then create src/tools/<slug>.astro. Set status to 'ready' when it works.
// Icons are names from https://lucide.dev/icons

export type Category = { slug: string; name: string; blurb: string; icon: string };

export const categories: Category[] = [
  { slug: 'developer', name: 'Developer', blurb: 'Format, encode and test code and data.', icon: 'code-xml' },
  { slug: 'text', name: 'Text', blurb: 'Count, clean and change text.', icon: 'type' },
  { slug: 'security', name: 'Security', blurb: 'Passwords and hashes, made on your device.', icon: 'lock' },
  { slug: 'images', name: 'Images', blurb: 'Compress, resize and convert pictures.', icon: 'image' },
  { slug: 'pdf', name: 'PDF', blurb: 'Merge and create PDF files.', icon: 'file-text' },
  { slug: 'data', name: 'Data', blurb: 'Convert and clean tables and data files.', icon: 'database' },
  { slug: 'design', name: 'Design', blurb: 'Colors, gradients and visual helpers.', icon: 'palette' },
  { slug: 'files', name: 'Files', blurb: 'Zip, unzip and manage files.', icon: 'folder' },
  { slug: 'utilities', name: 'Utilities', blurb: 'Everyday converters and generators.', icon: 'wrench' },
  { slug: 'business', name: 'Business', blurb: 'Invoices and quick calculators.', icon: 'briefcase' },
  { slug: 'social', name: 'Social', blurb: 'Sizes, fonts and helpers for social posts.', icon: 'share-2' },
  { slug: 'media', name: 'Media', blurb: 'Video and audio tools that run in your browser.', icon: 'clapperboard' },
];

export type Tool = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  status: 'ready' | 'planned';
  /** Hand picked for the Popular and Quick access rows until real usage data exists. */
  popular?: boolean;
  /** Short steps shown under the tool on its page. */
  howTo?: string[];
};

export const tools: Tool[] = [
  { slug: 'image-compressor', name: 'Image Compressor', category: 'images', description: 'Make photos smaller without uploading them.', icon: 'minimize-2', status: 'planned' },
  { slug: 'image-converter', name: 'Image Converter', category: 'images', description: 'Convert HEIC, WebP, PNG and JPG.', icon: 'repeat', status: 'planned' },
  { slug: 'merge-pdf', name: 'Merge PDF', category: 'pdf', description: 'Combine several PDF files into one.', icon: 'files', status: 'planned' },
  { slug: 'jpg-to-pdf', name: 'JPG to PDF', category: 'pdf', description: 'Turn pictures into a PDF.', icon: 'file-image', status: 'planned' },
  { slug: 'csv-to-json', name: 'CSV to JSON', category: 'data', description: 'Convert a CSV table into JSON.', icon: 'table', status: 'planned' },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    category: 'developer',
    description: 'Format, minify and check JSON.',
    icon: 'braces',
    status: 'ready',
    popular: true,
    howTo: [
      'Paste your JSON into the input box.',
      'Choose an indent size, then press Format to tidy it or Minify to shrink it.',
      'If the JSON has a mistake, the message under the output explains what is wrong.',
      'Copy the result or download it as a .json file.',
    ],
  },
  {
    slug: 'base64',
    name: 'Base64 Encode and Decode',
    category: 'developer',
    description: 'Turn text into Base64 and back.',
    icon: 'binary',
    status: 'ready',
    howTo: [
      'Type or paste text, or a Base64 string, into the input box.',
      'Press Encode to turn text into Base64, or Decode to turn Base64 back into text.',
      'Use Swap to send the result back into the input for another round.',
      'Copy the result when you are done.',
    ],
  },
  { slug: 'regex-tester', name: 'Regex Tester', category: 'developer', description: 'Test regular expressions live.', icon: 'regex', status: 'planned' },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    category: 'text',
    description: 'Count words, characters and reading time.',
    icon: 'whole-word',
    status: 'ready',
    popular: true,
    howTo: [
      'Type or paste your text into the box.',
      'The counts update as you type: words, characters, sentences, paragraphs and reading time.',
      'Use Copy to copy the text or Clear to start again.',
    ],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    category: 'text',
    description: 'Change text to upper, lower, title and more.',
    icon: 'case-sensitive',
    status: 'ready',
    howTo: [
      'Type or paste your text into the input box.',
      'Pick a case style. The converted text appears in the output box.',
      'Copy the output or download it as a text file.',
    ],
  },
  { slug: 'color-converter', name: 'Color Converter', category: 'design', description: 'Convert between HEX, RGB and HSL.', icon: 'pipette', status: 'planned' },
  { slug: 'gradient-generator', name: 'CSS Gradient Generator', category: 'design', description: 'Design a gradient and copy the CSS.', icon: 'blend', status: 'planned' },
  { slug: 'zip-tool', name: 'ZIP Maker and Unzipper', category: 'files', description: 'Create and open ZIP files.', icon: 'file-archive', status: 'planned' },
  { slug: 'qr-code-generator', name: 'QR Code Generator', category: 'utilities', description: 'Make a QR code for a link or text.', icon: 'qr-code', status: 'planned' },
  { slug: 'unit-converter', name: 'Unit Converter', category: 'utilities', description: 'Convert length, weight, temperature and more.', icon: 'ruler', status: 'planned' },
  { slug: 'invoice-generator', name: 'Invoice Generator', category: 'business', description: 'Create an invoice and download it as a PDF.', icon: 'receipt', status: 'planned' },
  { slug: 'loan-calculator', name: 'Loan Calculator', category: 'business', description: 'Work out monthly payments and total interest.', icon: 'calculator', status: 'planned' },
  { slug: 'social-image-sizes', name: 'Social Media Image Sizes', category: 'social', description: 'Right sizes for every platform, plus a resizer.', icon: 'crop', status: 'planned' },
  { slug: 'fancy-text', name: 'Fancy Text Generator', category: 'social', description: 'Stylish text for bios and captions.', icon: 'sparkles', status: 'planned' },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    category: 'security',
    description: 'Strong random passwords made on your device.',
    icon: 'key-round',
    status: 'ready',
    popular: true,
    howTo: [
      'Drag the slider to choose a length. Longer is stronger.',
      'Tick the kinds of characters you want to include.',
      'Press New password for another one, then Copy.',
      'Passwords are made on your device and are never sent anywhere.',
    ],
  },
  { slug: 'hash-generator', name: 'Hash Generator', category: 'security', description: 'Create SHA 256 and other hashes.', icon: 'hash', status: 'planned' },
  { slug: 'video-compressor', name: 'Video Compressor', category: 'media', description: 'Shrink a video without uploading it.', icon: 'video', status: 'planned' },
  { slug: 'video-to-mp3', name: 'Video to MP3', category: 'media', description: 'Pull the audio out of a video.', icon: 'audio-lines', status: 'planned' },
];

export const readyTools = tools.filter((t) => t.status === 'ready');
export const categoryOf = (slug: string) => categories.find((c) => c.slug === slug)!;
export const toolsIn = (slug: string) => tools.filter((t) => t.category === slug);
export const readyIn = (slug: string) => readyTools.filter((t) => t.category === slug);
