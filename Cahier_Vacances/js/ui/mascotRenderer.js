export const MASCOT_SPECIES = [
  { id: 'fox', name: 'Milo le Renard', icon: '🦊' },
  { id: 'owl', name: 'Plume la Chouette', icon: '🦉' },
  { id: 'chameleon', name: 'Léo le Caméléon', icon: '🦎' }
];

export function getMascotForGrade(state, grade) {
  const defaults = { ce2: 'owl', cm1: 'chameleon', cm2: 'fox' };
  const targetGrade = grade || state?.activeGrade || 'cm2';
  return state?.mascot?.byGrade?.[targetGrade] || defaults[targetGrade] || 'fox';
}

export function getMascotInfo(speciesId) {
  return MASCOT_SPECIES.find((m) => m.id === speciesId) || MASCOT_SPECIES[0];
}

/**
 * Génère le SVG modulaire de la mascotte (Renard, Chouette ou Caméléon) avec ses accessoires équipés.
 */
export function renderMascotSvg(equipped = {}, size = 140, species = 'fox') {
  const { hat = 'none', glasses = 'none', neck = 'none', bg = 'meadow' } = equipped;
  const info = getMascotInfo(species);

  const bgLayer = {
    meadow: `
      <rect width="160" height="160" rx="28" fill="#d8f5e5"/>
      <ellipse cx="80" cy="146" rx="70" ry="20" fill="#8ad6a7"/>
      <circle cx="130" cy="28" r="14" fill="#ffd447"/>
    `,
    beach: `
      <rect width="160" height="160" rx="28" fill="#cbeeff"/>
      <rect y="105" width="160" height="25" fill="#4cb8e8"/>
      <ellipse cx="80" cy="148" rx="76" ry="22" fill="#ffe099"/>
      <circle cx="30" cy="28" r="14" fill="#ffb703"/>
    `,
    space: `
      <rect width="160" height="160" rx="28" fill="#1e1b4b"/>
      <circle cx="28" cy="30" r="2" fill="#fff"/>
      <circle cx="132" cy="40" r="2.5" fill="#fde047"/>
      <circle cx="48" cy="60" r="1.5" fill="#fff"/>
      <circle cx="120" cy="22" r="2" fill="#fff"/>
      <circle cx="136" cy="120" r="16" fill="#6366f1" opacity="0.45"/>
    `
  }[bg] || '';

  const neckLayer = {
    scarf: `
      <path d="M48 118 Q80 134 112 118 L108 134 Q80 146 52 134 Z" fill="#20a497"/>
      <path d="M92 126 L108 148 L95 152 L84 130 Z" fill="#168277"/>
    `,
    medal: `
      <path d="M56 118 L80 140 L104 118" fill="none" stroke="#3b82f6" stroke-width="6" stroke-linecap="round"/>
      <circle cx="80" cy="142" r="10" fill="#f5b700" stroke="#b45309" stroke-width="2"/>
      <text x="80" y="146" text-anchor="middle" font-size="11" font-weight="bold" fill="#78350f">★</text>
    `
  }[neck] || '';

  const glassesLayer = {
    glasses_sun: `
      <rect x="47" y="66" width="26" height="16" rx="5" fill="#1f2937" stroke="#111827" stroke-width="2"/>
      <rect x="87" y="66" width="26" height="16" rx="5" fill="#1f2937" stroke="#111827" stroke-width="2"/>
      <line x1="73" y1="73" x2="87" y2="73" stroke="#111827" stroke-width="3"/>
    `,
    glasses_smart: `
      <circle cx="60" cy="74" r="12" fill="rgba(255,255,255,0.25)" stroke="#4f46e5" stroke-width="3"/>
      <circle cx="100" cy="74" r="12" fill="rgba(255,255,255,0.25)" stroke="#4f46e5" stroke-width="3"/>
      <line x1="72" y1="74" x2="88" y2="74" stroke="#4f46e5" stroke-width="3"/>
    `
  }[glasses] || '';

  const hatLayer = {
    cap: `
      <path d="M46 46 Q80 20 114 46 Z" fill="#3b82f6"/>
      <path d="M46 46 L128 46 Q124 54 108 52 L46 48 Z" fill="#1d4ed8"/>
    `,
    explorer: `
      <ellipse cx="80" cy="45" rx="46" ry="9" fill="#a16207"/>
      <path d="M52 44 L58 20 Q80 14 102 20 L108 44 Z" fill="#ca8a04"/>
      <rect x="55" y="37" width="50" height="5" fill="#713f12"/>
    `,
    crown: `
      <path d="M52 44 L50 20 L66 32 L80 14 L94 32 L110 20 L108 44 Z" fill="#f5b700" stroke="#b45309" stroke-width="2"/>
      <circle cx="80" cy="34" r="3.5" fill="#ef4444"/>
      <circle cx="63" cy="36" r="2.5" fill="#3b82f6"/>
      <circle cx="97" cy="36" r="2.5" fill="#22c55e"/>
    `
  }[hat] || '';

  const bodyLayers = {
    fox: `
      <path d="M48 156 C48 106, 112 106, 112 156 Z" fill="#ff7a24"/>
      <ellipse cx="80" cy="140" rx="18" ry="18" fill="#fff5eb"/>
      <polygon points="42,58 34,20 66,42" fill="#ff7a24"/>
      <polygon points="44,52 39,28 59,43" fill="#ffe1c4"/>
      <polygon points="118,58 126,20 94,42" fill="#ff7a24"/>
      <polygon points="116,52 121,28 101,43" fill="#ffe1c4"/>
      <ellipse cx="80" cy="78" rx="42" ry="36" fill="#ff7a24"/>
      <path d="M40 82 Q58 76 80 96 Q102 76 120 82 Q116 112 80 114 Q44 112 40 82 Z" fill="#fff5eb"/>
      <circle cx="61" cy="74" r="5" fill="#262338"/>
      <circle cx="99" cy="74" r="5" fill="#262338"/>
      <circle cx="62.5" cy="72.5" r="1.6" fill="#fff"/>
      <circle cx="100.5" cy="72.5" r="1.6" fill="#fff"/>
      <polygon points="74,92 86,92 80,99" fill="#262338"/>
      <path d="M72 103 Q80 109 88 103" fill="none" stroke="#262338" stroke-width="2.5" stroke-linecap="round"/>
    `,
    owl: `
      <ellipse cx="80" cy="134" rx="34" ry="26" fill="#7c5cbf"/>
      <ellipse cx="80" cy="138" rx="20" ry="18" fill="#f3e8ff"/>
      <path d="M42 128 Q34 140 48 148" fill="#6b46c1"/>
      <path d="M118 128 Q126 140 112 148" fill="#6b46c1"/>
      <polygon points="46,52 38,24 66,42" fill="#6b46c1"/>
      <polygon points="114,52 122,24 94,42" fill="#6b46c1"/>
      <ellipse cx="80" cy="78" rx="41" ry="37" fill="#7c5cbf"/>
      <circle cx="61" cy="74" r="16" fill="#fff"/>
      <circle cx="99" cy="74" r="16" fill="#fff"/>
      <circle cx="62" cy="74" r="6" fill="#262338"/>
      <circle cx="98" cy="74" r="6" fill="#262338"/>
      <circle cx="64" cy="72" r="2" fill="#fff"/>
      <circle cx="100" cy="72" r="2" fill="#fff"/>
      <polygon points="74,84 86,84 80,96" fill="#f59e0b"/>
      <path d="M72 102 Q80 107 88 102" fill="none" stroke="#f3e8ff" stroke-width="2.5" stroke-linecap="round"/>
    `,
    chameleon: `
      <path d="M112 144 Q138 140 132 120 Q126 108 116 118" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round"/>
      <path d="M48 156 C48 108, 112 108, 112 156 Z" fill="#10b981"/>
      <ellipse cx="80" cy="142" rx="18" ry="16" fill="#d1fae5"/>
      <path d="M56 44 Q80 26 104 44 L96 52 L64 52 Z" fill="#059669"/>
      <ellipse cx="80" cy="78" rx="42" ry="35" fill="#10b981"/>
      <ellipse cx="80" cy="96" rx="28" ry="14" fill="#a7f3d0"/>
      <circle cx="58" cy="74" r="12" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>
      <circle cx="102" cy="74" r="12" fill="#ecfdf5" stroke="#059669" stroke-width="3"/>
      <circle cx="59" cy="74" r="5" fill="#262338"/>
      <circle cx="101" cy="74" r="5" fill="#262338"/>
      <circle cx="60.5" cy="72.5" r="1.6" fill="#fff"/>
      <circle cx="102.5" cy="72.5" r="1.6" fill="#fff"/>
      <path d="M68 98 Q80 108 92 98" fill="none" stroke="#065f46" stroke-width="3" stroke-linecap="round"/>
    `
  }[species] || '';

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 160 160" role="img" aria-label="${info.name}">
      ${bgLayer}
      ${bodyLayers}
      ${neckLayer}
      ${glassesLayer}
      ${hatLayer}
    </svg>
  `;
}
