// Atelier de géométrie : figures, angles, symétrie, tour et surface, solides.
import { quiz, shuffle, rand, reward, say } from './discoverKit.js';
import { constructionTabs } from './constructions.js';
import { sfx } from './soundManager.js';
import { SHAPES, LEVELS, shapeRound } from '../engine/geoShapes.js';

// Le niveau suit la classe, et l'enfant peut en changer
let level = 1;
export const setGeoGrade = (grade) => { level = { ce1: 0, ce2: 0, cm1: 1, cm2: 1, '6e': 2 }[grade] ?? 1; };
const levelChips = () => `<div class="map-chips geo-levels">${LEVELS.map((l, i) => `<button type="button" data-level="${i}" aria-pressed="${i === level}">${l.label}</button>`).join('')}</div>`;
const bindLevels = (body, redraw) => body.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => { level = Number(b.dataset.level); sfx('tick'); redraw(body); }));

const COLORS = ['#ffb4a2', '#a5d8ff', '#c7f9cc', '#ffe08a', '#d9ccf5'];
const drawShape = (id) => {
  const { points, curve } = SHAPES[id];
  return curve ? `<ellipse rx="${curve[0]}" ry="${curve[1]}"/>` : `<polygon points="${points.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}"/>`;
};

function shapesTab(body) {
  const { label, why, list, wanted } = shapeRound(level);
  const total = wanted.filter(Boolean).length;
  let found = 0;
  body.innerHTML = `
    ${levelChips()}
    <p class="disc-question">Touche tous ${label}. Attention, les figures sont tournées.</p>
    <div class="shape-grid">${list.map((id, i) => `<button type="button" data-i="${i}" aria-label="Figure ${i + 1}"><svg viewBox="-50 -50 100 100" fill="${COLORS[i % COLORS.length]}" stroke="#23213a" stroke-width="2.5"><g transform="rotate(${rand(0, 23) * 15})">${drawShape(id)}</g></svg></button>`).join('')}</div>
    <p class="disc-feedback" aria-live="polite">Trouvés : 0 sur ${total}</p>
    <button type="button" class="btn-secondary disc-again">Autre défi</button>`;
  const feedback = body.querySelector('.disc-feedback');
  body.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => {
    if (b.disabled) return;
    const i = Number(b.dataset.i);
    if (!wanted[i]) {
      sfx('drop');
      b.classList.add('is-bad');
      setTimeout(() => b.classList.remove('is-bad'), 900);
      return say(feedback, `Non, ça, c’est ${SHAPES[list[i]].name}. ${why}`, false);
    }
    b.disabled = true;
    b.classList.add('is-good');
    found++;
    sfx('pop');
    say(feedback, found === total ? `Bravo, tu les as tous trouvés. ${why}` : `Oui, c’est ${SHAPES[list[i]].name}. Trouvés : ${found} sur ${total}`, true);
    if (found === total) reward(b, 4);
  }));
  body.querySelector('.disc-again').addEventListener('click', () => shapesTab(body));
  bindLevels(body, shapesTab);
}

