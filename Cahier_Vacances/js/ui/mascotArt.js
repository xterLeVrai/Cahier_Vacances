/** Dessins SVG ajoutés : compagnons, accessoires et décors (repère 160 × 160, yeux en 61/99 × 74). */
const circle = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const oval = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
const shape = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, color, width = 3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect = (x, y, w, h, fill, rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;

const eyes = () => [61, 99].map((x) => circle(x, 74, 5, '#262338') + circle(x + 1.5, 72.5, 1.6, '#fff')).join('');
const body = (color, belly) => shape('M48 156 C48 106, 112 106, 112 156 Z', color) + oval(80, 142, 18, 17, belly);
const head = (color) => oval(80, 79, 42, 36, color);
const pointed = (color, inner) => shape('M42 58 L36 22 L68 43 Z M118 58 L124 22 L92 43 Z', color) + shape('M45 52 L41 31 L60 43 Z M115 52 L119 31 L100 43 Z', inner);
const round = (color, inner, r = 15) => [48, 112].map((x) => circle(x, 48, r, color) + circle(x, 48, r / 2, inner)).join('');
const muzzle = (fill, nose) => oval(80, 96, 22, 15, fill) + oval(80, 90, 6.5, 4.5, nose) + line('M80 94 L80 100 M72 101 Q76 106 80 100 Q84 106 88 101', nose, 2.4);
const whiskers = line('M58 92 L36 88 M58 98 L38 101 M102 92 L124 88 M102 98 L122 101', '#57534e', 1.5);

export const SPECIES_ART = {
  squirrel: `
    <path d="M104 152 C150 156 162 112 146 84 C134 62 142 46 154 42 C132 26 106 44 112 72 C118 98 130 112 106 128 Z" fill="#c2561f"/>
    <path d="M114 142 C140 140 148 112 135 88 C126 70 130 56 138 48 C124 46 116 60 122 78 C130 100 138 118 114 132 Z" fill="#e8823c"/>
    <path d="M50 156 C50 108 110 108 110 156 Z" fill="#d9661f"/>
    <ellipse cx="80" cy="142" rx="18" ry="17" fill="#ffead2"/>
    <polygon points="43,58 39,20 68,44" fill="#d9661f"/>
    <polygon points="117,58 121,20 92,44" fill="#d9661f"/>
    <path d="M39 22 L32 8 M39 22 L40 6 M39 22 L48 10 M121 22 L128 8 M121 22 L120 6 M121 22 L112 10" stroke="#a84516" stroke-width="4" stroke-linecap="round"/>
    <polygon points="47,48 44,29 60,43" fill="#ffd9b0"/>
    <polygon points="113,48 116,29 100,43" fill="#ffd9b0"/>
    <ellipse cx="80" cy="79" rx="41" ry="36" fill="#df6d24"/>
    <path d="M42 86 Q60 80 80 94 Q100 80 118 86 Q112 114 80 115 Q48 114 42 86 Z" fill="#ffead2"/>
    <circle cx="61" cy="74" r="5.5" fill="#262338"/>
    <circle cx="99" cy="74" r="5.5" fill="#262338"/>
    <circle cx="62.8" cy="72.2" r="1.8" fill="#fff"/>
    <circle cx="100.8" cy="72.2" r="1.8" fill="#fff"/>
    <ellipse cx="50" cy="89" rx="6.5" ry="4.5" fill="#ff9d8a" opacity="0.6"/>
    <ellipse cx="110" cy="89" rx="6.5" ry="4.5" fill="#ff9d8a" opacity="0.6"/>
    <ellipse cx="80" cy="91" rx="6" ry="4" fill="#4a2414"/>
    <path d="M80 95 L80 99 M80 99 Q75 104 71 100 M80 99 Q85 104 89 100" fill="none" stroke="#7a3a1c" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="75" y="101.5" width="4.6" height="6.5" rx="1.2" fill="#fff" stroke="#d9b08c" stroke-width="0.8"/>
    <rect x="80.4" y="101.5" width="4.6" height="6.5" rx="1.2" fill="#fff" stroke="#d9b08c" stroke-width="0.8"/>
    <ellipse cx="80" cy="141" rx="11" ry="12" fill="#c98a3d"/>
    <path d="M67 137 Q80 122 93 137 Z" fill="#7b4a23"/>
    <path d="M80 129 L82 123" stroke="#7b4a23" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="68" cy="143" rx="6" ry="5" fill="#d9661f"/>
    <ellipse cx="92" cy="143" rx="6" ry="5" fill="#d9661f"/>
  `,
  cat: body('#9ca3af', '#f3f4f6') + pointed('#9ca3af', '#f9a8d4') + head('#9ca3af') + line('M72 46 L74 56 M80 44 L80 56 M88 46 L86 56', '#6b7280') + eyes() + muzzle('#f3f4f6', '#db2777') + whiskers,
  hen: body('#fafaf9', '#fef3c7') + shape('M66 46 Q62 24 74 34 Q78 16 86 34 Q98 26 94 46 Z', '#ef4444') + head('#fafaf9') + eyes() + shape('M69 87 L91 87 L80 102 Z', '#f59e0b') + oval(80, 107, 6, 9, '#ef4444') + oval(52, 89, 6, 4, '#fca5a5'),
  hedgehog: shape('M22 120 L30 92 L18 84 L36 72 L28 52 L50 52 L50 32 L68 44 L80 24 L92 44 L110 32 L110 52 L132 52 L124 72 L142 84 L130 92 L138 120 Z', '#78583c') + body('#d6b48c', '#f5e6d3') + head('#e7cba5') + eyes() + muzzle('#f5e6d3', '#3f2a1a'),
  dog: body('#d69e62', '#fdebd0') + head('#d69e62') + oval(42, 72, 12, 27, '#8a5a32', 'transform="rotate(16 42 72)"') + oval(118, 72, 12, 27, '#8a5a32', 'transform="rotate(-16 118 72)"') + eyes() + muzzle('#fdebd0', '#3b2314') + oval(80, 110, 5, 6, '#fb7185'),
  frog: body('#65a30d', '#ecfccb') + head('#84cc16') + [61, 99].map((x) => circle(x, 66, 18, '#84cc16') + circle(x, 72, 11, '#fff')).join('') + eyes() + line('M54 94 Q80 116 106 94', '#3f6212', 3.5) + oval(48, 94, 6, 4, '#fda4af') + oval(112, 94, 6, 4, '#fda4af'),
  penguin: body('#1e293b', '#f8fafc') + head('#1e293b') + shape('M80 68 Q66 54 52 68 Q42 90 62 106 Q80 116 98 106 Q118 90 108 68 Q94 54 80 68 Z', '#f8fafc') + eyes() + shape('M70 88 L90 88 L80 100 Z', '#f97316'),
  koala: body('#94a3b8', '#e2e8f0') + round('#94a3b8', '#f1f5f9', 22) + head('#a8b5c7') + eyes() + oval(80, 90, 11, 15, '#334155') + line('M70 108 Q80 113 90 108', '#334155', 2.5),
  panda: body('#27272a', '#fafafa') + round('#27272a', '#3f3f46') + head('#fafafa') + oval(60, 75, 13, 15, '#27272a', 'transform="rotate(28 60 75)"') + oval(100, 75, 13, 15, '#27272a', 'transform="rotate(-28 100 75)"') + [61, 99].map((x) => circle(x, 74, 6, '#fff') + circle(x, 74, 3.5, '#111')).join('') + muzzle('#fff', '#27272a'),
  tiger: body('#f59e0b', '#fff7ed') + round('#f59e0b', '#fff7ed') + head('#f59e0b') + line('M70 46 L72 58 M80 43 L80 58 M90 46 L88 58 M39 74 L50 76 M39 86 L51 86 M121 74 L110 76 M121 86 L109 86', '#292524', 4) + eyes() + muzzle('#fff7ed', '#292524') + whiskers,
  lion: body('#eab308', '#fef9c3') + Array.from({ length: 14 }, (_, i) => circle(Math.round(80 + 45 * Math.cos(i * Math.PI / 7)), Math.round(78 + 41 * Math.sin(i * Math.PI / 7)), 13, '#b45309')).join('') + head('#facc15') + eyes() + muzzle('#fef9c3', '#713f12') + whiskers,
  unicorn: body('#f5f3ff', '#fce7f3') + pointed('#f5f3ff', '#f9a8d4') + head('#f5f3ff') + shape('M80 4 L71 46 L89 46 Z', '#fbbf24') + line('M75 34 L86 30 M73 42 L88 38', '#d97706', 2) + shape('M50 52 Q28 70 36 104 Q42 80 56 72 Z', '#f472b6') + shape('M56 48 Q40 52 40 72 Q50 58 66 54 Z', '#a78bfa') + eyes() + oval(80, 97, 22, 14, '#fce7f3') + oval(72, 96, 2.5, 4, '#9d174d') + oval(88, 96, 2.5, 4, '#9d174d') + line('M72 106 Q80 111 88 106', '#9d174d', 2.4),
  dragon: shape('M50 120 L14 92 L24 118 L12 122 L48 142 Z M110 120 L146 92 L136 118 L148 122 L112 142 Z', '#f97316') + body('#16a34a', '#fde68a') + shape('M50 56 L44 24 L66 44 Z M110 56 L116 24 L94 44 Z', '#fde68a') + shape('M68 46 L74 32 L80 46 L86 32 L92 46 Z', '#f97316') + head('#22c55e') + eyes() + oval(80, 97, 24, 14, '#86efac') + circle(72, 94, 3, '#14532d') + circle(88, 94, 3, '#14532d') + line('M66 104 Q80 112 94 104', '#14532d') + shape('M70 107 L74 114 L78 108 Z M82 108 L86 114 L90 107 Z', '#fff')
};

export const HAT_ART = {
  bike_helmet: shape('M40 50 Q44 14 80 14 Q116 14 120 50 Z', '#ef4444') + line('M62 20 L56 42 M80 17 L80 42 M98 20 L104 42', '#fff', 5) + rect(40, 46, 80, 7, '#991b1b', 3),
  laurel: [...Array(6)].map((_, i) => oval(46 + i * 4, 52 - i * 5, 4, 9, '#65a30d', `transform="rotate(${35 + i * 6} ${46 + i * 4} ${52 - i * 5})"`) + oval(114 - i * 4, 52 - i * 5, 4, 9, '#65a30d', `transform="rotate(${-35 - i * 6} ${114 - i * 4} ${52 - i * 5})"`)).join(''),
  astro: line('M62 46 L50 14 M98 46 L110 14', '#64748b', 4) + circle(50, 13, 8, '#22d3ee') + circle(110, 13, 8, '#f472b6') + line('M50 48 Q80 36 110 48', '#64748b', 6),
  beanie: shape('M44 52 Q48 18 80 18 Q112 18 116 52 Z', '#0ea5e9') + rect(42, 45, 76, 11, '#0369a1', 5) + circle(80, 15, 10, '#f8fafc'),
  ribbon: shape('M80 40 L52 22 Q46 40 54 52 Z M80 40 L108 22 Q114 40 106 52 Z', '#ec4899') + circle(80, 40, 8, '#be185d'),
  straw: oval(80, 46, 54, 11, '#fcd34d') + shape('M54 45 Q56 18 80 18 Q104 18 106 45 Z', '#fbbf24') + rect(54, 35, 52, 8, '#dc2626'),
  chef: circle(64, 24, 16, '#fff') + circle(96, 24, 16, '#fff') + circle(80, 17, 18, '#fff') + rect(58, 28, 44, 22, '#fff', 3, 'stroke="#cbd5e1" stroke-width="2"'),
  headphones: line('M38 72 Q34 22 80 24 Q126 22 122 72', '#334155', 7) + rect(30, 60, 15, 28, '#ef4444', 7) + rect(115, 60, 15, 28, '#ef4444', 7),
  pirate: shape('M36 50 Q42 20 80 16 Q118 20 124 50 Q80 38 36 50 Z', '#18181b') + circle(80, 30, 7, '#fff') + line('M70 40 L90 32 M70 32 L90 40', '#fff', 2.5),
  viking: shape('M46 50 Q48 20 80 20 Q112 20 114 50 Z', '#94a3b8') + rect(44, 44, 72, 9, '#64748b', 3) + shape('M48 42 Q22 36 28 10 Q36 28 54 30 Z M112 42 Q138 36 132 10 Q124 28 106 30 Z', '#fef3c7'),
  top_hat: rect(56, 4, 48, 42, '#1f2937', 4) + rect(56, 32, 48, 8, '#7c3aed') + oval(80, 46, 42, 7, '#111827')
};

const lenses = (stroke, fill, r = 12) => [60, 100].map((x) => circle(x, 74, r, fill, `stroke="${stroke}" stroke-width="3.5"`)).join('') + line('M72 74 Q80 68 88 74', stroke, 3);
export const GLASSES_ART = {
  glasses_gold: lenses('#eab308', 'rgba(254,240,138,0.4)'),
  glasses_red: lenses('#dc2626', 'rgba(255,255,255,0.25)'),
  swim_goggles: line('M38 70 L49 73 M122 70 L111 73', '#0f172a', 4) + lenses('#0284c7', 'rgba(125,211,252,0.55)', 11),
  glasses_3d: rect(45, 65, 29, 18, 'rgba(239,68,68,0.7)', 3, 'stroke="#f8fafc" stroke-width="3"') + rect(86, 65, 29, 18, 'rgba(34,211,238,0.7)', 3, 'stroke="#f8fafc" stroke-width="3"') + line('M74 72 L86 72', '#f8fafc', 4),
  monocle: circle(100, 74, 14, 'rgba(255,255,255,0.3)', 'stroke="#a16207" stroke-width="3.5"') + line('M112 82 Q122 104 108 122', '#a16207', 2),
  hero_mask: shape('M38 70 Q60 52 80 68 Q100 52 122 70 Q114 92 94 86 Q80 74 66 86 Q46 92 38 70 Z M61 67 a8 7 0 1 0 0.1 0 Z M99 67 a8 7 0 1 0 0.1 0 Z', '#1d4ed8', 'fill-rule="evenodd"'),
  ski_goggles: rect(40, 61, 80, 26, '#f97316', 13) + rect(46, 65, 68, 18, '#22d3ee', 9) + line('M54 70 L68 68', '#fff', 3)
};

export const NECK_ART = {
  trophy_chain: line('M54 116 Q80 142 106 116', '#eab308', 5) + circle(80, 138, 13, '#facc15', 'stroke="#a16207" stroke-width="3"') + shape('M74 132 h12 q0 9 -6 9 q-6 0 -6 -9 M78 141 h4 v4 h-4 Z', '#713f12'),
  tie: shape('M72 114 L88 114 L84 122 L90 146 L80 156 L70 146 L76 122 Z', '#2563eb') + line('M74 134 L87 130 M76 146 L88 140', '#bfdbfe', 3),
  bandana: shape('M50 114 Q80 126 110 114 L80 150 Z', '#dc2626') + circle(70, 124, 2.5, '#fff') + circle(88, 126, 2.5, '#fff') + circle(80, 138, 2.5, '#fff'),
  bell: line('M52 116 Q80 130 108 116', '#dc2626', 7) + circle(80, 134, 10, '#fbbf24', 'stroke="#b45309" stroke-width="2"') + line('M71 134 L89 134 M80 136 L80 142', '#78350f', 2),
  lei: [[53, 117], [62, 126], [73, 132], [87, 132], [98, 126], [107, 117]].map(([x, y], i) => circle(x, y, 8, ['#f472b6', '#facc15', '#fb923c'][i % 3]) + circle(x, y, 2.5, '#fff')).join(''),
  whistle: line('M56 114 L76 138 L104 114', '#16a34a', 3) + rect(70, 136, 22, 11, '#94a3b8', 4) + circle(74, 145, 8, '#cbd5e1') + circle(74, 145, 2.5, '#475569'),
  cape: line('M54 118 Q80 130 106 118', '#b91c1c', 6) + circle(80, 124, 6, '#facc15')
};

/** La cape passe derrière le corps. */
export const BACK_ART = { cape: shape('M52 112 Q22 130 14 160 L146 160 Q138 130 108 112 Z', '#dc2626') };

const sky = (color) => rect(0, 0, 160, 160, color, 28);
const ground = (color, y = 128) => shape(`M0 ${y} Q40 ${y - 12} 80 ${y} T160 ${y - 4} L160 160 L0 160 Z`, color);
const dots = (list, color) => list.map(([x, y, r]) => circle(x, y, r, color)).join('');
export const BG_ART = {
  podium: sky('#fef3c7') + rect(4, 112, 46, 48, '#cbd5e1') + rect(110, 122, 46, 38, '#d97706') + rect(44, 136, 72, 24, '#facc15') + dots([[24, 30, 4], [136, 24, 5], [120, 56, 3], [36, 66, 3]], '#f59e0b'),
  garden: sky('#d9f2ff') + circle(132, 28, 13, '#ffd447') + ground('#a16207', 122) + [16, 34, 126, 144].map((x) => shape(`M${x - 6} 126 L${x + 6} 126 L${x} 146 Z`, '#f97316') + line(`M${x} 126 L${x - 6} 112 M${x} 126 L${x + 6} 112 M${x} 126 L${x} 110`, '#16a34a')).join(''),
  camping: sky('#27306b') + circle(128, 28, 12, '#fef9c3') + dots([[24, 24, 2], [56, 16, 1.6], [100, 44, 2], [18, 62, 1.6]], '#fff') + ground('#15803d') + shape('M6 138 L34 84 L62 138 Z', '#f97316') + shape('M28 138 L34 108 L42 138 Z', '#7c2d12') + shape('M128 140 q-12 -12 0 -26 q2 10 10 14 q4 12 -10 12 Z', '#fbbf24'),
  henhouse: sky('#cdeefd') + ground('#8ac96a') + rect(8, 78, 44, 56, '#b45309') + shape('M4 80 L30 52 L56 80 Z', '#7c2d12') + circle(30, 100, 10, '#3f1d0b') + oval(132, 130, 14, 11, '#fff') + circle(122, 118, 7, '#fff') + shape('M115 119 L108 121 L116 123 Z', '#f59e0b') + circle(123, 111, 3, '#ef4444') + oval(104, 144, 5, 6.5, '#fde9c8'),
  desert: sky('#ffd9a0') + circle(130, 30, 16, '#f97316') + ground('#f4c063', 116) + ground('#e9a845', 140) + [[24, 80], [138, 92]].map(([x, y]) => rect(x - 6, y, 12, 56, '#15803d', 6) + line(`M${x - 4} ${y + 30} h-10 v-14 M${x + 4} ${y + 22} h10 v-12`, '#15803d', 7)).join(''),
  snow: sky('#bfe3fb') + shape('M0 122 L30 92 L52 122 Z M112 122 L136 84 L160 122 Z', '#f8fafc') + rect(0, 120, 160, 40, '#e0f2fe') + line('M10 142 h40 M106 148 h40', '#7dd3fc') + dots([[20, 24, 3], [50, 48, 2], [110, 20, 3], [140, 52, 2.5], [86, 12, 2], [16, 72, 2]], '#fff'),
  city: sky('#1e1b4b') + circle(132, 24, 10, '#fef9c3') + [[2, 70], [28, 94], [110, 60], [136, 88]].map(([x, y]) => rect(x, y, 22, 160 - y, '#475569') + [0, 1, 2].map((i) => rect(x + 4, y + 8 + i * 16, 5, 7, '#fde047') + rect(x + 13, y + 8 + i * 16, 5, 7, '#fde047')).join('')).join('') + rect(0, 146, 160, 14, '#111827'),
  stadium: sky('#bae6fd') + rect(0, 66, 160, 40, '#94a3b8') + dots([...Array(20)].map((_, i) => [8 + i * 8, i % 2 ? 78 : 92, 3.5]), '#f472b6') + rect(0, 104, 160, 56, '#22c55e') + line('M0 122 H160 M80 104 V160', '#fff', 2) + circle(134, 138, 10, '#fff', 'stroke="#111" stroke-width="2"') + circle(134, 138, 3, '#111'),
  volcano: sky('#fed7aa') + shape('M-10 140 L44 66 L66 66 L120 140 Z', '#78350f') + shape('M44 66 L66 66 L62 84 L55 74 L50 92 Z', '#ef4444') + dots([[52, 50, 9], [66, 36, 11], [86, 26, 13]], '#d6d3d1') + ground('#65a30d', 134),
  moon: sky('#0b1026') + dots([[20, 20, 2], [58, 34, 1.5], [96, 14, 2], [144, 66, 1.6], [14, 78, 1.6]], '#fff') + circle(130, 30, 16, '#38bdf8') + shape('M120 24 q10 -6 14 4 q-4 8 -10 4 Z', '#4ade80') + ground('#cbd5e1', 126) + oval(26, 142, 14, 5, '#94a3b8') + oval(132, 148, 18, 6, '#94a3b8') + line('M16 126 V96', '#e2e8f0', 2) + rect(17, 96, 22, 14, '#ef4444')
};
