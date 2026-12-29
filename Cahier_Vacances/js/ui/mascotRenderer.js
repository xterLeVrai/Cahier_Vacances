import { SPECIES } from '../engine/catalog.js';
import { reduceMotion } from './accessState.js';
import { SPECIES_ART, HAT_ART, GLASSES_ART, NECK_ART, BACK_ART, BG_ART } from './mascotArt.js';

export const MASCOT_SPECIES = SPECIES;

// Toucher la mascotte la fait sauter de joie
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', (e) => {
    const svg = e.target.closest?.('.mascot-svg');
    if (!svg || reduceMotion()) return;
    svg.animate([{ translate: '0 0' }, { translate: '0 -18px', rotate: '-7deg' }, { translate: '0 0', rotate: '5deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 600, easing: 'ease-out' });
  });
}

export function getMascotForGrade(state, grade) {
  const defaults = { ce1: 'fox', ce2: 'owl', cm1: 'chameleon', cm2: 'fox', '6e': 'wolf' };
  const targetGrade = grade || state?.activeGrade || 'cm2';
  return state?.mascot?.byGrade?.[targetGrade] || defaults[targetGrade] || 'fox';
}

export function getMascotInfo(speciesId) {
  return MASCOT_SPECIES.find((m) => m.id === speciesId) || MASCOT_SPECIES[0];
}