function anglesTab(body) {
  const goals = [['droit', 'aussi ouvert que le coin d’une feuille', (a) => a >= 87 && a <= 93], ['aigu', 'plus fermé que l’angle droit', (a) => a >= 10 && a <= 80], ['obtus', 'plus ouvert que l’angle droit', (a) => a >= 100 && a <= 170]];
  const degrees = rand(3, 33) * 5;
  const margin = level === 1 ? 8 : 4;
  const [name, hint, test] = level === 0 ? goals[rand(0, 2)] : [`de ${degrees}°`, `à ${margin}° près, sans rapporteur`, (a) => Math.abs(a - degrees) <= margin];
  body.innerHTML = `
    ${levelChips()}
    <p class="disc-question">Ouvre les deux côtés pour fabriquer un angle ${name} (${hint}).</p>
    <svg class="angle-scene" viewBox="0 0 400 220" role="img" aria-label="Un angle à ouvrir">
      <path class="angle-arc"/><line x1="200" y1="190" x2="370" y2="190"/><line class="angle-ray" x1="200" y1="190"/><circle cx="200" cy="190" r="7"/>
    </svg>
    <input type="range" min="5" max="175" step="1" value="${name === 'droit' ? 40 : level && Math.abs(degrees - 90) < 30 ? 20 : 90}" aria-label="Ouverture de l’angle">
    <div class="map-chips"><button type="button" class="btn-primary angle-check">Vérifier</button><button type="button" class="angle-square">📏 Poser l’équerre</button><button type="button" class="angle-new">Autre angle</button></div>
    <p class="disc-feedback" aria-live="polite"></p>`;
  const input = body.querySelector('input');
  const feedback = body.querySelector('.disc-feedback');
  let won = false;
  const draw = () => {
    const a = (Number(input.value) * Math.PI) / 180;
    const ray = body.querySelector('.angle-ray');
    ray.setAttribute('x2', 200 + 170 * Math.cos(a));
    ray.setAttribute('y2', 190 - 170 * Math.sin(a));
    body.querySelector('.angle-arc').setAttribute('d', `M245 190A45 45 0 0 0 ${200 + 45 * Math.cos(a)} ${190 - 45 * Math.sin(a)}`);
  };
  input.addEventListener('input', () => { draw(); say(feedback, ''); });
  body.querySelector('.angle-square').addEventListener('click', () => {
    const svg = body.querySelector('svg');
    const old = svg.querySelector('.angle-tool');
    if (old) return old.remove();
    svg.insertAdjacentHTML('afterbegin', '<path class="angle-tool" d="M200 190H320L200 40Z"/>');
    sfx('tick');
  });
  body.querySelector('.angle-check').addEventListener('click', (e) => {
    const a = Number(input.value);
    if (!test(a) && level) { sfx('drop'); return say(feedback, `Ton angle mesure ${a}°. Il faut ${a < degrees ? 'l’ouvrir' : 'le fermer'} un peu.`, false); }
    if (!test(a)) { sfx('drop'); return say(feedback, a >= 87 && a <= 93 ? 'Là, c’est un angle droit.' : a < 90 ? 'Cet angle est plus petit que l’angle droit : il est aigu.' : 'Cet angle est plus grand que l’angle droit : il est obtus.', false); }
    say(feedback, level ? `Oui : ton angle mesure ${a}°.` : `Oui, c’est un angle ${name}.`, true);
    if (!won) { won = true; reward(e.target, 3); }
  });
  body.querySelector('.angle-new').addEventListener('click', () => anglesTab(body));
  bindLevels(body, anglesTab);
  draw();
}

/** Grille de cases à toucher ; `onChange` reçoit l'ensemble des cases allumées. */
function grid(zone, cols, rows, fixed, onChange) {
  const on = new Set();
  zone.innerHTML = `<div class="geo-grid" style="--cols:${cols}">${Array.from({ length: cols * rows }, (_, i) => {
    const x = i % cols;
    const y = Math.floor(i / cols);
    const given = fixed?.has(`${x},${y}`);
    return `<button type="button" data-x="${x}" data-y="${y}" class="${given ? 'is-given' : ''} ${fixed && x === cols / 2 ? 'is-axis' : ''}" ${given || (fixed && x < cols / 2) ? 'disabled' : ''} aria-label="Case ${y + 1}, ${x + 1}" aria-pressed="false"></button>`;
  }).join('')}</div>`;
  zone.querySelectorAll('button:not([disabled])').forEach((b) => b.addEventListener('click', () => {
    const key = `${b.dataset.x},${b.dataset.y}`;
    on.has(key) ? on.delete(key) : on.add(key);
    b.setAttribute('aria-pressed', String(on.has(key)));
    sfx('tick');
    onChange(on);
  }));
}

function symmetryTab(body) {
  const [cols, rows] = [8, 6];
  const given = new Set();
  while (given.size < 7) given.add(`${rand(0, 3)},${rand(0, 5)}`);
  const wanted = new Set([...given].map((k) => { const [x, y] = k.split(',').map(Number); return `${cols - 1 - x},${y}`; }));
  body.innerHTML = `
    <p class="disc-question">La ligne rouge est un miroir. Colorie à droite le reflet du dessin de gauche.</p>
    <div class="grid-zone"></div>
    <p class="disc-feedback" aria-live="polite"></p>
    <button type="button" class="btn-secondary disc-again">Autre dessin</button>`;
  let won = false;
  grid(body.querySelector('.grid-zone'), cols, rows, given, (on) => {
    const ok = on.size === wanted.size && [...wanted].every((k) => on.has(k));
    say(body.querySelector('.disc-feedback'), ok ? 'Bravo, les deux côtés sont symétriques.' : `${on.size} sur ${wanted.size} cases.`, ok ? true : undefined);
    if (ok && !won) { won = true; reward(body.querySelector('.grid-zone'), 4); }
  });
  body.querySelector('.disc-again').addEventListener('click', () => symmetryTab(body));
}

