// Custom icon set for Pebblebox. One 32 by 32 drawing per tool, category and menu item.
// Style rules (keep every new icon consistent):
//   - Black outline, 2.2 wide, round caps and joins (class "o").
//   - Flat fills from the site palette: p purple, y yellow, c cyan, g green, k pink, n orange, w white, b black.
//   - One main shape with a coloured fill, plus a few black detail lines. No gradients, no shadows.
// Colours and the outline come from the .art rules in global.css.

const o = (extra = '') => `class="o ${extra}"`.trim();

export const artIcons: Record<string, string> = {
  /* ---------- Tools that are live ---------- */
  'json-formatter': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('y')}/><path d="M13.5 10c-2.6 0-2.6 2-2.6 3.6S10.3 16 8.6 16c1.7 0 2.3.8 2.3 2.4S10.9 22 13.5 22" ${o()}/><path d="M18.5 10c2.6 0 2.6 2 2.6 3.6S21.7 16 23.4 16c-1.7 0-2.3.8-2.3 2.4S21.1 22 18.5 22" ${o()}/>`,
  base64: `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('c')}/><circle cx="11.5" cy="16" r="3.6" ${o('w')}/><path d="M21 11.5v9M18.4 13.8L21 11.5" ${o()}/><path d="M5 27h22" ${o()}/>`,
  'word-counter': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('w')}/><path d="M20 3.5v6h6" ${o('p')}/><path d="M10 14h12M10 18h12M10 22h7" ${o()}/><circle cx="24" cy="24" r="5" ${o('p')}/><path d="M24 21.6v4.8M21.6 24h4.8" ${o()}/>`,
  'case-converter': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('k')}/><path d="M7.5 22.5L12 10l4.5 12.5M9.2 18.2h5.6" ${o()}/><circle cx="22.4" cy="19.4" r="3.1" ${o('w')}/><path d="M25.5 16.3v6.2" ${o()}/>`,
  'password-generator': `<circle cx="10.5" cy="16" r="6.5" ${o('g')}/><circle cx="10.5" cy="16" r="1.8" ${o('w')}/><path d="M17 16h11.5M24 16v4.5M28.5 16v3" ${o()}/>`,

  /* ---------- Planned tools ---------- */
  'image-compressor': `<rect x="3.5" y="5.5" width="25" height="21" rx="3.5" ${o('w')}/><path d="M4 22l7-8 5 6 3.5-3.5L28 22v1.5A3 3 0 0 1 25 26.5H7A3 3 0 0 1 4 23.5Z" ${o('g')}/><circle cx="21.5" cy="11.5" r="2.6" ${o('y')}/><path d="M13 3.5l3 3 3-3M13 28.5l3-3 3 3" ${o()}/>`,
  'image-converter': `<rect x="3.5" y="4.5" width="15" height="15" rx="3" ${o('k')}/><rect x="13.5" y="12.5" width="15" height="15" rx="3" ${o('c')}/><path d="M9 9.5c2 0 4 1 4.5 3M24 22.5c-2 0-4-1-4.5-3" ${o()}/><path d="M12.6 10.8l1 2.4 2.4-1M19.4 21.2l-1-2.4-2.4 1" ${o()}/>`,
  'merge-pdf': `<rect x="3.5" y="3.5" width="12" height="15" rx="2" ${o('w')}/><rect x="16.5" y="3.5" width="12" height="15" rx="2" ${o('w')}/><path d="M9.5 18.5v3a2 2 0 0 0 2 2H16M22.5 18.5v3a2 2 0 0 1-2 2H16" ${o()}/><rect x="9" y="22.5" width="14" height="6" rx="2" ${o('n')}/>`,
  'jpg-to-pdf': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('k')}/><path d="M20 3.5v6h6" ${o('w')}/><path d="M9.5 24l4-5 3 3.5 2-2 3.5 3.5" ${o()}/><circle cx="12" cy="14" r="1.6" ${o('y')}/>`,
  'csv-to-json': `<rect x="3.5" y="6.5" width="14" height="13" rx="2" ${o('g')}/><path d="M3.5 13h14M10.5 6.5v13" ${o()}/><path d="M19 19.5l4 4 5-5" ${o()}/><path d="M23.5 8.5c-2 0-2 1.2-2 2.3S21 12.5 20 12.5c1 0 1.5.5 1.5 1.7S21.5 16 23.5 16" ${o()}/>`,
  'regex-tester': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('p')}/><circle cx="10.5" cy="21" r="2" ${o('b')}/><path d="M20 10v9M15.6 12.5l8.8 4M24.4 12.5l-8.8 4" ${o()}/>`,
  'color-converter': `<path d="M16 3.5C16 3.5 6 14 6 20a10 10 0 0 0 20 0C26 14 16 3.5 16 3.5Z" ${o('k')}/><path d="M11 20a5 5 0 0 0 4 4.8" ${o()}/><path d="M16 14.5v7M12.5 18h7" ${o()}/>`,
  'gradient-generator': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('w')}/><path d="M3.5 22V9a4 4 0 0 1 4-4h5L3.5 14Z" ${o('k')}/><path d="M12.5 5H19L3.5 20.5V14Z" ${o('y')}/><path d="M19 5h5.5a4 4 0 0 1 4 4v1L9 27H7.5a4 4 0 0 1-4-4v-2.5Z" ${o('c')}/>`,
  'zip-tool': `<path d="M3.5 9a2.5 2.5 0 0 1 2.5-2.5h6l3 3.5h11a2.5 2.5 0 0 1 2.5 2.5V24a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 24Z" ${o('n')}/><path d="M16 11v12" ${o()}/><path d="M14 13h4M14 16h4M14 19h4" ${o()}/><rect x="13.5" y="21" width="5" height="4" rx="1.4" ${o('w')}/>`,
  'qr-code-generator': `<rect x="3.5" y="3.5" width="10" height="10" rx="2" ${o('p')}/><rect x="18.5" y="3.5" width="10" height="10" rx="2" ${o('p')}/><rect x="3.5" y="18.5" width="10" height="10" rx="2" ${o('p')}/><rect x="7" y="7" width="3" height="3" ${o('b')}/><rect x="22" y="7" width="3" height="3" ${o('b')}/><rect x="7" y="22" width="3" height="3" ${o('b')}/><path d="M19 19h3v3h-3zM25.5 19h3M19 26h3M25 23v5.5" ${o()}/>`,
  'unit-converter': `<rect x="2.5" y="11" width="27" height="10" rx="2.5" transform="rotate(-30 16 16)" ${o('y')}/><path d="M9 21.5l1.4-2.4M13 19.2l.9-1.6M17 17l1.4-2.4M21 14.7l.9-1.6" ${o()}/>`,
  'invoice-generator': `<path d="M6.5 3.5h19v25l-3.2-2.4-3.1 2.4-3.2-2.4-3.2 2.4-3.1-2.4-3.2 2.4Z" ${o('w')}/><path d="M11 9.5h10M11 14h10" ${o()}/><circle cx="21" cy="21" r="4.2" ${o('g')}/><path d="M21 18.8v4.4M19.6 20c0-.8.7-1.2 1.4-1.2s1.4.4 1.4 1.1M19.6 22.1c.3.6.8.9 1.4.9s1.4-.4 1.4-1" ${o()}/>`,
  'loan-calculator': `<rect x="5.5" y="3.5" width="21" height="25" rx="3.5" ${o('p')}/><rect x="9" y="7.5" width="14" height="6" rx="1.6" ${o('w')}/><path d="M10.5 18h.1M16 18h.1M21.5 18h.1M10.5 23h.1M16 23h.1M21.5 23h.1" ${o()} stroke-width="3.4"/>`,
  'social-image-sizes': `<path d="M8.5 3.5v20h20" ${o()}/><path d="M3.5 8.5h20v20" ${o()}/><rect x="11" y="11" width="9" height="9" rx="1.5" ${o('c')}/>`,
  'fancy-text': `<path d="M13 4.5l2.4 7.1L22.5 14l-7.1 2.4L13 23.5l-2.4-7.1L3.5 14l7.1-2.4Z" ${o('y')}/><path d="M24.5 17l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2Z" ${o('k')}/><path d="M25 4v5M22.5 6.5h5" ${o()}/>`,
  'hash-generator': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('g')}/><path d="M13 9.5l-2 13M21 9.5l-2 13M8.5 13.5h15M8.5 18.5h15" ${o()}/>`,
  'video-compressor': `<rect x="3.5" y="7" width="19" height="18" rx="3.5" ${o('c')}/><path d="M22.5 13.5l6-3.5v12l-6-3.5Z" ${o('w')}/><path d="M11 12.5l5.5 3.5L11 19.5Z" ${o('w')}/>`,
  'video-to-mp3': `<circle cx="10" cy="23.5" r="4" ${o('n')}/><circle cx="23" cy="20.5" r="4" ${o('n')}/><path d="M14 23.5V7.5l13-3v16M14 12.5l13-3" ${o()}/>`,

  /* ---------- Wave 1 tools ---------- */
  'split-pdf': `<rect x="5.5" y="3.5" width="21" height="10" rx="2.5" ${o('w')}/><rect x="5.5" y="18.5" width="21" height="10" rx="2.5" ${o('n')}/><path d="M3 16h26" ${o()} stroke-dasharray="3 3"/><circle cx="9" cy="16" r="2.4" ${o('y')}/><path d="M10 8.5h8M10 23.5h8" ${o()}/>`,
  'pdf-page-organizer': `<rect x="3.5" y="4.5" width="11" height="14" rx="2" ${o('c')}/><rect x="17.5" y="4.5" width="11" height="14" rx="2" ${o('k')}/><rect x="3.5" y="21.5" width="11" height="7" rx="2" ${o('y')}/><path d="M20 24.5h8M24 21.5l4 3-4 3" ${o()}/>`,
  'pdf-to-images': `<path d="M5 3.5h11l5 5V25a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 4 25V5a1.5 1.5 0 0 1 1-1.5Z" ${o('w')}/><path d="M16 3.5v5h5" ${o('n')}/><rect x="14.5" y="14.5" width="14" height="13" rx="2.5" ${o('g')}/><path d="M15 25l4-5 3 3.5 2-2 4 3.5" ${o()}/><circle cx="25" cy="18.5" r="1.4" ${o('y')}/>`,
  'pdf-to-text': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('w')}/><path d="M20 3.5v6h6" ${o('n')}/><path d="M10 14h12M10 18h12M10 22h7" ${o()}/><rect x="3" y="12" width="9" height="6" rx="1.6" ${o('y')}/><path d="M5.2 15h4.6" ${o()}/>`,
  'pdf-watermark': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('w')}/><path d="M20 3.5v6h6" ${o('k')}/><path d="M9.5 22.5l12-9" ${o()} stroke-width="3.4"/><path d="M9.5 22.5l12-9" ${o('y')} stroke-width="1.2"/>`,
  'pdf-page-numbers': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('w')}/><path d="M20 3.5v6h6" ${o('c')}/><path d="M10 12h12M10 16h8" ${o()}/><rect x="12" y="20.5" width="8" height="6" rx="1.6" ${o('p')}/><path d="M16 22v3" ${o()}/>`,
  'compress-pdf': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('w')}/><path d="M20 3.5v6h6" ${o('g')}/><path d="M12 14.5l4 3 4-3M12 24.5l4-3 4 3" ${o()}/><rect x="11" y="18.5" width="10" height="2" rx="1" ${o('y')}/>`,
  'image-resizer': `<rect x="3.5" y="9.5" width="19" height="19" rx="3" ${o('c')}/><path d="M4 24l5-6 4 4.5 3-3L22 24" ${o()}/><path d="M18 14.5L28.5 4M22 4h6.5v6.5" ${o()}/>`,
  'image-cropper': `<rect x="7.5" y="7.5" width="17" height="17" rx="1.5" ${o('g')}/><path d="M11 3.5v7.5H3.5M21 28.5V21h7.5" ${o()}/><path d="M13 20l3-4 2.5 3 1.5-1.5 2 2.5" ${o()}/><circle cx="19" cy="12.5" r="1.6" ${o('y')}/>`,
  'image-to-base64': `<rect x="3.5" y="5.5" width="16" height="14" rx="3" ${o('w')}/><path d="M4 16l4-4.5 3.5 4 2.5-2.5 5 5" ${o('g')}/><circle cx="14.5" cy="10" r="1.7" ${o('y')}/><rect x="14.5" y="16.5" width="14" height="11" rx="3" ${o('c')}/><path d="M19 20.5l-2 2 2 2M24 20.5l2 2-2 2" ${o()}/>`,
  'favicon-generator': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('w')}/><path d="M3.5 11h25" ${o()}/><circle cx="7.5" cy="8" r=".8" ${o('k')}/><rect x="8.5" y="14.5" width="9" height="9" rx="2.6" ${o('p')}/><path d="M11.2 21.2V17h2.2M11.2 19h1.6" ${o()}/><path d="M21 17.5h4.5M21 21h3" ${o()}/>`,
  'svg-to-png': `<rect x="3.5" y="4.5" width="13" height="13" rx="3" ${o('y')}/><path d="M7 13.5c1-4 3.5-4 5.5-1" ${o()}/><rect x="15.5" y="14.5" width="13" height="13" rx="3" ${o('g')}/><path d="M11 21h8M17 18.5l2.5 2.5-2.5 2.5" ${o()}/>`,
  'color-extractor': `<rect x="3.5" y="3.5" width="12.5" height="12.5" rx="2.5" ${o('k')}/><rect x="16" y="3.5" width="12.5" height="12.5" rx="2.5" ${o('y')}/><rect x="3.5" y="16" width="12.5" height="12.5" rx="2.5" ${o('c')}/><path d="M26 17.5l-8.5 8.5-1.5 4 4-1.5 8.5-8.5Z" ${o('w')}/>`,
  'image-watermark': `<rect x="3.5" y="5.5" width="25" height="21" rx="3.5" ${o('w')}/><path d="M4 22l7-8 5 6 3.5-3.5L28 22v1.5A3 3 0 0 1 25 26.5H7A3 3 0 0 1 4 23.5Z" ${o('c')}/><path d="M13 12.5h8M17 12.5v6" ${o()}/><circle cx="9" cy="10.5" r="1.6" ${o('y')}/>`,
  'blur-redact': `<rect x="3.5" y="5.5" width="25" height="21" rx="3.5" ${o('w')}/><circle cx="16" cy="13" r="3.6" ${o('k')}/><path d="M9 24c1-4 3.5-5.5 7-5.5S22 20 23 24" ${o('k')}/><rect x="9.5" y="10" width="13" height="5.5" rx="1.4" ${o('b')}/>`,
  'exif-tool': `<rect x="3.5" y="9.5" width="25" height="17" rx="3.5" ${o('w')}/><path d="M10.5 9.5l1.6-3.5h7.8l1.6 3.5" ${o('p')}/><circle cx="16" cy="18" r="5" ${o('c')}/><circle cx="16" cy="18" r="1.8" ${o('w')}/><circle cx="24.5" cy="13.5" r=".9" ${o('y')}/>`,

  /* ---------- Categories ---------- */
  'cat-developer': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('p')}/><path d="M12 12l-4.5 4 4.5 4M20 12l4.5 4-4.5 4M17.5 10.5l-3 11" ${o()}/>`,
  'cat-text': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('y')}/><path d="M9.5 11h13M16 11v11M13 22h6" ${o()}/>`,
  'cat-security': `<path d="M16 3.5l10.5 4v7.8c0 6-4.4 10.4-10.5 13.2C9.9 25.7 5.5 21.300 5.500 15.300V7.500Z" ${o('g')}/><path d="M11 16l3.6 3.600L21.500 12.500" ${o()}/>`,
  'cat-images': `<rect x="3.5" y="5.5" width="25" height="21" rx="3.5" ${o('k')}/><path d="M4 22l7-8 5 6 3.5-3.5L28 22" ${o('w')}/><circle cx="21.5" cy="11.5" r="2.4" ${o('y')}/>`,
  'cat-pdf': `<path d="M7 3.5h13l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 6 27V5A1.5 1.5 0 0 1 7 3.5Z" ${o('c')}/><path d="M20 3.5v6h6" ${o('w')}/><path d="M10 17h12M10 21h12M10 25h6" ${o()}/>`,
  'cat-data': `<ellipse cx="16" cy="8.5" rx="10" ry="4" ${o('n')}/><path d="M6 8.5v15c0 2.200 4.500 4 10 4s10-1.800 10-4v-15" ${o('n')}/><path d="M6 16c0 2.200 4.500 4 10 4s10-1.800 10-4" ${o()}/>`,
  'cat-design': `<path d="M16 3.500C8.800 3.500 3.500 8.800 3.500 15.500c0 6.300 4.300 10.700 9 10.700 2.400 0 2.800-1.600 1.800-3-1.100-1.500-.3-3.200 1.700-3.200H22c3.900 0 6.500-2.100 6.500-5.500C28.500 8.200 23 3.500 16 3.500Z" ${o('k')}/><circle cx="10" cy="15" r="1.700" ${o('y')}/><circle cx="14" cy="9.500" r="1.700" ${o('c')}/><circle cx="21" cy="10.500" r="1.700" ${o('g')}/>`,
  'cat-files': `<path d="M3.5 9a2.500 2.500 0 0 1 2.500-2.500h6l3 3.500h11a2.500 2.500 0 0 1 2.500 2.500V24a2.500 2.500 0 0 1-2.500 2.500H6A2.500 2.500 0 0 1 3.500 24Z" ${o('y')}/><path d="M3.500 14h25" ${o()}/>`,
  'cat-utilities': `<rect x="3.500" y="11" width="25" height="15.500" rx="3.500" ${o('n')}/><path d="M11.500 11V8a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v3M3.500 18h25" ${o()}/><rect x="13.500" y="16" width="5" height="4.500" rx="1.200" ${o('w')}/>`,
  'cat-business': `<rect x="3.500" y="9.500" width="25" height="17" rx="3.500" ${o('c')}/><path d="M11.500 9.500V7a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v2.500M3.500 17.500c4 2.500 8 3.500 12.500 3.500s8.500-1 12.500-3.500" ${o()}/>`,
  'cat-social': `<path d="M6.500 4.500h19a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H15l-6.500 6v-6h-2a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3Z" ${o('p')}/><path d="M16 17.500c-4-2.800-5-4.300-5-6a2.800 2.800 0 0 1 5-1.500 2.800 2.800 0 0 1 5 1.500c0 1.700-1 3.200-5 6Z" ${o('k')}/>`,
  'cat-media': `<rect x="3.500" y="5" width="25" height="22" rx="4" ${o('g')}/><path d="M13 11l8 5-8 5Z" ${o('w')}/>`,

  /* ---------- Menu ---------- */
  'nav-home': `<path d="M4.500 15L16 5l11.500 10" ${o()}/><path d="M7 13.500V26a1.500 1.500 0 0 0 1.500 1.500h15A1.500 1.500 0 0 0 25 26V13.500L16 6Z" ${o('y')}/><rect x="13" y="18" width="6" height="9.500" rx="1.500" ${o('w')}/>`,
  'nav-explore': `<rect x="4" y="4" width="10.500" height="10.500" rx="2.500" ${o('p')}/><rect x="17.500" y="4" width="10.500" height="10.500" rx="2.500" ${o('y')}/><rect x="4" y="17.500" width="10.500" height="10.500" rx="2.500" ${o('g')}/><rect x="17.500" y="17.500" width="10.500" height="10.500" rx="2.500" ${o('k')}/>`,
  'nav-recent': `<circle cx="16" cy="16" r="12" ${o('c')}/><path d="M16 9v7l4.500 3" ${o()}/>`,
  'nav-favourites': `<path d="M16 3.500l3.800 7.900 8.700 1.200-6.300 6.100 1.500 8.600L16 23.100l-7.700 4.200 1.500-8.600-6.300-6.100 8.700-1.200Z" ${o('y')}/>`,
  'nav-privacy': `<path d="M16 3.500l10.500 4v7.800c0 6-4.400 10.400-10.500 13.200C9.900 25.700 5.500 21.300 5.500 15.300V7.500Z" ${o('p')}/><rect x="11.500" y="14.500" width="9" height="7" rx="1.800" ${o('w')}/><path d="M13 14.500v-2a3 3 0 0 1 6 0v2" ${o()}/>`,
  'nav-contact': `<rect x="3.500" y="6.500" width="25" height="19" rx="3.500" ${o('y')}/><path d="M4.500 9l11.500 8.500L27.500 9" ${o()}/>`,
  'nav-settings': `<path d="M13.500 3.500h5l.8 3 2.600 1.500 3-.9 2.500 4.300-2.300 2.200v3.200l2.300 2.200-2.500 4.300-3-.9-2.600 1.500-.8 3h-5l-.8-3-2.600-1.500-3 .9-2.500-4.300 2.300-2.200v-3.200L4.600 11l2.500-4.300 3 .9 2.600-1.500Z" ${o('c')}/><circle cx="16" cy="16" r="4" ${o('w')}/>`,
  'nav-brand': `<ellipse cx="16" cy="23.5" rx="12" ry="5.5" ${o('p')}/><ellipse cx="16" cy="15.5" rx="9" ry="4.8" ${o('y')}/><ellipse cx="16" cy="8.5" rx="6" ry="3.8" ${o('k')}/>`,

  /* ---------- Images wave ---------- */
  'image-rotate-flip': `<rect x="6.5" y="9.5" width="15" height="17" rx="3" ${o('c')}/><path d="M14 4.5h8a5 5 0 0 1 5 5v1.5M23.5 8l3.5 3.5L30 8" ${o()}/><path d="M10.5 22l3-4 2.5 3 2-2 2 3" ${o()}/>`,
  'photo-filters': `<rect x="3.5" y="5" width="25" height="22" rx="4" ${o('w')}/><circle cx="12" cy="13" r="3.6" ${o('y')}/><path d="M4 24l7-6 5 4 4-3 8 6" ${o('k')}/><path d="M22 10.5h4" ${o()}/>`,
  'pixelate-image': `<rect x="4.5" y="4.5" width="8" height="8" ${o('p')}/><rect x="12.5" y="4.5" width="8" height="8" ${o('c')}/><rect x="20.5" y="4.5" width="7" height="8" ${o('y')}/><rect x="4.5" y="12.5" width="8" height="8" ${o('k')}/><rect x="12.5" y="12.5" width="8" height="8" ${o('w')}/><rect x="20.5" y="12.5" width="7" height="8" ${o('g')}/><rect x="4.5" y="20.5" width="8" height="7" ${o('n')}/><rect x="12.5" y="20.5" width="8" height="7" ${o('p')}/>`,
  'image-border': `<rect x="3.5" y="3.5" width="25" height="25" rx="3.5" ${o('y')}/><rect x="9" y="9" width="14" height="14" rx="1.5" ${o('w')}/><path d="M10.5 20.5l3-4 2.5 3 2-2 2.5 3" ${o()}/>`,
  'circle-crop': `<rect x="3.5" y="3.5" width="25" height="25" rx="3.5" ${o('w')} stroke-dasharray="3 3"/><circle cx="16" cy="16" r="9.5" ${o('k')}/><circle cx="16" cy="13" r="3" ${o('w')}/><path d="M9.8 23c1.4-3 3.6-4 6.2-4s4.8 1 6.2 4" ${o()}/>`,
  'remove-color-background': `<rect x="3.5" y="4.5" width="25" height="23" rx="3.5" ${o('w')}/><path d="M3.5 16h25M16 4.5v23" ${o()} stroke-width="1.4" opacity=".45"/><circle cx="16" cy="16" r="6.4" ${o('p')}/><path d="M12 22.5l-4 4M20.5 9.5l4-4" ${o()}/>`,
  'image-splitter': `<rect x="3.5" y="5.5" width="25" height="21" rx="3.5" ${o('c')}/><path d="M12 5.5v21M20.5 5.5v21" ${o()} stroke-dasharray="3 2.5"/><path d="M4.5 22l5-5 3 3M22 21l3-3" ${o()}/>`,
  'meme-maker': `<rect x="3.5" y="4.5" width="25" height="23" rx="3.5" ${o('y')}/><path d="M8 10h16M10 22.5h12" ${o()} stroke-width="3.2"/><circle cx="16" cy="16" r="2.6" ${o('w')}/>`,
  'gif-maker': `<rect x="3.5" y="9.5" width="17" height="15" rx="3" ${o('k')}/><rect x="11.5" y="6.5" width="17" height="15" rx="3" ${o('c')}/><path d="M17 11.5l6 3.5-6 3.5Z" ${o('w')}/>`,
  'collage-maker': `<rect x="3.5" y="3.5" width="11.5" height="14" rx="2.5" ${o('p')}/><rect x="17" y="3.5" width="11.5" height="8" rx="2.5" ${o('y')}/><rect x="17" y="13.5" width="11.5" height="15" rx="2.5" ${o('k')}/><rect x="3.5" y="19.5" width="11.5" height="9" rx="2.5" ${o('g')}/>`,
};
