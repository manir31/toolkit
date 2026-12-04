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
];

export const readyTools = tools.filter((t) => t.status === 'ready');
export const categoryOf = (slug: string) => categories.find((c) => c.slug === slug)!;
export const toolsIn = (slug: string) => tools.filter((t) => t.category === slug);
export const readyIn = (slug: string) => readyTools.filter((t) => t.category === slug);
