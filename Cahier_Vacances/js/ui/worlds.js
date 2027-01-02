/** Décors animés derrière le cahier : un « monde » par thème. */
import { setMusicMood, sfx } from './soundManager.js';
import { burst, floatText } from './fx.js';

// Petit monde au sol, propre à chaque thème ; tout peut se toucher
const GROUND = {
  noel: '🎄🎁⛄🦌🏠', nouvelan: '🎉🎊🎈🕛⭐',
  galette: '🥧👑🍎🏰🥧',
  miel: '🌻🌷🍄🐌🌼', corail: '🌷🪀🌺🐿️', soleil: '🦀🐚🏖️⭐', menthe: '🍄🐸🌿🐌', ocean: '🪸🐚🦀⭐',
  ciel: '🎪🌳🏡🐑', lavande: '🔮🍄🌷🐇', rose: '🍩🍭🎂🍓', espace: '👽🛰️🌑🤖', jungle: '🐸🌴🐍🍌',
  banquise: '🐧🦭⛄🧊', dinos: '🥚🌴🦴🦎', nuit: '🦔🏕️🍄🐺', sakura: '🌷⛩️🐇🍡', ferme: '🐔🚜🌽🐑🥕', pirates: '🏝️💰🦀⚓🐚', aurore: '🦌⛺🌲🦊❄️'
};
const SOUNDS = ['Pouf !', 'Coucou !', 'Hop !', 'Youhou !', 'Plop !'];
let tappable = false;

// Le décor reste derrière la page : on repère l'élément touché par sa position
function initTaps() {
  if (tappable) return;
  tappable = true;
  addEventListener('pointerdown', (e) => {
    if (e.target.closest?.('button, a, input, label, .card, section, header, footer, .game-topbar, .modal-backdrop, .home-hero, .hub-hero, .section-heading')) return;
    const hit = [...document.querySelectorAll('#world .w-item, #world .w-ground')].find((el) => {
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left - 8 && e.clientX <= r.right + 8 && e.clientY >= r.top - 8 && e.clientY <= r.bottom + 8;
    });
    if (!hit) return;
    hit.firstElementChild?.animate([{ scale: 1, rotate: '0deg' }, { scale: 2.1, rotate: '200deg' }, { scale: 1, rotate: '360deg' }], { duration: 800, easing: 'ease-out' });
    burst(e.clientX, e.clientY, { count: 20, power: 7 });
    floatText(e.clientX, e.clientY - 30, document.documentElement.dataset.theme === 'galette' && Math.random() < 0.3 ? 'La fève !' : SOUNDS[Math.floor(Math.random() * SOUNDS.length)]);
    sfx('click');
  });
}