function areaTab(body) {
  const side = [6, 8, 8][level];
  const w = level ? rand(4, 7) : rand(2, 4);
  const h = level ? rand(3, 6) : rand(1, 3);
  // En Expert, on retire un coin : même tour que le grand rectangle, mais moins de surface
  const notch = level === 2 ? rand(1, w - 2) * rand(1, h - 2) : 0;
  const [area, around] = [w * h - notch, 2 * (w + h)];
  body.innerHTML = `
    ${levelChips()}
    <p class="disc-question">${level === 2 ? 'Colorie une figure d’un seul morceau, sans trou, qui n’est pas un rectangle,' : 'Colorie un rectangle'} qui couvre ${area} carreau${area > 1 ? 'x' : ''} et dont le tour mesure ${around} côtés de carreau.</p>
    <div class="grid-zone"></div>
    <p class="disc-feedback" aria-live="polite">Surface : 0 carreau · Tour : 0</p>
    <button type="button" class="btn-secondary disc-again">Autre défi</button>`;
  let won = false;
  grid(body.querySelector('.grid-zone'), side, side, null, (on) => {
    const cells = [...on].map((k) => k.split(',').map(Number));
    const near = ([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => `${x + dx},${y + dy}`);
    const perimeter = cells.reduce((n, c) => n + near(c).filter((k) => !on.has(k)).length, 0);
    const xs = cells.map((c) => c[0]);
    const ys = cells.map((c) => c[1]);
    const rectangle = cells.length && (Math.max(...xs) - Math.min(...xs) + 1) * (Math.max(...ys) - Math.min(...ys) + 1) === cells.length;
    const seen = new Set([...on].slice(0, 1));
    for (const key of seen) near(key.split(',').map(Number)).forEach((k) => { if (on.has(k)) seen.add(k); });
    const shapeOk = level === 2 ? !rectangle && seen.size === on.size : rectangle;
    // Trou : une case vide qu'on ne peut pas rejoindre depuis l'extérieur de la grille
    const outside = new Set(['-1,-1']);
    for (const key of outside) {
      near(key.split(',').map(Number)).forEach((k) => {
        const [x, y] = k.split(',').map(Number);
        if (x >= -1 && y >= -1 && x <= side && y <= side && !on.has(k)) outside.add(k);
      });
    }
    const hole = outside.size + on.size < (side + 2) ** 2;
    const ok = shapeOk && !hole && on.size === area && perimeter === around;
    say(body.querySelector('.disc-feedback'), `Surface : ${on.size} carreau${on.size > 1 ? 'x' : ''} · Tour : ${perimeter}${hole ? ' · Ta figure a un trou : son bord compte aussi, bouche-le.' : ''}${ok ? ' · Bravo.' : ''}`, ok ? true : undefined);
    if (ok && !won) { won = true; reward(body.querySelector('.grid-zone'), 4); }
  });
  body.querySelector('.disc-again').addEventListener('click', () => areaTab(body));
  bindLevels(body, areaTab);
}

const SOLIDS = [
  ['un cube', '<path d="M50 70H130V150H50Z"/><path d="M50 70L85 40H165L130 70Z"/><path d="M130 70L165 40V120L130 150Z"/>'],
  ['un pavé droit', '<path d="M25 85H145V145H25Z"/><path d="M25 85L55 55H175L145 85Z"/><path d="M145 85L175 55V115L145 145Z"/>'],
  ['une pyramide', '<path d="M40 140L100 30L130 160Z"/><path d="M130 160L100 30L170 125Z"/>'],
  ['un cylindre', '<path d="M55 50V140A45 16 0 0 0 145 140V50Z"/><ellipse cx="100" cy="50" rx="45" ry="16"/>'],
  ['un cône', '<path d="M55 140L100 30L145 140A45 16 0 0 1 55 140Z"/>'],
  ['une boule', '<circle cx="100" cy="95" r="62"/><ellipse cx="100" cy="95" rx="62" ry="20" fill="none"/>']
];

function solidsTab(body) {
  const list = shuffle(SOLIDS);
  let n = 0;
  let score = 0;
  const show = () => {
    if (n >= list.length) {
      body.innerHTML = `<p class="disc-score">⭐ ${score} / ${list.length}</p><button type="button" class="btn-primary disc-again">Rejouer</button>`;
      body.querySelector('.disc-again').addEventListener('click', () => solidsTab(body));
      return;
    }
    const [name, art] = list[n];
    body.innerHTML = `
      <p class="disc-question">Quel est ce solide ?</p>
      <svg class="solid" viewBox="0 0 200 180" fill="#a5d8ff" stroke="#23213a" stroke-width="3" stroke-linejoin="round" role="img" aria-label="Dessin d’un solide">${art}</svg>
      <div class="disc-choices">${shuffle(SOLIDS).map(([s]) => `<button type="button" class="disc-choice">${s}</button>`).join('')}</div>
      <p class="disc-feedback" aria-live="polite"></p>`;
    body.querySelectorAll('.disc-choice').forEach((b) => b.addEventListener('click', () => {
      const ok = b.textContent === name;
      body.querySelectorAll('.disc-choice').forEach((x) => { x.disabled = true; if (x.textContent === name) x.classList.add('is-good'); });
      if (ok) { score++; reward(b); } else { b.classList.add('is-bad'); sfx('drop'); }
      say(body.querySelector('.disc-feedback'), ok ? 'Bravo.' : `C’est ${name}.`, ok);
      setTimeout(() => { if (b.isConnected) { n++; show(); } }, 1600);
    }));
  };
  show();
}

const GEO_QUIZ = [
  ['Combien d’arêtes a un pavé droit ?', '12', ['8', '6'], '4 en haut, 4 en bas, 4 debout.'],
  ['Combien de faces a une pyramide à base carrée ?', '5', ['4', '6'], 'La base et 4 triangles.'],
  ['Un triangle a des angles de 50° et 60°. Le troisième mesure…', '70°', ['80°', '110°'], 'Les trois angles font 180°.'],
  ['Un losange qui a un angle droit est…', 'un carré', ['un trapèze', 'un cerf-volant sans côtés égaux'], '4 côtés égaux et des angles droits.'],
  ['Combien de sommets a un prisme à base triangulaire ?', '6', ['5', '9'], 'Trois sur chaque base.'],
  ['Combien de côtés a un triangle ?', '3', ['4', '5'], '« Tri » veut dire trois.'],
  ['Quel instrument trace un cercle ?', 'Le compas', ['L’équerre', 'La gomme'], 'Sa pointe marque le centre.'],
  ['Quel instrument vérifie un angle droit ?', 'L’équerre', ['Le compas', 'La balance'], 'On la place dans le coin.'],
  ['Une boîte de conserve ressemble à…', 'un cylindre', ['un cône', 'un cube'], 'Elle a deux disques et une surface arrondie.'],
  ['Toutes les faces d’un cube sont…', 'des carrés', ['des triangles', 'des cercles'], 'Il en a six.'],
  ['Le tour d’une figure s’appelle…', 'le périmètre', ['le rayon', 'le sommet'], 'On additionne les longueurs des côtés.'],
  ['Le point où deux côtés se rejoignent est…', 'un sommet', ['une face', 'un axe'], 'Un triangle en a trois.'],
  ['Laquelle de ces lettres a un axe de symétrie ?', 'A', ['F', 'G'], 'On peut la plier en deux moitiés identiques.']
];

export const GEO_LAB = {
  icon: '📐', title: 'L’atelier de géométrie', tabs: [
    { label: '🔺 Les figures', render: shapesTab },
    { label: '📏 Les angles', render: anglesTab },
    ...constructionTabs(() => level),
    { label: '🪞 La symétrie', render: symmetryTab },
    { label: '🟦 Tour et surface', render: areaTab },
    { label: '🧊 Les solides', render: solidsTab },
    { label: '❓ Quiz', render: (b) => quiz(b, GEO_QUIZ) }
  ]
};
