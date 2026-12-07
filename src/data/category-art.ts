// Illustrations for the Browse by category cards on the home page. One drawing per category slug.
// Same rules as the icon set: 2.5 black outlines, flat fills, a hard offset shadow. Drawn on a 240 by 150 canvas.
const S = 'stroke="#0a0a0a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const sh = (x: number, y: number, w: number, h: number, r = 8) => `<rect x="${x + 5}" y="${y + 5}" width="${w}" height="${h}" rx="${r}" fill="#0a0a0a"/>`;

export const categoryArt: Record<string, string> = {
  developer: `
    ${sh(30, 22, 170, 108, 10)}
    <rect x="30" y="22" width="170" height="108" rx="10" fill="#fff" ${S}/>
    <path d="M30 32a10 10 0 0 1 10-10h150a10 10 0 0 1 10 10v14H30z" fill="#0a0a0a"/>
    <circle cx="46" cy="34" r="4" fill="#ff7a8a"/><circle cx="60" cy="34" r="4" fill="#ffe14d"/><circle cx="74" cy="34" r="4" fill="#7ee08f"/>
    <path d="M62 78l-18 14 18 14" fill="none" ${S} stroke-width="4"/>
    <path d="M168 78l18 14-18 14" fill="none" ${S} stroke-width="4"/>
    <path d="M122 70l-22 44" fill="none" stroke="#7c5cf0" stroke-width="5" stroke-linecap="round"/>
    <rect x="78" y="58" width="36" height="6" rx="3" fill="#c9b8ff"/><rect x="128" y="58" width="44" height="6" rx="3" fill="#ffe14d"/>`,
  text: `
    <g transform="rotate(-6 100 76)">${sh(52, 22, 120, 108)}<rect x="52" y="22" width="120" height="108" rx="8" fill="#fff" ${S}/>
    <text x="68" y="72" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="800" font-size="46" fill="#0a0a0a">Aa</text>
    <rect x="68" y="86" width="86" height="7" rx="3.5" fill="#9be8a6" ${S} stroke-width="1.5"/><rect x="68" y="101" width="64" height="7" rx="3.5" fill="#9be8a6" ${S} stroke-width="1.5"/>
    <rect x="68" y="114" width="3" height="10" fill="#0a0a0a"/></g>
    <g transform="rotate(35 196 92)"><rect x="186" y="46" width="20" height="78" rx="4" fill="#ffe14d" ${S}/><path d="M186 124l10 18 10-18z" fill="#fff" ${S}/><rect x="186" y="46" width="20" height="14" fill="#ffb3c7" ${S}/></g>`,
  security: `
    ${sh(66, 62, 100, 74, 12)}
    <path d="M86 66V50a30 30 0 0 1 60 0v16" fill="none" ${S} stroke-width="9"/>
    <path d="M86 66V50a30 30 0 0 1 60 0v16" fill="none" stroke="#fff" stroke-width="4"/>
    <rect x="66" y="62" width="100" height="74" rx="12" fill="#ffe14d" ${S}/>
    <circle cx="116" cy="94" r="10" fill="#0a0a0a"/><path d="M116 98v16" ${S} stroke-width="6"/>
    <g transform="rotate(-28 200 70)"><circle cx="200" cy="40" r="14" fill="#9be8a6" ${S}/><circle cx="200" cy="40" r="5" fill="#fff" ${S} stroke-width="1.5"/><path d="M200 54v52M200 82h12M200 96h9" fill="none" ${S} stroke-width="5"/></g>
    <path d="M30 40l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#fff" ${S} stroke-width="1.8"/>`,
  images: `
    <g transform="rotate(8 150 76)">${sh(92, 28, 104, 86)}<rect x="92" y="28" width="104" height="86" rx="8" fill="#9be8ff" ${S}/></g>
    <g transform="rotate(-6 100 80)">${sh(34, 34, 118, 94)}<rect x="34" y="34" width="118" height="94" rx="8" fill="#fff" ${S}/>
    <rect x="44" y="44" width="98" height="64" rx="4" fill="#9be8ff" ${S} stroke-width="2"/>
    <circle cx="116" cy="62" r="9" fill="#ffe14d" ${S} stroke-width="2"/>
    <path d="M44 108l26-32 20 22 14-14 38 24z" fill="#9be8a6" ${S} stroke-width="2"/></g>
    <path d="M214 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffe14d" ${S} stroke-width="1.8"/>`,
  pdf: `
    <g transform="rotate(8 150 80)">${sh(98, 24, 92, 112)}<path d="M98 32a8 8 0 0 1 8-8h58l26 26v78a8 8 0 0 1-8 8h-76a8 8 0 0 1-8-8z" fill="#9be8ff" ${S}/></g>
    <g transform="rotate(-5 90 80)">${sh(44, 24, 92, 112)}<path d="M44 32a8 8 0 0 1 8-8h58l26 26v78a8 8 0 0 1-8 8H52a8 8 0 0 1-8-8z" fill="#fff" ${S}/>
    <path d="M110 24v26h26" fill="#c9b8ff" ${S}/>
    <rect x="56" y="64" width="52" height="22" rx="4" fill="#ff7a8a" ${S} stroke-width="2"/>
    <text x="62" y="81" font-family="IBM Plex Mono, monospace" font-weight="800" font-size="14" fill="#0a0a0a">PDF</text>
    <rect x="56" y="98" width="68" height="6" rx="3" fill="#0a0a0a" opacity=".85"/><rect x="56" y="110" width="50" height="6" rx="3" fill="#0a0a0a" opacity=".85"/></g>`,
  data: `
    ${sh(24, 28, 130, 96)}
    <rect x="24" y="28" width="130" height="96" rx="8" fill="#fff" ${S}/>
    <path d="M24 36a8 8 0 0 1 8-8h114a8 8 0 0 1 8 8v16H24z" fill="#ffb36b" ${S}/>
    <path d="M24 76h130M24 100h130M68 52v72M112 52v72" fill="none" ${S} stroke-width="2"/>
    ${sh(168, 70, 48, 56, 6)}<rect x="168" y="70" width="48" height="56" rx="6" fill="#fff" ${S}/>
    <rect x="176" y="100" width="8" height="18" fill="#9be8a6" ${S} stroke-width="2"/><rect x="189" y="88" width="8" height="30" fill="#ffb36b" ${S} stroke-width="2"/><rect x="202" y="78" width="8" height="40" fill="#c9b8ff" ${S} stroke-width="2"/>`,
  design: `
    <g transform="rotate(-16 70 90)">${sh(40, 40, 36, 86, 6)}<rect x="40" y="40" width="36" height="86" rx="6" fill="#ffb3c7" ${S}/></g>
    <g transform="rotate(0 100 90)">${sh(78, 32, 36, 94, 6)}<rect x="78" y="32" width="36" height="94" rx="6" fill="#ffe14d" ${S}/></g>
    <g transform="rotate(16 150 90)">${sh(116, 40, 36, 86, 6)}<rect x="116" y="40" width="36" height="86" rx="6" fill="#9be8ff" ${S}/></g>
    <circle cx="190" cy="52" r="26" fill="#fff" ${S}/><circle cx="180" cy="46" r="6" fill="#ff7a8a" ${S} stroke-width="2"/><circle cx="196" cy="42" r="6" fill="#7ee08f" ${S} stroke-width="2"/><circle cx="202" cy="58" r="6" fill="#7c5cf0" ${S} stroke-width="2"/><circle cx="184" cy="62" r="7" fill="#f5f0ff" ${S} stroke-width="2"/>`,
  files: `
    ${sh(24, 44, 150, 88, 10)}
    <path d="M24 56a10 10 0 0 1 10-10h38l12 14h80a10 10 0 0 1 10 10v50a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10z" fill="#ffe14d" ${S}/>
    <g transform="rotate(8 150 50)"><rect x="104" y="22" width="52" height="56" rx="6" fill="#fff" ${S}/><path d="M114 38h32M114 48h32M114 58h20" fill="none" ${S} stroke-width="2.5"/></g>
    <rect x="24" y="72" width="160" height="60" rx="10" fill="#ffe14d" ${S}/>
    ${sh(176, 78, 44, 44, 6)}<rect x="176" y="78" width="44" height="44" rx="6" fill="#c9b8ff" ${S}/>
    <path d="M198 78v44M198 88h8M190 96h8M198 104h8M190 112h8" fill="none" ${S} stroke-width="2.5"/>`,
  utilities: `
    <circle cx="86" cy="84" r="46" fill="#9be8ff" ${S}/>
    <circle cx="86" cy="84" r="46" fill="none" stroke="#0a0a0a" stroke-width="2.5" stroke-dasharray="10 8" transform="rotate(10 86 84)" opacity="0"/>
    <path d="M86 30l7 10 12-3 3 12 12 3-3 12 10 7-10 7 3 12-12 3-3 12-12-3-7 10-7-10-12 3-3-12-12-3 3-12-10-7 10-7-3-12 12-3 3-12 12 3z" fill="#9be8ff" ${S}/>
    <circle cx="86" cy="84" r="16" fill="#fff" ${S}/>
    <g transform="rotate(40 176 80)">${sh(168, 30, 16, 100, 8)}<rect x="168" y="42" width="16" height="92" rx="8" fill="#ffe14d" ${S}/><path d="M158 24a22 22 0 0 0 10 20h16a22 22 0 0 0 10-20l-10 8h-16z" fill="#ffe14d" ${S}/></g>`,
  business: `
    ${sh(36, 20, 108, 118)}
    <rect x="36" y="20" width="108" height="118" rx="8" fill="#fff" ${S}/>
    <rect x="48" y="32" width="46" height="10" rx="3" fill="#c9b8ff" ${S} stroke-width="2"/>
    <path d="M48 58h84M48 72h84M48 86h60" fill="none" ${S} stroke-width="2.5"/>
    <rect x="48" y="102" width="84" height="22" rx="4" fill="#ffe14d" ${S} stroke-width="2"/>
    <text x="56" y="118" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="800" font-size="12" fill="#0a0a0a">TOTAL $120</text>
    <circle cx="190" cy="92" r="30" fill="#ffe14d" ${S}/><circle cx="190" cy="92" r="22" fill="none" ${S} stroke-width="2"/>
    <text x="180" y="104" font-family="Plus Jakarta Sans, Inter, sans-serif" font-weight="800" font-size="32" fill="#0a0a0a">$</text>
    <path d="M176 50l14-16 12 10 14-18" fill="none" ${S} stroke-width="4" stroke="#1f9d55"/><path d="M204 22h12v12" fill="none" stroke="#1f9d55" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  social: `
    ${sh(24, 26, 120, 64, 16)}
    <path d="M40 26h88a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H80l-24 20v-20H40a16 16 0 0 1-16-16V42a16 16 0 0 1 16-16z" fill="#9be8a6" ${S}/>
    <rect x="42" y="42" width="78" height="7" rx="3.5" fill="#fff" ${S} stroke-width="1.5"/><rect x="42" y="58" width="52" height="7" rx="3.5" fill="#fff" ${S} stroke-width="1.5"/>
    <g transform="rotate(8 180 100)">${sh(150, 70, 66, 52, 14)}<rect x="150" y="70" width="66" height="52" rx="14" fill="#ffb3c7" ${S}/>
    <path d="M183 106c-14-9-18-14-18-21a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 7-4 12-18 21z" fill="#ff4d6d" ${S} stroke-width="2.2"/></g>
    <circle cx="208" cy="44" r="12" fill="#ffe14d" ${S}/><path d="M203 44h10M208 39v10" ${S} stroke-width="2.5"/>`,
  media: `
    ${sh(24, 24, 160, 100, 12)}
    <rect x="24" y="24" width="160" height="100" rx="12" fill="#ffb36b" ${S}/>
    <rect x="34" y="34" width="140" height="80" rx="6" fill="#fff" ${S} stroke-width="2"/>
    <path d="M88 52l36 22-36 22z" fill="#7c5cf0" ${S}/>
    <path d="M70 142h72" ${S} stroke-width="5"/>
    <g ${S} stroke-width="5"><path d="M200 70v30M212 56v58M224 78v14" fill="none"/></g>
    <circle cx="48" cy="100" r="4" fill="#ff7a8a"/>`,
};
