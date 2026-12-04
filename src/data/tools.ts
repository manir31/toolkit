// The single list of everything on the site.
// To add a tool: add a row here, then create src/tools/<slug>.astro. Set status to 'ready' when it works.
// Icons are names from https://lucide.dev/icons

export type Category = { slug: string; name: string; blurb: string; icon: string };

export const categories: Category[] = [
  { slug: 'developer', name: 'Developer', blurb: 'Format, encode and test code and data.', icon: 'code-xml' },
  { slug: 'text', name: 'Text', blurb: 'Count, clean and change text.', icon: 'type' },
  { slug: 'security', name: 'Security', blurb: 'Passwords and hashes, made on your device.', icon: 'lock' },
  { slug: 'images', name: 'Images', blurb: 'Compress, resize and convert pictures.', icon: 'image' },
  { slug: 'pdf', name: 'PDF', blurb: 'Merge, split, edit and convert PDF files.', icon: 'file-text' },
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
  /** Search friendly page that reuses another tool's icon and is left out of the sidebar list. */
  variantOf?: string;
  /** Set on "X to Y" picture pages, which use the shared FormatConverter. */
  convert?: { fromLabel: string; toLabel: string; to: 'jpg' | 'png' | 'webp'; exts: string[] };
};

const baseTools: Tool[] = [
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    category: 'images',
    description: 'Make photos smaller without uploading them.',
    icon: 'minimize-2',
    status: 'ready',
    popular: true,
    howTo: [
      'Drop one or more pictures onto the box, or tap it to choose them.',
      'Pick WebP for the smallest files or JPG for the widest support.',
      'Lower the quality or the largest width to save more space.',
      'Download each picture, or press Download all to get them in one ZIP.',
    ],
  },
  {
    slug: 'image-converter',
    name: 'Image Converter',
    category: 'images',
    description: 'Convert HEIC, WebP, PNG and JPG.',
    icon: 'repeat',
    status: 'ready',
    howTo: [
      'Drop your pictures in. iPhone HEIC photos work too.',
      'Choose the format you want: JPG, PNG, WebP or AVIF where your browser supports it.',
      'Each converted picture appears in the list with its new size.',
      'Download them one by one, or all together as a ZIP.',
    ],
  },
  {
    slug: 'merge-pdf',
    name: 'Merge PDF',
    category: 'pdf',
    description: 'Combine several PDF files into one.',
    icon: 'files',
    status: 'ready',
    popular: true,
    howTo: [
      'Drop two or more PDF files onto the box.',
      'Use the arrows to put them in the order you want, or remove any you do not need.',
      'Press Merge PDFs.',
      'Your merged.pdf downloads straight away.',
    ],
  },
  {
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    category: 'pdf',
    description: 'Turn pictures into a PDF.',
    icon: 'file-image',
    status: 'ready',
    howTo: [
      'Drop your pictures in. JPG and PNG are best, and other formats are converted for you.',
      'Use the arrows to set the page order.',
      'Choose a page size, direction and margin.',
      'Press Create PDF to download it.',
    ],
  },
  {
    slug: 'csv-to-json',
    name: 'CSV to JSON',
    category: 'data',
    description: 'Convert a CSV table into JSON.',
    icon: 'table',
    status: 'ready',
    howTo: [
      'Paste your CSV into the left box, or press Open file to load one.',
      'The separator is detected for you. Change it if the result looks wrong.',
      'Choose whether the first row is a header and whether numbers become real numbers.',
      'Copy the JSON or download it as data.json.',
    ],
  },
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
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    category: 'developer',
    description: 'Test regular expressions live.',
    icon: 'regex',
    status: 'ready',
    howTo: [
      'Type your regular expression between the slashes.',
      'Tick the flags you need. Keep g ticked to find every match.',
      'Paste some test text. Matches are highlighted as you type.',
      'Open Match details to see each match, its position and its groups.',
    ],
  },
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
  {
    slug: 'color-converter',
    name: 'Color Converter',
    category: 'design',
    description: 'Convert between HEX, RGB and HSL.',
    icon: 'pipette',
    status: 'ready',
    howTo: [
      'Pick a color with the color box, or type a HEX, RGB or HSL value.',
      'The other fields update straight away.',
      'Copy the HEX, RGB or HSL text for your CSS.',
      'Check the contrast numbers to see whether text on that color is easy to read.',
    ],
  },
  {
    slug: 'gradient-generator',
    name: 'CSS Gradient Generator',
    category: 'design',
    description: 'Design a gradient and copy the CSS.',
    icon: 'blend',
    status: 'ready',
    howTo: [
      'Choose linear, radial or conic.',
      'Set the angle, then change the colors and move their positions with the sliders.',
      'Press Add color for more colors, or Surprise me for a random gradient.',
      'Copy the CSS and paste it into your project.',
    ],
  },
  {
    slug: 'zip-tool',
    name: 'ZIP Maker and Unzipper',
    category: 'files',
    description: 'Create and open ZIP files.',
    icon: 'file-archive',
    status: 'ready',
    howTo: [
      'To make a ZIP, drop files into the left box and put them in order.',
      'Type a file name and press Create ZIP.',
      'To open a ZIP, drop it into the right box.',
      'Download any file from the list that appears.',
    ],
  },
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    category: 'utilities',
    description: 'Make a QR code for a link or text.',
    icon: 'qr-code',
    status: 'ready',
    popular: true,
    howTo: [
      'Type or paste a link or some text.',
      'Pick a size and the error correction. Higher correction survives smudges but makes a busier code.',
      'Choose colors if you like. A dark code on a light background scans best.',
      'Download the code as a PNG or an SVG.',
    ],
  },
  {
    slug: 'unit-converter',
    name: 'Unit Converter',
    category: 'utilities',
    description: 'Convert length, weight, temperature and more.',
    icon: 'ruler',
    status: 'ready',
    howTo: [
      'Choose what you are converting, such as length or weight.',
      'Type the value and pick the From and To units.',
      'The answer shows at once. Use the swap button to flip the units.',
      'Scroll down to see the value in every unit.',
    ],
  },
  {
    slug: 'invoice-generator',
    name: 'Invoice Generator',
    category: 'business',
    description: 'Create an invoice and download it as a PDF.',
    icon: 'receipt',
    status: 'ready',
    howTo: [
      'Fill in your details and your client\'s details.',
      'Add each item with a quantity and price. Set tax or a discount if you need one.',
      'Add notes such as payment details.',
      'Press Download PDF. Nothing is uploaded.',
    ],
  },
  {
    slug: 'loan-calculator',
    name: 'Loan Calculator',
    category: 'business',
    description: 'Work out monthly payments and total interest.',
    icon: 'calculator',
    status: 'ready',
    howTo: [
      'Enter the loan amount, the yearly interest rate and the term.',
      'Optionally add an extra monthly payment to see how much interest you save.',
      'Read the monthly payment, total interest and months to pay off.',
      'Open the schedule to see each year, or every month.',
    ],
  },
  {
    slug: 'social-image-sizes',
    name: 'Social Media Image Sizes',
    category: 'social',
    description: 'Right sizes for every platform, plus a resizer.',
    icon: 'crop',
    status: 'ready',
    howTo: [
      'Find your platform in the table and press Use.',
      'Drop your picture into the resize box.',
      'Choose Fill to crop to the exact size, or Show everything to add bars.',
      'Download the result as a PNG or JPG.',
    ],
  },
  {
    slug: 'fancy-text',
    name: 'Fancy Text Generator',
    category: 'social',
    description: 'Stylish text for bios and captions.',
    icon: 'sparkles',
    status: 'ready',
    howTo: [
      'Type your text in the box.',
      'Every style updates as you type.',
      'Press Copy next to the style you like.',
      'Paste it into your bio, caption or chat.',
    ],
  },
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
  {
    slug: 'hash-generator',
    name: 'Hash Generator',
    category: 'security',
    description: 'Create SHA 256 and other hashes.',
    icon: 'hash',
    status: 'ready',
    howTo: [
      'Type or paste text, or press Hash a file instead.',
      'SHA-1, SHA-256, SHA-384 and SHA-512 hashes appear at once.',
      'Tick Uppercase letters if you need capitals.',
      'Press Copy next to the hash you need.',
    ],
  },
  {
    slug: 'video-compressor',
    name: 'Video Compressor',
    category: 'media',
    description: 'Shrink a video without uploading it.',
    icon: 'video',
    status: 'ready',
    howTo: [
      'Drop a video onto the box.',
      'Choose a smaller size and a quality level. 720p and Balanced suit most videos.',
      'Press Compress video and keep the tab open until it finishes.',
      'Check the preview, then download the smaller file.',
    ],
  },
  {
    slug: 'video-to-mp3',
    name: 'Video to MP3',
    category: 'media',
    description: 'Pull the audio out of a video.',
    icon: 'audio-lines',
    status: 'ready',
    howTo: [
      'Drop a video or audio file onto the box.',
      'Choose a quality. 192 kbps is a good balance.',
      'Press Convert to MP3 and wait for the progress bar.',
      'Play it to check, then download the MP3.',
    ],
  },
  {
    slug: 'split-pdf',
    name: 'Split PDF',
    category: 'pdf',
    description: 'Pull pages out of a PDF or cut it into parts.',
    icon: 'scissors',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box.',
      'Choose to pick pages, split every page, or split every few pages.',
      'For picking pages, type numbers like 1-3, 5.',
      'Press Split PDF to download the result.',
    ],
  },
  {
    slug: 'pdf-page-organizer',
    name: 'PDF Page Organizer',
    category: 'pdf',
    description: 'Rotate, delete and reorder PDF pages.',
    icon: 'layout-grid',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box and wait for the page pictures.',
      'Use the buttons under each page to move it, rotate it or delete it.',
      'Check the result in the grid.',
      'Press Save PDF to download it.',
    ],
  },
  {
    slug: 'pdf-to-images',
    name: 'PDF to Images',
    category: 'pdf',
    description: 'Turn each PDF page into a PNG or JPG.',
    icon: 'images',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box.',
      'Pick PNG or JPG and how sharp you want the pictures.',
      'Type page numbers if you only need some pages.',
      'Press Make pictures, then download them one by one or as a ZIP.',
    ],
  },
  {
    slug: 'pdf-to-text',
    name: 'PDF to Text',
    category: 'pdf',
    description: 'Copy the text out of a PDF.',
    icon: 'file-text',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box.',
      'Wait a moment while the text is read.',
      'Edit it in the box if you like.',
      'Press Copy text or Download .txt.',
    ],
  },
  {
    slug: 'pdf-watermark',
    name: 'Add Watermark to PDF',
    category: 'pdf',
    description: 'Stamp words like CONFIDENTIAL on every page.',
    icon: 'stamp',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box.',
      'Type your watermark and choose its layout, size, strength and colour.',
      'Choose all pages or the first page only.',
      'Press Add watermark to download the new PDF.',
    ],
  },
  {
    slug: 'pdf-page-numbers',
    name: 'Add Page Numbers to PDF',
    category: 'pdf',
    description: 'Number the pages of a PDF.',
    icon: 'list-ordered',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box.',
      'Choose where the number goes and how it looks.',
      'Set the start number, or skip the first page.',
      'Press Add page numbers to download the new PDF.',
    ],
  },
  {
    slug: 'compress-pdf',
    name: 'Compress PDF',
    category: 'pdf',
    description: 'Make a PDF file smaller.',
    icon: 'minimize-2',
    status: 'ready',
    howTo: [
      'Drop a PDF onto the box.',
      'Pick Strong for scans and photo heavy files, or Light to keep the text selectable.',
      'Press Compress PDF and compare the sizes.',
      'Download the file if it is smaller.',
    ],
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer',
    category: 'images',
    description: 'Change the size of pictures in pixels or percent.',
    icon: 'scaling',
    status: 'ready',
    howTo: [
      'Drop one or more pictures onto the box.',
      'Type a width and height, or choose a percent.',
      'Pick a format if you want to change it.',
      'Download each picture, or press Download all for a ZIP.',
    ],
  },
  {
    slug: 'image-cropper',
    name: 'Image Cropper',
    category: 'images',
    description: 'Cut a picture to the part you want.',
    icon: 'crop',
    status: 'ready',
    howTo: [
      'Drop a picture onto the box.',
      'Choose a shape like square or 16:9, or leave it free.',
      'Drag the box to move it and drag its corners to resize.',
      'Press Crop and download.',
    ],
  },
  {
    slug: 'image-to-base64',
    name: 'Image to Base64',
    category: 'developer',
    description: 'Turn a picture into Base64 text for code.',
    icon: 'binary',
    status: 'ready',
    howTo: [
      'Drop a picture onto the box.',
      'Choose Data URL, plain Base64, an HTML tag or CSS.',
      'Press Copy, or download the text file.',
      'Paste it into your code.',
    ],
  },
  {
    slug: 'favicon-generator',
    name: 'Favicon Generator',
    category: 'design',
    description: 'Make favicons for your website.',
    icon: 'badge',
    status: 'ready',
    howTo: [
      'Choose a letter or emoji, or switch to a picture.',
      'Pick the colours and shape and watch the previews.',
      'Press Download all as ZIP, or just favicon.ico.',
      'Put the files in your site and paste the code into your page head.',
    ],
  },
  {
    slug: 'svg-to-png',
    name: 'SVG to PNG',
    category: 'design',
    description: 'Turn SVG graphics into PNG pictures.',
    icon: 'file-image',
    status: 'ready',
    howTo: [
      'Drop an SVG file, or paste SVG code.',
      'Set the width and the background.',
      'Check the preview.',
      'Press Download PNG.',
    ],
  },
  {
    slug: 'color-extractor',
    name: 'Colour Extractor',
    category: 'design',
    description: 'Find the main colours in a picture.',
    icon: 'pipette',
    status: 'ready',
    howTo: [
      'Drop a picture onto the box.',
      'Move the slider to choose how many colours you want.',
      'Click a colour to copy its hex code.',
      'Press Copy all as CSS variables for a ready made list.',
    ],
  },
  {
    slug: 'image-watermark',
    name: 'Image Watermark',
    category: 'images',
    description: 'Add your name or logo to pictures.',
    icon: 'stamp',
    status: 'ready',
    howTo: [
      'Drop one or more pictures onto the box.',
      'Type your text, or choose a logo picture.',
      'Pick the position, size and strength.',
      'Download each picture, or all of them as a ZIP.',
    ],
  },
  {
    slug: 'blur-redact',
    name: 'Blur and Redact Image',
    category: 'images',
    description: 'Hide faces, names and numbers in a picture.',
    icon: 'eye-off',
    status: 'ready',
    howTo: [
      'Drop a picture onto the box.',
      'Choose black box, pixelate or blur.',
      'Drag over every part you want to hide.',
      'Press Download picture.',
    ],
  },
  {
    slug: 'exif-tool',
    name: 'Photo Details Viewer and Remover',
    category: 'images',
    description: 'See the hidden details in a photo and remove them.',
    icon: 'scan-search',
    status: 'ready',
    howTo: [
      'Drop a photo onto the box.',
      'Read the list of hidden details, such as camera, date and location.',
      'Press Remove all details and download.',
      'Share the clean copy instead of the original.',
    ],
  },
];