/**
 * Génère le SVG modulaire de la mascotte (Renard, Chouette, Caméléon, Loup blanc, Lapin, Ours ou Écureuil) avec ses accessoires équipés.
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
    `,
    forest: `
      <rect width="160" height="160" rx="28" fill="#dff5e4"/>
      <circle cx="130" cy="26" r="12" fill="#ffe066"/>
      <polygon points="22,128 42,62 62,128" fill="#2f9e6e"/>
      <polygon points="10,140 30,92 50,140" fill="#3fb883"/>
      <polygon points="108,132 130,68 152,132" fill="#25865d"/>
      <polygon points="94,142 116,96 138,142" fill="#35a475"/>
      <rect y="128" width="160" height="32" fill="#7ccf9c"/>
    `,
    mountain: `
      <rect width="160" height="160" rx="28" fill="#dbeafe"/>
      <circle cx="126" cy="28" r="13" fill="#fde68a"/>
      <polygon points="-6,140 52,44 108,140" fill="#7c8fb3"/>
      <polygon points="30,78 52,44 74,78 60,72 52,82 42,72" fill="#f8fafc"/>
      <polygon points="70,140 120,58 168,140" fill="#64748b"/>
      <polygon points="100,96 120,58 140,96 128,90 120,100 110,90" fill="#ffffff"/>
      <rect y="128" width="160" height="32" fill="#c7d2e8"/>
    `,
    rainbow: `
      <rect width="160" height="160" rx="28" fill="#e0f2fe"/>
      <path d="M8 138 A72 72 0 0 1 152 138" fill="none" stroke="#ef4444" stroke-width="9"/>
      <path d="M19 138 A61 61 0 0 1 141 138" fill="none" stroke="#f97316" stroke-width="8"/>
      <path d="M29 138 A51 51 0 0 1 131 138" fill="none" stroke="#facc15" stroke-width="8"/>
      <path d="M39 138 A41 41 0 0 1 121 138" fill="none" stroke="#4ade80" stroke-width="8"/>
      <path d="M49 138 A31 31 0 0 1 111 138" fill="none" stroke="#60a5fa" stroke-width="8"/>
      <ellipse cx="26" cy="134" rx="20" ry="11" fill="#fff"/>
      <ellipse cx="134" cy="134" rx="20" ry="11" fill="#fff"/>
      <rect y="140" width="160" height="20" fill="#bae6fd"/>
    `,
    party: `
      <rect width="160" height="160" rx="28" fill="#ede9fe"/>
      <path d="M0 16 L160 16" stroke="#c4b5fd" stroke-width="2"/>
      <polygon points="18,16 30,40 42,16" fill="#f472b6"/>
      <polygon points="58,16 70,40 82,16" fill="#fbbf24"/>
      <polygon points="98,16 110,40 122,16" fill="#34d399"/>
      <polygon points="130,16 142,40 154,16" fill="#60a5fa"/>
      <circle cx="32" cy="72" r="4" fill="#f472b6"/>
      <circle cx="128" cy="66" r="4" fill="#fbbf24"/>
      <circle cx="136" cy="96" r="3" fill="#34d399"/>
      <circle cx="24" cy="102" r="3" fill="#60a5fa"/>
      <rect x="60" y="34" width="7" height="14" rx="2" fill="#f472b6" transform="rotate(24 63 41)"/>
      <rect x="100" y="40" width="7" height="14" rx="2" fill="#fbbf24" transform="rotate(-18 103 47)"/>
    `,
    castle: `
      <rect width="160" height="160" rx="28" fill="#d9e8ff"/>
      <circle cx="132" cy="28" r="13" fill="#fde68a"/>
      <path d="M0 126 Q40 104 80 124 T160 118 L160 160 L0 160 Z" fill="#86d39c"/>
      <rect x="48" y="76" width="64" height="62" fill="#c4b5fd"/>
      <rect x="38" y="56" width="24" height="82" fill="#a78bfa"/>
      <rect x="98" y="56" width="24" height="82" fill="#a78bfa"/>
      <polygon points="38,56 50,36 62,56" fill="#7c3aed"/>
      <polygon points="98,56 110,36 122,56" fill="#7c3aed"/>
      <polygon points="70,76 80,60 90,76" fill="#8b5cf6"/>
      <rect x="74" y="104" width="12" height="34" rx="6" fill="#6d28d9"/>
      <rect x="45" y="72" width="8" height="10" rx="2" fill="#fef3c7"/>
      <rect x="107" y="72" width="8" height="10" rx="2" fill="#fef3c7"/>
      <path d="M50 36 L50 22 L62 27 L50 32" fill="#f472b6"/>
      <path d="M110 36 L110 22 L122 27 L110 32" fill="#f472b6"/>
    `,
    underwater: `
      <rect width="160" height="160" rx="28" fill="#b7e9ff"/>
      <rect y="0" width="160" height="76" fill="#8fd8f7"/>
      <path d="M0 116 Q28 102 56 116 T112 116 T168 116 L168 160 L0 160 Z" fill="#59c3e8"/>
      <circle cx="34" cy="42" r="5" fill="rgba(255,255,255,0.65)"/>
      <circle cx="46" cy="28" r="3" fill="rgba(255,255,255,0.65)"/>
      <circle cx="122" cy="52" r="4" fill="rgba(255,255,255,0.65)"/>
      <circle cx="136" cy="34" r="6" fill="rgba(255,255,255,0.55)"/>
      <path d="M18 132 Q22 112 30 132 Q34 116 38 132" fill="none" stroke="#1fa99b" stroke-width="4" stroke-linecap="round"/>
      <path d="M128 132 Q132 114 140 132 Q146 118 150 132" fill="none" stroke="#1fa99b" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="112" cy="86" rx="14" ry="8" fill="#f97316"/>
      <polygon points="126,86 138,78 138,94" fill="#fb923c"/>
      <circle cx="106" cy="84" r="1.8" fill="#1f2937"/>
      <ellipse cx="34" cy="94" rx="10" ry="6" fill="#fbbf24"/>
      <polygon points="24,94 15,88 15,100" fill="#fcd34d"/>
      <circle cx="38" cy="92" r="1.4" fill="#1f2937"/>
    `,
    candy: `
      <rect width="160" height="160" rx="28" fill="#ffe4ef"/>
      <path d="M0 124 Q40 112 80 124 T160 122 L160 160 L0 160 Z" fill="#ffc2d9"/>
      <circle cx="32" cy="104" r="11" fill="#fb7185"/>
      <circle cx="32" cy="104" r="6" fill="#fecdd3"/>
      <line x1="32" y1="115" x2="32" y2="142" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="128" cy="96" r="12" fill="#a78bfa"/>
      <circle cx="128" cy="96" r="7" fill="#ede9fe"/>
      <line x1="128" y1="108" x2="128" y2="144" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <path d="M112 102 L128 108 L144 102" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="134" r="7" fill="#fbbf24"/>
      <circle cx="98" cy="138" r="8" fill="#34d399"/>
      <circle cx="20" cy="48" r="3" fill="#fff"/>
      <circle cx="140" cy="42" r="4" fill="#fff"/>
    `
  }[bg] || BG_ART[bg] || '';

  const neckLayer = {
    scarf: `
      <path d="M48 118 Q80 134 112 118 L108 134 Q80 146 52 134 Z" fill="#20a497"/>
      <path d="M92 126 L108 148 L95 152 L84 130 Z" fill="#168277"/>
    `,
    medal: `
      <path d="M56 118 L80 140 L104 118" fill="none" stroke="#3b82f6" stroke-width="6" stroke-linecap="round"/>
      <circle cx="80" cy="142" r="10" fill="#f5b700" stroke="#b45309" stroke-width="2"/>
      <text x="80" y="146" text-anchor="middle" font-size="11" font-weight="bold" fill="#78350f">★</text>
    `,
    bowtie: `
      <polygon points="80,126 58,114 58,138" fill="#ef4444"/>
      <polygon points="80,126 102,114 102,138" fill="#ef4444"/>
      <circle cx="80" cy="126" r="6" fill="#b91c1c"/>
      <circle cx="80" cy="126" r="2.5" fill="#fca5a5"/>
    `,
    necklace: `
      <path d="M56 116 Q80 140 104 116" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
      <circle cx="61" cy="121" r="3" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <circle cx="69" cy="128" r="3" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <circle cx="80" cy="132" r="3.5" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <circle cx="91" cy="128" r="3" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <circle cx="99" cy="121" r="3" fill="#fef3c7" stroke="#fbbf24" stroke-width="1"/>
      <polygon points="80,136 74,145 80,153 86,145" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>
    `,
    scarf_stars: `
      <path d="M48 118 Q80 134 112 118 L108 134 Q80 146 52 134 Z" fill="#6d5bd0"/>
      <path d="M92 126 L108 148 L95 152 L84 130 Z" fill="#5343b5"/>
      <path d="M60 125 L63 131 L69 131 L64 135 L66 142 L60 138 L54 142 L56 135 L51 131 L57 131 Z" fill="#fde047"/>
      <path d="M91 126 L94 131 L99 131 L95 135 L97 141 L91 137 L85 141 L87 135 L83 131 L88 131 Z" fill="#fde047"/>
      <path d="M99 147 L102 151 L107 151 L103 154 L104 159 L99 156 L94 159 L95 154 L91 151 L96 151 Z" fill="#fde047"/>
    `
  }[neck] || NECK_ART[neck] || '';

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
    `,
    glasses_star: `
      <polygon points="60,64 63.5,71 71,72 65.5,77.5 67,85 60,81.5 53,85 54.5,77.5 49,72 56.5,71" fill="#fde047" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="100,64 103.5,71 111,72 105.5,77.5 107,85 100,81.5 93,85 94.5,77.5 89,72 96.5,71" fill="#fde047" stroke="#d97706" stroke-width="2.2"/>
      <line x1="70" y1="74" x2="90" y2="74" stroke="#d97706" stroke-width="3"/>
    `,
    glasses_heart: `
      <path d="M60 82 C48 74 49 63 57 63 C61 63 64 66 65 68 C66 66 69 63 73 63 C81 63 82 74 70 82 L65 86 Z" fill="#fda4af" stroke="#e11d48" stroke-width="2.4"/>
      <path d="M100 82 C88 74 89 63 97 63 C101 63 104 66 105 68 C106 66 109 63 113 63 C121 63 122 74 110 82 L105 86 Z" fill="#fda4af" stroke="#e11d48" stroke-width="2.4"/>
      <line x1="72" y1="72" x2="88" y2="72" stroke="#e11d48" stroke-width="3"/>
    `,
    glasses_rainbow: `
      <circle cx="60" cy="74" r="13" fill="rgba(255,255,255,0.3)" stroke="#ef4444" stroke-width="4"/>
      <circle cx="60" cy="74" r="9" fill="none" stroke="#facc15" stroke-width="3"/>
      <circle cx="60" cy="74" r="5" fill="none" stroke="#22c55e" stroke-width="3"/>
      <circle cx="100" cy="74" r="13" fill="rgba(255,255,255,0.3)" stroke="#3b82f6" stroke-width="4"/>
      <circle cx="100" cy="74" r="9" fill="none" stroke="#8b5cf6" stroke-width="3"/>
      <circle cx="100" cy="74" r="5" fill="none" stroke="#ec4899" stroke-width="3"/>
      <path d="M73 74 Q80 66 87 74" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round"/>
    `
  }[glasses] || GLASSES_ART[glasses] || '';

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
    `,
    flower: `
      <path d="M44 44 Q80 34 116 44" fill="none" stroke="#4ade80" stroke-width="2.5"/>
      <circle cx="50" cy="43" r="5" fill="#fda4af"/>
      <circle cx="50" cy="43" r="2" fill="#fde047"/>
      <circle cx="67" cy="39" r="6" fill="#fef08a"/>
      <circle cx="67" cy="39" r="2.3" fill="#f97316"/>
      <circle cx="86" cy="39" r="6" fill="#c4b5fd"/>
      <circle cx="86" cy="39" r="2.3" fill="#fde047"/>
      <circle cx="105" cy="43" r="5" fill="#fda4af"/>
      <circle cx="105" cy="43" r="2" fill="#fde047"/>
    `,
    wizard: `
      <polygon points="80,6 48,80 112,80" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5"/>
      <polygon points="55,80 80,72 105,80 102,90 58,90" fill="#5b21b6"/>
      <path d="M56 76 L80 68 L104 76" fill="none" stroke="#fde047" stroke-width="3"/>
      <polygon points="80,26 83,34 91,34 85,39 87,47 80,42 73,47 75,39 69,34 77,34" fill="#fde047"/>
      <circle cx="64" cy="58" r="2.2" fill="#fef08a"/>
      <circle cx="96" cy="54" r="2.2" fill="#fef08a"/>
    `,
    grad: `
      <polygon points="80,20 36,40 80,58 124,40" fill="#1f2937"/>
      <rect x="54" y="50" width="52" height="18" rx="4" fill="#374151"/>
      <path d="M42 43 L42 62" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>
      <circle cx="42" cy="66" r="5" fill="#fbbf24"/>
      <circle cx="80" cy="39" r="3" fill="#fbbf24"/>
    `,
    party_hat: `
      <polygon points="80,8 48,66 112,66" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>
      <path d="M63 48 L97 48" stroke="#fde047" stroke-width="6"/>
      <path d="M70 32 L90 32" stroke="#60a5fa" stroke-width="5"/>
      <polygon points="48,66 112,66 108,76 52,76" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
      <circle cx="80" cy="8" r="7" fill="#fde047" stroke="#d97706" stroke-width="2"/>
    `,
    artist_beret: `
      <ellipse cx="82" cy="38" rx="43" ry="18" fill="#ef4444" transform="rotate(-8 82 38)"/>
      <path d="M46 46 Q80 58 118 44 Q112 58 80 60 Q50 58 46 46 Z" fill="#b91c1c"/>
      <path d="M80 22 Q84 14 90 18" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="80" cy="24" r="3.5" fill="#991b1b"/>
    `
  }[hat] || HAT_ART[hat] || '';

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
    `,
    wolf: `
      <path d="M112 146 Q142 132 136 102 Q128 114 116 120" fill="#cbd5e1"/>
      <path d="M50 156 C50 108, 110 108, 110 156 Z" fill="#cbd5e1"/>
      <ellipse cx="80" cy="142" rx="18" ry="16" fill="#f8fafc"/>
      <polygon points="44,54 36,16 68,42" fill="#cbd5e1"/>
      <polygon points="45,49 41,25 60,42" fill="#94a3b8"/>
      <polygon points="116,54 124,16 92,42" fill="#cbd5e1"/>
      <polygon points="115,49 119,25 100,42" fill="#94a3b8"/>
      <ellipse cx="80" cy="78" rx="42" ry="36" fill="#dbe4ef"/>
      <polygon points="40,80 29,92 45,94" fill="#dbe4ef"/>
      <polygon points="120,80 131,92 115,94" fill="#dbe4ef"/>
      <path d="M44 86 Q60 80 80 92 Q100 80 116 86 Q112 108 80 112 Q48 108 44 86 Z" fill="#f8fafc"/>
      <ellipse cx="80" cy="96" rx="21" ry="14" fill="#ffffff"/>
      <circle cx="61" cy="74" r="5" fill="#262338"/>
      <circle cx="99" cy="74" r="5" fill="#262338"/>
      <circle cx="62.5" cy="72.5" r="1.6" fill="#fff"/>
      <circle cx="100.5" cy="72.5" r="1.6" fill="#fff"/>
      <polygon points="74,88 86,88 80,95" fill="#262338"/>
      <path d="M80 95 L80 100" fill="none" stroke="#262338" stroke-width="2" stroke-linecap="round"/>
      <path d="M73 102 Q80 108 87 102" fill="none" stroke="#262338" stroke-width="2.5" stroke-linecap="round"/>
    `,
    rabbit: `
      <path d="M52 156 C52 112, 108 112, 108 156 Z" fill="#ecd5b8"/>
      <ellipse cx="80" cy="142" rx="17" ry="16" fill="#fff7ed"/>
      <ellipse cx="59" cy="32" rx="11" ry="25" transform="rotate(-7 59 32)" fill="#ecd5b8"/>
      <ellipse cx="59" cy="34" rx="5.5" ry="18" transform="rotate(-7 59 34)" fill="#f4a9bd"/>
      <ellipse cx="101" cy="32" rx="11" ry="25" transform="rotate(7 101 32)" fill="#ecd5b8"/>
      <ellipse cx="101" cy="34" rx="5.5" ry="18" transform="rotate(7 101 34)" fill="#f4a9bd"/>
      <ellipse cx="80" cy="80" rx="39" ry="35" fill="#f3e2cd"/>
      <ellipse cx="80" cy="95" rx="22" ry="15" fill="#fff7ed"/>
      <circle cx="61" cy="74" r="5" fill="#262338"/>
      <circle cx="99" cy="74" r="5" fill="#262338"/>
      <circle cx="62.5" cy="72.5" r="1.6" fill="#fff"/>
      <circle cx="100.5" cy="72.5" r="1.6" fill="#fff"/>
      <ellipse cx="51" cy="88" rx="7" ry="5" fill="#f7b9c8" opacity="0.65"/>
      <ellipse cx="109" cy="88" rx="7" ry="5" fill="#f7b9c8" opacity="0.65"/>
      <polygon points="76,89 84,89 80,94" fill="#d66b86"/>
      <path d="M80 94 L80 99 M80 99 Q75 104 71 100 M80 99 Q85 104 89 100" fill="none" stroke="#7a4a3a" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="77" y="101" width="6" height="7" rx="1.5" fill="#fff" stroke="#d9c3ad" stroke-width="1"/>
    `,
    bear: `
      <path d="M48 156 C48 106, 112 106, 112 156 Z" fill="#a97142"/>
      <ellipse cx="80" cy="142" rx="19" ry="17" fill="#e8c39a"/>
      <circle cx="50" cy="44" r="15" fill="#a97142"/>
      <circle cx="50" cy="44" r="8" fill="#d9a373"/>
      <circle cx="110" cy="44" r="15" fill="#a97142"/>
      <circle cx="110" cy="44" r="8" fill="#d9a373"/>
      <ellipse cx="80" cy="80" rx="42" ry="37" fill="#b97d4b"/>
      <ellipse cx="80" cy="96" rx="24" ry="17" fill="#f0d3ad"/>
      <circle cx="61" cy="74" r="5" fill="#262338"/>
      <circle cx="99" cy="74" r="5" fill="#262338"/>
      <circle cx="62.5" cy="72.5" r="1.6" fill="#fff"/>
      <circle cx="100.5" cy="72.5" r="1.6" fill="#fff"/>
      <ellipse cx="80" cy="89" rx="8" ry="5.5" fill="#3b2314"/>
      <path d="M80 94 L80 100 Q75 105 71 101 M80 100 Q85 105 89 101" fill="none" stroke="#4a2d1a" stroke-width="2.4" stroke-linecap="round"/>
    `
  }[species] || SPECIES_ART[species] || '';

  // Les yeux (autour de 61 et 99 × 74) clignent
  const alive = bodyLayers.replace(/<circle cx="([\d.]+)" cy="([\d.]+)"/g, (tag, cx, cy) =>
    (cy >= 70 && cy <= 76 && (Math.abs(cx - 61) <= 4 || Math.abs(cx - 99) <= 4) ? tag.replace('<circle', '<circle class="m-eye"') : tag));
  const delay = (Math.random() * 4).toFixed(2);

  return `
    <svg class="mascot-svg" style="--blink:-${delay}s;border-radius:17%" width="${size}" height="${size}" viewBox="0 0 160 160" role="img" aria-label="${info.name}">
      ${bgLayer}
      <g class="m-alive">
      ${BACK_ART[neck] || ''}
      ${alive}
      ${neckLayer}
      ${glassesLayer}
      ${hatLayer}
      </g>
    </svg>
  `;
}