// kind : fall (tombe), rise (monte), cross (traverse), twinkle (scintille)
const WORLDS = {
  noel: { sky: ['#10434d','#95d2c6'], hills: ['#c4e7ea','#fcfcff'], stars: 56, moon:true, mood:'foret', items:[['🛷','cross',1,40],['✨','twinkle',8,22]] },
  nouvelan: { sky: ['#101538','#563580'], hills: ['#35275e','#191638'], stars: 88, mood:'nuit', items:[['🎈','rise',5,26],['✨','twinkle',10,16]] },
  galette: { sky: ['#7a1f3d', '#ffd98a'], hills: ['#e8b04b', '#b9772a'], mood: 'soleil', items: [['👑', 'fall', 9, 30], ['🥧', 'cross', 3, 46], ['✨', 'twinkle', 14, 18], ['🎺', 'cross', 1, 34]] },
  miel: { sky: ['#8fd3ff', '#fff1d6'], hills: ['#a8dd7a', '#6cbf5a'], mood: 'soleil', sun: '#ffd34d', items: [['☁️', 'cross', 5, 60], ['🦋', 'cross', 4, 26], ['🐝', 'cross', 2, 20], ['🌼', 'fall', 6, 18]] },
  corail: { sky: ['#ff9a8b', '#ffe3c2'], hills: ['#ff8577', '#e85d75'], mood: 'soleil', sun: '#fff0a8', items: [['🎈', 'rise', 8, 34], ['☁️', 'cross', 4, 60], ['🪁', 'cross', 2, 36]] },
  soleil: { sky: ['#4fc3ff', '#d9f4ff'], hills: ['#ffe08a', '#f5bd4f'], mood: 'soleil', sun: '#ffcf1f', sea: '#33b5e5', items: [['☁️', 'cross', 4, 60], ['⛵', 'cross', 2, 40], ['🐚', 'twinkle', 5, 22], ['🕊️', 'cross', 3, 24]] },
  menthe: { sky: ['#b8f0dc', '#f1fff4'], hills: ['#7ed9a3', '#3fae74'], mood: 'foret', items: [['🍃', 'fall', 14, 24], ['🐞', 'cross', 3, 18], ['🦋', 'cross', 3, 28]] },
  ocean: { sky: ['#0b84c6', '#063a6b'], hills: ['#e9c98a', '#c99c5b'], mood: 'mer', items: [['🫧', 'rise', 18, 24], ['🐠', 'cross', 5, 34], ['🐟', 'cross', 4, 26], ['🐢', 'cross', 1, 48], ['🐙', 'twinkle', 2, 40], ['🐳', 'cross', 1, 70]] },
  ciel: { sky: ['#6fb1ff', '#e8f3ff'], hills: ['#ffffff', '#dfeeff'], mood: 'soleil', sun: '#ffe066', items: [['☁️', 'cross', 10, 70], ['🎈', 'rise', 4, 34], ['✈️', 'cross', 1, 34], ['🐦', 'cross', 4, 22]] },
  lavande: { sky: ['#b9a4ff', '#ffe9fb'], hills: ['#a98be8', '#7c5cc9'], mood: 'foret', items: [['✨', 'twinkle', 16, 18], ['🦋', 'cross', 5, 28], ['🦄', 'cross', 1, 48]] },
  rose: { sky: ['#ffb3d1', '#fff2f8'], hills: ['#ff9cc2', '#e86aa0'], mood: 'soleil', items: [['🍭', 'fall', 6, 30], ['🧁', 'rise', 4, 30], ['💖', 'rise', 8, 20], ['🍬', 'fall', 8, 22]] },
  espace: { sky: ['#0b0f2e', '#2d1b5e'], hills: ['#4b3f8f', '#2c2560'], mood: 'nuit', stars: 130, items: [['🪐', 'twinkle', 2, 64], ['🚀', 'cross', 1, 46], ['🛸', 'cross', 1, 40], ['☄️', 'fall', 2, 30], ['👩‍🚀', 'cross', 1, 40]] },
  jungle: { sky: ['#1f9d6b', '#c7f29b'], hills: ['#2f8f4e', '#17633a'], mood: 'foret', items: [['🍃', 'fall', 12, 30], ['🦜', 'cross', 3, 34], ['🐒', 'twinkle', 2, 42], ['🌺', 'fall', 5, 24], ['🦋', 'cross', 3, 24]] },
  banquise: { sky: ['#7db8e8', '#eef9ff'], hills: ['#ffffff', '#cfeaff'], mood: 'mer', items: [['❄️', 'fall', 40, 16], ['🐧', 'cross', 3, 34], ['⛄', 'twinkle', 2, 44]] },
  dinos: { sky: ['#ff8c5a', '#ffe39a'], hills: ['#a8693d', '#6d4227'], mood: 'foret', sun: '#fff2b0', items: [['🦕', 'cross', 2, 66], ['🦖', 'cross', 1, 58], ['🦅', 'cross', 3, 28], ['🌋', 'twinkle', 1, 80], ['🍂', 'fall', 8, 22]] },
  nuit: { sky: ['#101638', '#3a3f7a'], hills: ['#27305e', '#171d42'], mood: 'nuit', stars: 110, moon: true, items: [['✨', 'twinkle', 8, 18], ['🦉', 'cross', 1, 34], ['🌠', 'fall', 2, 28]] },
  ferme: { sky: ['#8fd0ff', '#fff3cf'], hills: ['#c9d96a', '#8fb342'], mood: 'soleil', sun: '#ffd34d', items: [['☁️', 'cross', 4, 60], ['🐓', 'twinkle', 2, 40], ['🦋', 'cross', 4, 24], ['🐝', 'cross', 3, 20], ['🌾', 'fall', 6, 20]] },
  pirates: { sky: ['#2bb3c9', '#d8f6f5'], hills: ['#f2d68a', '#d6ab55'], mood: 'mer', sun: '#ffe066', sea: '#1596b0', items: [['☁️', 'cross', 3, 60], ['⛵', 'cross', 3, 46], ['🦜', 'cross', 2, 32], ['🪙', 'twinkle', 8, 20]] },
  aurore: { sky: ['#06202e', '#1f7a6a'], hills: ['#e6f4ff', '#a9cde6'], mood: 'nuit', stars: 90, moon: true, items: [['✨', 'twinkle', 14, 18], ['❄️', 'fall', 18, 14], ['🦉', 'cross', 1, 32]] },
  sakura: { sky: ['#ffc8dd', '#fff4f8'], hills: ['#f7a8c4', '#d97aa3'], mood: 'foret', items: [['🌸', 'fall', 28, 22], ['🐦', 'cross', 2, 22], ['🏮', 'twinkle', 3, 32]] }
};

