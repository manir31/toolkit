// The single list of everything on the site.
// To add a tool: add a row here, then create src/tools/<slug>.astro. Set status to 'ready' when it works.

export type Category = { slug: string; name: string; blurb: string };

export const categories: Category[] = [
  { slug: 'images', name: 'Images', blurb: 'Compress, resize and convert pictures.' },
  { slug: 'pdf', name: 'PDF', blurb: 'Merge and create PDF files.' },
  { slug: 'data', name: 'Data', blurb: 'Convert and clean tables and data files.' },
  { slug: 'developer', name: 'Developer', blurb: 'Format, encode and test code and data.' },
  { slug: 'text', name: 'Text', blurb: 'Count, clean and change text.' },
  { slug: 'design', name: 'Design', blurb: 'Colors, gradients and visual helpers.' },
  { slug: 'files', name: 'Files', blurb: 'Zip, unzip and manage files.' },
  { slug: 'utilities', name: 'Utilities', blurb: 'Everyday converters and generators.' },
  { slug: 'business', name: 'Business', blurb: 'Invoices and quick calculators.' },
  { slug: 'social', name: 'Social', blurb: 'Sizes, fonts and helpers for social posts.' },
  { slug: 'security', name: 'Security', blurb: 'Passwords and hashes, made on your device.' },
  { slug: 'media', name: 'Media', blurb: 'Video and audio tools that run in your browser.' },
];

export type Tool = {
  slug: string;
  name: string;
  category: string;
  description: string;
  status: 'ready' | 'planned';
};

export const tools: Tool[] = [
  { slug: 'image-compressor', name: 'Image Compressor', category: 'images', description: 'Make photos smaller without uploading them.', status: 'planned' },
  { slug: 'image-converter', name: 'Image Converter', category: 'images', description: 'Convert HEIC, WebP, PNG and JPG.', status: 'planned' },
  { slug: 'merge-pdf', name: 'Merge PDF', category: 'pdf', description: 'Combine several PDF files into one.', status: 'planned' },
  { slug: 'jpg-to-pdf', name: 'JPG to PDF', category: 'pdf', description: 'Turn pictures into a PDF.', status: 'planned' },
  { slug: 'csv-to-json', name: 'CSV to JSON', category: 'data', description: 'Convert a CSV table into JSON.', status: 'planned' },
  { slug: 'json-formatter', name: 'JSON Formatter', category: 'developer', description: 'Format, minify and check JSON.', status: 'ready' },
  { slug: 'base64', name: 'Base64 Encode and Decode', category: 'developer', description: 'Turn text into Base64 and back.', status: 'ready' },
  { slug: 'regex-tester', name: 'Regex Tester', category: 'developer', description: 'Test regular expressions live.', status: 'planned' },
  { slug: 'word-counter', name: 'Word Counter', category: 'text', description: 'Count words, characters and reading time.', status: 'ready' },
  { slug: 'case-converter', name: 'Case Converter', category: 'text', description: 'Change text to upper, lower, title and more.', status: 'ready' },
  { slug: 'color-converter', name: 'Color Converter', category: 'design', description: 'Convert between HEX, RGB and HSL.', status: 'planned' },
  { slug: 'gradient-generator', name: 'CSS Gradient Generator', category: 'design', description: 'Design a gradient and copy the CSS.', status: 'planned' },
  { slug: 'zip-tool', name: 'ZIP Maker and Unzipper', category: 'files', description: 'Create and open ZIP files.', status: 'planned' },
  { slug: 'qr-code-generator', name: 'QR Code Generator', category: 'utilities', description: 'Make a QR code for a link or text.', status: 'planned' },
  { slug: 'unit-converter', name: 'Unit Converter', category: 'utilities', description: 'Convert length, weight, temperature and more.', status: 'planned' },
  { slug: 'invoice-generator', name: 'Invoice Generator', category: 'business', description: 'Create an invoice and download it as a PDF.', status: 'planned' },
  { slug: 'loan-calculator', name: 'Loan Calculator', category: 'business', description: 'Work out monthly payments and total interest.', status: 'planned' },
  { slug: 'social-image-sizes', name: 'Social Media Image Sizes', category: 'social', description: 'Right sizes for every platform, plus a resizer.', status: 'planned' },
  { slug: 'fancy-text', name: 'Fancy Text Generator', category: 'social', description: 'Stylish text for bios and captions.', status: 'planned' },
  { slug: 'password-generator', name: 'Password Generator', category: 'security', description: 'Strong random passwords made on your device.', status: 'ready' },
  { slug: 'hash-generator', name: 'Hash Generator', category: 'security', description: 'Create SHA 256 and other hashes.', status: 'planned' },
  { slug: 'video-compressor', name: 'Video Compressor', category: 'media', description: 'Shrink a video without uploading it.', status: 'planned' },
  { slug: 'video-to-mp3', name: 'Video to MP3', category: 'media', description: 'Pull the audio out of a video.', status: 'planned' },
];

export const readyTools = tools.filter((t) => t.status === 'ready');
export const categoryOf = (slug: string) => categories.find((c) => c.slug === slug)!;
