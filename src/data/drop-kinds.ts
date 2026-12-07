// What the home Universal drop box suggests for each kind of file or pasted text.
// First pick is the main action. Every slug must be a ready tool (checked in src/pages/index.astro).
export type DropPick = [slug: string, verb: string];
export type DropKind = { label: string; picks: DropPick[] };

export const dropKinds: Record<string, DropKind> = {
  heic: { label: 'HEIC photo', picks: [['heic-to-jpg', 'Convert to JPG'], ['image-compressor', 'Compress'], ['image-resizer', 'Resize'], ['image-viewer', 'View']] },
  gif: { label: 'GIF', picks: [['gif-compressor', 'Compress'], ['gif-to-png', 'Split into PNGs'], ['image-resizer', 'Resize'], ['image-viewer', 'View']] },
  image: { label: 'Picture', picks: [['photo-editor', 'Edit'], ['image-compressor', 'Compress'], ['image-resizer', 'Resize'], ['image-cropper', 'Crop'], ['image-converter', 'Convert format'], ['image-viewer', 'View'], ['image-to-pdf', 'Make a PDF']] },
  pdf: { label: 'PDF', picks: [['pdf-viewer', 'View'], ['compress-pdf', 'Compress'], ['merge-pdf', 'Merge'], ['split-pdf', 'Split'], ['pdf-editor', 'Edit'], ['pdf-to-jpg', 'Turn into JPGs'], ['pdf-to-text', 'Get the text']] },
  audio: { label: 'Sound', picks: [['audio-trimmer', 'Trim'], ['audio-joiner', 'Join'], ['audio-to-wav-converter', 'Convert to WAV'], ['audio-waveform-viewer', 'See the waveform']] },
  video: { label: 'Video', picks: [['video-compressor', 'Compress'], ['video-trimmer', 'Trim'], ['video-to-gif', 'Make a GIF'], ['video-to-mp3', 'Get the audio']] },
  csv: { label: 'Table', picks: [['csv-studio', 'Explore'], ['csv-to-json', 'Convert to JSON'], ['csv-cleaner', 'Clean up'], ['csv-validator', 'Validate']] },
  json: { label: 'JSON', picks: [['json-formatter', 'Format'], ['json-viewer', 'View as a tree'], ['json-to-csv', 'Convert to CSV'], ['json-to-yaml', 'Convert to YAML']] },
  text: { label: 'Text', picks: [['word-counter', 'Count words'], ['case-converter', 'Change case'], ['sort-lines', 'Sort lines'], ['remove-duplicate-lines', 'Remove duplicates'], ['text-to-pdf', 'Make a PDF']] },
  zip: { label: 'ZIP archive', picks: [['zip-browser', 'Look inside'], ['zip-tool', 'Unpack or repack'], ['file-inspector', 'Inspect']] },
  other: { label: 'File', picks: [['file-inspector', 'Inspect'], ['file-type-detector', 'Detect the type'], ['hash-generator', 'Get its hash'], ['zip-create', 'Put in a ZIP']] },
};