// "X to Y" picture pages. People search for these by name, and each one runs the same converter in the browser.
const formats = {
  png: { label: 'PNG', exts: ['png'] },
  jpg: { label: 'JPG', exts: ['jpg', 'jpeg', 'jfif'] },
  webp: { label: 'WebP', exts: ['webp'] },
  heic: { label: 'HEIC', exts: ['heic', 'heif'] },
  avif: { label: 'AVIF', exts: ['avif'] },
  gif: { label: 'GIF', exts: ['gif'] },
  bmp: { label: 'BMP', exts: ['bmp'] },
} as const;
const pairs: [keyof typeof formats, 'jpg' | 'png' | 'webp'][] = [
  ['png', 'jpg'], ['jpg', 'png'], ['webp', 'jpg'], ['webp', 'png'], ['jpg', 'webp'], ['png', 'webp'],
  ['heic', 'jpg'], ['heic', 'png'], ['heic', 'webp'], ['avif', 'jpg'], ['avif', 'png'], ['avif', 'webp'],
  ['gif', 'jpg'], ['gif', 'png'], ['gif', 'webp'], ['bmp', 'jpg'], ['bmp', 'png'],
];
const converterTools: Tool[] = pairs.map(([from, to]) => {
  const f = formats[from];
  const t = formats[to];
  const extra = from === 'heic' ? 'Works with iPhone photos.' : to === 'jpg' ? 'Transparent areas become white.' : to === 'png' ? 'Keeps every pixel as it is.' : 'Makes smaller files for the web.';
  return {
    slug: `${from}-to-${to}`,
    name: `${f.label} to ${t.label} Converter`,
    category: 'images',
    description: `Convert ${f.label} pictures to ${t.label}. ${extra}`,
    icon: 'repeat',
    status: 'ready',
    variantOf: 'image-converter',
    convert: { fromLabel: f.label, toLabel: t.label, to, exts: [...f.exts] },
    howTo: [
      `Drop your ${f.label} pictures onto the box, or tap it to choose them.`,
      `They are turned into ${t.label} right away, on your device.`,
      'Each converted picture shows its new size.',
      'Download them one by one, or all together as a ZIP.',
    ],
  };
});

export const tools: Tool[] = [...baseTools, ...converterTools];

export const readyTools = tools.filter((t) => t.status === 'ready');
export const categoryOf = (slug: string) => categories.find((c) => c.slug === slug)!;
export const toolsIn = (slug: string) => tools.filter((t) => t.category === slug);
export const readyIn = (slug: string) => readyTools.filter((t) => t.category === slug);