export function setWorld(themeId) {
  const w = WORLDS[themeId] || WORLDS.miel;
  let root = document.getElementById('world');
  if (!root) {
    root = document.createElement('div');
    root.id = 'world';
    root.setAttribute('aria-hidden', 'true');
    document.body.prepend(root);
  }
  const r = Math.random;
  root.style.background = `linear-gradient(180deg, ${w.sky[0]}, ${w.sky[1]})`;
  let html = '';
  if (w.sun) html += `<div class="w-sun" style="--sun:${w.sun}"></div>`;
  if (w.moon) html += '<div class="w-moon"></div>';
  if (themeId === 'nouvelan') {
    const rays = Array.from({length:16}, (_, i) =>
      `<path d="M0 -16V-43 M0 -51V-53" transform="rotate(${22.5*i})" stroke-width="${i%2?1.6:3}" />`).join('');
    ['#ffda78','#7df5ee','#ff9ecb','#ffda78'].forEach((color,i) => {
      html += `<svg class="sky-bloom" viewBox="-60 -60 120 120" style="left:${[7,91,10,93][i]}%;top:${[20,34,66,78][i]}%;stroke:${color};animation-delay:-${i*1.45}s" stroke-linecap="round">${rays}</svg>`;
    });
  }
  for (let i = 0; i < (w.stars || 0); i++) {
    html += `<i class="w-star" style="left:${r() * 100}%;top:${r() * 85}%;--d:${1 + r() * 3}s;--s:${1 + r() * 2.5}px;animation-delay:${-r() * 4}s"></i>`;
  }
  for (const [emoji, kind, count, size] of w.items) {
    for (let i = 0; i < count; i++) {
      const dur = kind === 'cross' ? 28 + r() * 40 : kind === 'twinkle' ? 3 + r() * 4 : 12 + r() * 18;
      const pos = kind === 'cross' ? `top:${4 + r() * 76}%` : kind === 'twinkle' ? `top:${8 + r() * 76}%;left:${i % 2 ? 86 + r() * 10 : r() * 10}%` : `left:${r() * 98}%`;
      // Les emojis animaliers regardent vers la gauche : on les retourne pour qu'ils avancent face à eux
      const flip = kind === 'cross' && !['☁️', '✈️', '🚀'].includes(emoji) ? 'w-flip' : '';
      html += `<span class="w-item w-${kind}" style="${pos};font-size:${size * (0.75 + r() * 0.5)}px;animation-duration:${dur}s;animation-delay:${-r() * dur}s"><b class="${flip}">${emoji}</b></span>`;
    }
  }
  initTaps();
  const decor = [...new Intl.Segmenter().segment(GROUND[themeId] || GROUND.miel)].map((s) => s.segment);
  if (w.sea) html += `<div class="w-wave w-sea" style="--c:${w.sea}"></div>`;
  html += `<svg class="w-hills" viewBox="0 0 1200 220" preserveAspectRatio="none"><path fill="${w.hills[0]}" d="M0 120 Q150 30 330 110 T700 100 T1000 90 T1200 80 V220 H0Z"/><path fill="${w.hills[1]}" d="M0 175 Q200 110 420 170 T820 160 T1200 150 V220 H0Z"/></svg>`;
  for (let i = 0; i < 9; i++) {
    html += `<span class="w-ground" style="left:${3 + i * 11 + r() * 5}%;bottom:${1 + r() * 7}vh;font-size:${30 + r() * 20}px;animation-delay:${-r() * 3}s"><b>${decor[i % decor.length]}</b></span>`;
  }
  root.innerHTML = html;
  setMusicMood(w.mood);
}
