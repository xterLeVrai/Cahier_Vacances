import { atelierLessons } from '../engine/lessons.js';
import { lessonItem, bindLessonAudio } from './lessonView.js';
// Ateliers de découverte et de manipulation.
import { shell, quiz, ordering, sorting, shuffle, rand, reward, say } from './discoverKit.js';
import { sfx } from './soundManager.js';
import { GEO_LAB, setGeoGrade } from './geoLab.js';
import { escapeHtml } from './notebookDecor.js';

/* ================= Informatique ================= */
function binaryTab(body) {
  const bits = [16, 8, 4, 2, 1];
  const on = new Set();
  const target = rand(3, 31);
  body.innerHTML = `
    <p class="disc-question">Un ordinateur compte avec des interrupteurs : allumé ou éteint. Allume les bonnes lampes pour faire <strong>${target}</strong>.</p>
    <div class="bits">${bits.map((b) => `<button type="button" data-bit="${b}" aria-pressed="false"><span aria-hidden="true">💡</span><strong>${b}</strong></button>`).join('')}</div>
    <p class="bits-total" aria-live="polite">Total : 0 · en binaire : 00000</p>
    <p class="disc-feedback" aria-live="polite"></p>
    <button type="button" class="btn-secondary disc-again">Autre nombre</button>`;
  let won = false;
  body.querySelectorAll('[data-bit]').forEach((btn) => btn.addEventListener('click', () => {
    const v = Number(btn.dataset.bit);
    on.has(v) ? on.delete(v) : on.add(v);
    btn.setAttribute('aria-pressed', String(on.has(v)));
    sfx('tick');
    const total = [...on].reduce((a, b) => a + b, 0);
    body.querySelector('.bits-total').textContent = `Total : ${total} · en binaire : ${bits.map((b) => (on.has(b) ? 1 : 0)).join('')}`;
    if (total === target && !won) { won = true; reward(btn, 4); say(body.querySelector('.disc-feedback'), 'Bravo, tu as écrit ce nombre en binaire.', true); }
  }));
  body.querySelector('.disc-again').addEventListener('click', () => binaryTab(body));
}

const SECRET_WORDS = ['SOLEIL', 'VACANCES', 'ROBOT', 'CLAVIER', 'PLAGE', 'BRAVO', 'MONTAGNE', 'SOURIS', 'ECRAN', 'JARDIN', 'FORET', 'ETOILE'];
const shiftWord = (word, k) => [...word].map((c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65)).join('');

function secretTab(body) {
  const word = SECRET_WORDS[rand(0, SECRET_WORDS.length - 1)];
  const key = rand(1, 6);
  const coded = shiftWord(word, key);
  let k = 0;
  let won = false;
  body.innerHTML = `
    <p class="disc-question">Message codé : chaque lettre a été avancée dans l’alphabet. Trouve de combien pour le lire.</p>
    <p class="secret-coded">${coded}</p>
    <div class="stepper"><button type="button" data-step="-1" aria-label="Reculer d’une lettre">−</button><strong aria-live="polite"></strong><button type="button" data-step="1" aria-label="Avancer d’une lettre">+</button></div>
    <p class="secret-clear" aria-live="polite"></p>
    <p class="secret-abc">A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</p>
    <p class="disc-feedback" aria-live="polite"></p>
    <button type="button" class="btn-secondary disc-again">Autre message</button>`;
  const draw = () => {
    body.querySelector('.stepper strong').textContent = `Je recule de ${k}`;
    body.querySelector('.secret-clear').textContent = shiftWord(coded, -k);
  };
  body.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
    k = Math.max(0, Math.min(25, k + Number(b.dataset.step)));
    sfx('tick');
    draw();
    if (k === key && !won) { won = true; reward(b, 4); say(body.querySelector('.disc-feedback'), `Décodé : ${word}. La clé était ${key}.`, true); }
  }));
  body.querySelector('.disc-again').addEventListener('click', () => secretTab(body));
  draw();
}

function bubbleTab(body) {
  let list = shuffle([1, 2, 3, 4, 5, 6]);
  if (list.every((v, i) => v === i + 1)) list.reverse();
  const best = list.reduce((n, v, i) => n + list.slice(i + 1).filter((w) => w < v).length, 0);
  let swaps = 0;
  const draw = () => {
    const sorted = list.every((v, i) => v === i + 1);
    body.innerHTML = `
      <p class="disc-question">Range les barres de la plus petite à la plus grande. Tu ne peux échanger que deux voisines : touche une flèche ⇄.</p>
      <div class="sort-bars">${list.map((v) => `<span style="height:${v * 22}px">${v}</span>`).join('')}</div>
      <div class="sort-swaps">${list.slice(1).map((_, i) => `<button type="button" data-swap="${i}" ${sorted ? 'disabled' : ''} aria-label="Échanger les barres ${i + 1} et ${i + 2}">⇄</button>`).join('')}</div>
      <p class="disc-feedback ${sorted ? 'is-ok' : ''}" aria-live="polite">${sorted ? `Trié en ${swaps} échanges. Le minimum était ${best}.` : `Échanges : ${swaps}`}</p>
      <button type="button" class="btn-secondary disc-again">Mélanger</button>`;
    body.querySelectorAll('[data-swap]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.swap);
      [list[i], list[i + 1]] = [list[i + 1], list[i]];
      swaps++;
      sfx('pick');
      draw();
      if (list.every((v, k) => v === k + 1)) reward(body.querySelector('.sort-bars'), 4);
    }));
    body.querySelector('.disc-again').addEventListener('click', () => bubbleTab(body));
  };
  draw();
}

const PARTS = [['Le clavier', 0], ['La souris', 0], ['Le micro', 0], ['La caméra', 0], ['Le scanner', 0], ['L’écran', 1], ['L’imprimante', 1], ['Les haut-parleurs', 1], ['Le casque audio', 1], ['Le vidéoprojecteur', 1], ['La clé USB', 2], ['Le disque dur', 2], ['La carte mémoire', 2]];

const INFO_QUIZ = [
  ['Un programme, c’est…', 'une suite d’instructions', ['un écran', 'un câble'], 'La machine exécute les instructions dans l’ordre.'],
  ['Quel composant exécute les calculs ?', 'Le processeur', ['L’écran', 'Le clavier'], 'On le compare parfois à un cerveau, mais il ne pense pas.'],
  ['Un « bogue » (bug) est…', 'une erreur dans un programme', ['un virus qui rend malade', 'une touche du clavier'], 'Corriger les bogues s’appelle déboguer.'],
  ['Un inconnu te demande ton adresse en ligne. Que fais-tu ?', 'Je ne réponds pas et j’en parle à un adulte', ['Je la donne s’il est gentil', 'Je donne seulement la rue'], 'En ligne, on ne sait pas qui écrit.'],
  ['Un bon mot de passe est…', 'long et difficile à deviner', ['ton prénom', '1234'], 'Et on ne le partage pas avec ses camarades.'],
  ['Tout ce qu’on lit sur Internet est-il vrai ?', 'Non, il faut vérifier', ['Oui, toujours', 'Oui, s’il y a une photo'], 'On compare plusieurs sources fiables.'],
  ['Avant de publier la photo d’un ami, je dois…', 'lui demander son accord', ['rien du tout', 'ajouter un filtre'], 'Chacun a droit à son image.'],
  ['Internet, c’est…', 'un réseau d’ordinateurs reliés entre eux', ['un seul gros ordinateur', 'une application'], 'Des câbles passent même au fond des océans.'],
  ['Pour enregistrer un fichier, il faut…', 'le garder en mémoire avec un nom', ['éteindre l’écran', 'l’imprimer'], 'Un nom clair aide à le retrouver.']
];

/* ================= Robotique ================= */
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const ARROWS = { A: '⬆️', G: '↩️', D: '↪️' };
const NAMES = { A: 'Avancer', G: 'Tourner à gauche', D: 'Tourner à droite' };
const SIZE = 5;

function shortest(level) {
  const seen = new Set();
  const queue = [{ x: level.x, y: level.y, dir: level.dir, path: [] }];
  while (queue.length) {
    const s = queue.shift();
    if (s.x === level.gx && s.y === level.gy) return s.path;
    for (const op of ['A', 'G', 'D']) {
      let { x, y, dir } = s;
      if (op === 'A') { x += DIRS[dir][0]; y += DIRS[dir][1]; } else dir = (dir + (op === 'D' ? 1 : 3)) % 4;
      const key = `${x},${y},${dir}`;
      if (x < 0 || y < 0 || x >= SIZE || y >= SIZE || level.walls.has(`${x},${y}`) || seen.has(key)) continue;
      seen.add(key);
      queue.push({ x, y, dir, path: [...s.path, op] });
    }
  }
  return null;
}

function newLevel(n) {
  for (;;) {
    const cells = shuffle(Array.from({ length: SIZE * SIZE }, (_, i) => `${i % SIZE},${Math.floor(i / SIZE)}`));
    const [x, y] = cells[0].split(',').map(Number);
    const [gx, gy] = cells[1].split(',').map(Number);
    const level = { x, y, gx, gy, dir: rand(0, 3), walls: new Set(cells.slice(2, 2 + Math.min(8, 2 + n))) };
    const path = shortest(level);
    if (path && path.length >= Math.min(9, 3 + n) && path.length <= 14) return { ...level, min: path.length };
  }
}

function robotTab(body, n = 1) {
  const level = newLevel(n);
  const program = [];
  let running = false;
  let solved = false;
  body.innerHTML = `
    <p class="disc-question">Mission ${n} : écris le programme qui amène le robot jusqu’à la pile 🔋, sans toucher les murs.</p>
    <div class="lab-grid">${Array.from({ length: SIZE * SIZE }, (_, i) => {
      const [x, y] = [i % SIZE, Math.floor(i / SIZE)];
      return `<span class="${level.walls.has(`${x},${y}`) ? 'is-wall' : ''}">${x === level.gx && y === level.gy ? '🔋' : ''}</span>`;
    }).join('')}<i class="robot" aria-label="Robot"><b>▲</b>🤖</i></div>
    <div class="map-chips robot-ops">${Object.keys(ARROWS).map((op) => `<button type="button" data-op="${op}">${ARROWS[op]} ${NAMES[op]}</button>`).join('')}</div>
    <div class="robot-program" aria-live="polite"></div>
    <div class="map-chips"><button type="button" data-act="run" class="btn-primary">▶️ Lancer</button><button type="button" data-act="undo">⌫ Effacer</button><button type="button" data-act="clear">Vider</button><button type="button" data-act="skip">Autre terrain</button></div>
    <p class="disc-feedback" aria-live="polite"></p>`;
  const robot = body.querySelector('.robot');
  const feedback = body.querySelector('.disc-feedback');
  const programEl = body.querySelector('.robot-program');
  let turns = level.dir;
  const place = (x, y) => {
    robot.style.left = `${(x * 100) / SIZE}%`;
    robot.style.top = `${(y * 100) / SIZE}%`;
    robot.querySelector('b').style.transform = `rotate(${turns * 90}deg)`;
  };
  const drawProgram = (active = -1) => {
    programEl.innerHTML = program.length ? program.map((op, i) => `<span class="${i === active ? 'is-active' : ''}" title="${NAMES[op]}">${ARROWS[op]}</span>`).join('') : '<em>Ton programme est vide.</em>';
  };
  place(level.x, level.y);
  drawProgram();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Après une erreur : on laisse voir où le robot s’est arrêté, puis il revient au départ
  const backToStart = async () => {
    await wait(900);
    turns = level.dir;
    place(level.x, level.y);
    running = false;
  };
  body.querySelectorAll('[data-op]').forEach((b) => b.addEventListener('click', () => { if (running || program.length >= 24) return; program.push(b.dataset.op); sfx('pick'); drawProgram(); }));
  body.querySelector('[data-act="undo"]').addEventListener('click', () => { if (running) return; program.pop(); drawProgram(); });
  body.querySelector('[data-act="clear"]').addEventListener('click', () => { if (running) return; program.length = 0; drawProgram(); });
  body.querySelector('[data-act="skip"]').addEventListener('click', () => robotTab(body, solved ? n + 1 : n));
  body.querySelector('[data-act="run"]').addEventListener('click', async () => {
    if (running || !program.length) return;
    running = true;
    let { x, y } = level;
    turns = level.dir;
    place(x, y);
    say(feedback, '');
    await wait(300);
    for (let i = 0; i < program.length; i++) {
      if (!body.isConnected) return;
      const op = program[i];
      drawProgram(i);
      if (op === 'A') {
        const dir = ((turns % 4) + 4) % 4;
        const [nx, ny] = [x + DIRS[dir][0], y + DIRS[dir][1]];
        if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE || level.walls.has(`${nx},${ny}`)) {
          sfx('drop');
          say(feedback, `Boum. L’instruction ${i + 1} envoie le robot dans un mur. Corrige ton programme : c’est déboguer.`, false);
          await backToStart();
          return;
        }
        [x, y] = [nx, ny];
      } else turns += op === 'D' ? 1 : -1;
      place(x, y);
      sfx('step');
      await wait(420);
    }
    if (x === level.gx && y === level.gy) {
      running = false;
      if (!solved) reward(robot, 4);
      solved = true;
      say(feedback, program.length === level.min ? `Parfait : ${level.min} instructions, le plus court possible.` : `Arrivé en ${program.length} instructions. Peux-tu le faire en ${level.min} ?`, true);
      body.querySelector('[data-act="skip"]').textContent = 'Mission suivante →';
    } else {
      say(feedback, 'Le robot s’est arrêté avant la pile. Ajoute ou change des instructions.', false);
      await backToStart();
    }
  });
}

const PIECES = [['Le capteur de lumière', 0], ['La caméra du robot', 0], ['Le capteur de distance', 0], ['Le thermomètre électronique', 0], ['Le bouton poussoir', 0], ['Le micro', 0], ['Le moteur des roues', 1], ['La pince', 1], ['La lampe (DEL)', 1], ['Le haut-parleur', 1], ['Le bras articulé', 1], ['L’hélice du drone', 1]];

const ROBOT_QUIZ = [
  ['Qu’est-ce qui permet au robot de « sentir » un obstacle ?', 'Un capteur', ['Une roue', 'Une pile'], 'Le capteur mesure quelque chose autour du robot.'],
  ['Qui décide de ce que fait un robot ?', 'Le programme écrit par des personnes', ['Le robot tout seul, comme il veut', 'La pile'], 'Le robot suit ses instructions.'],
  ['Une porte s’ouvre quand quelqu’un approche. C’est grâce…', 'à un capteur de présence', ['à une horloge', 'au hasard'], 'Si une personne est détectée, alors le moteur ouvre.'],
  ['« Si le sol est sec, alors arroser » est…', 'une condition', ['une boucle', 'un capteur'], 'L’action dépend d’une information.'],
  ['Répéter 4 fois « avancer puis tourner à droite » dessine…', 'un carré', ['un triangle', 'une ligne droite'], 'C’est une boucle.'],
  ['D’où un robot mobile tire-t-il souvent son énergie ?', 'D’une batterie', ['De son programme', 'De ses capteurs'], 'Sans énergie, les moteurs ne tournent pas.'],
  ['Lequel peut être un robot ?', 'Un aspirateur autonome', ['Un balai', 'Une chaise'], 'Il perçoit, décide selon un programme et agit.']
];

/* ================= Physique ================= */
const GAP = [['Une clé en métal', true], ['Du papier aluminium', true], ['Une cuillère en inox', true], ['Une pièce de monnaie', true], ['Une règle en plastique', false], ['Un bâton de bois sec', false], ['Une gomme', false], ['Un verre', false]];

function circuitTab(body) {
  let closed = false;
  let item = null;
  body.innerHTML = `
    <p class="disc-question">Ferme l’interrupteur, puis place un objet dans le trou. La lampe s’allume-t-elle ?</p>
    <svg class="circuit" viewBox="0 0 400 240" role="img" aria-label="Circuit avec une pile, une lampe, un interrupteur et un trou">
      <path class="wire" d="M60 100V40H170M230 40H340V95M340 145V200H250M150 200H60V140"/>
      <rect x="35" y="100" width="50" height="40" rx="6" fill="#f5b700"/><text x="60" y="126" text-anchor="middle">pile</text>
      <circle class="bulb" cx="340" cy="120" r="26"/><text x="340" y="127" text-anchor="middle">💡</text>
      <circle cx="170" cy="40" r="7"/><circle cx="230" cy="40" r="7"/><path class="switch" d="M170 40L222 12"/>
      <circle cx="150" cy="200" r="7"/><circle cx="250" cy="200" r="7"/><text class="gap-label" x="200" y="190" text-anchor="middle">?</text><path class="gap-bar" d="M150 200H250"/>
    </svg>
    <div class="map-chips"><button type="button" data-act="switch">Fermer l’interrupteur</button></div>
    <div class="disc-choices">${GAP.map((g, i) => `<button type="button" class="disc-choice" data-gap="${i}">${g[0]}</button>`).join('')}</div>
    <p class="disc-feedback" aria-live="polite"></p>
    <p class="disc-note">⚠️ On fait ces essais avec une petite pile, jamais avec une prise de courant.</p>`;
  const svg = body.querySelector('svg');
  const update = () => {
    const lit = closed && item && item[1];
    svg.classList.toggle('is-closed', closed);
    svg.classList.toggle('is-lit', Boolean(lit));
    svg.classList.toggle('has-item', Boolean(item));
    body.querySelector('.gap-label').textContent = item ? item[0] : '?';
    body.querySelector('[data-act="switch"]').textContent = closed ? 'Ouvrir l’interrupteur' : 'Fermer l’interrupteur';
    let message = 'Il manque un objet dans le trou : la boucle n’est pas fermée.';
    if (item) message = !closed ? 'L’interrupteur est ouvert : le courant ne passe pas.' : lit ? `${item[0]} laisse passer le courant : c’est un conducteur.` : `${item[0]} ne laisse pas passer le courant : c’est un isolant.`;
    say(body.querySelector('.disc-feedback'), message, lit ? true : undefined);
    if (lit) sfx('star');
  };
  body.querySelector('[data-act="switch"]').addEventListener('click', () => { closed = !closed; sfx('tick'); update(); });
  body.querySelectorAll('[data-gap]').forEach((b) => b.addEventListener('click', () => { item = GAP[b.dataset.gap]; sfx('drop'); update(); }));
}

const OBJECTS = [['🍎', 'Une pomme', true], ['🪨', 'Un caillou', false], ['🪵', 'Une bûche en bois', true], ['🪙', 'Une pièce de monnaie', false], ['🔑', 'Une clé en métal', false], ['🧊', 'Un glaçon', true], ['🍊', 'Une orange avec sa peau', true], ['🚢', 'Un grand bateau en acier', true], ['⚽', 'Un ballon gonflé', true], ['🥄', 'Une cuillère en métal', false], ['🔩', 'Une vis', false], ['🦆', 'Un canard en plastique', true]];

function floatTab(body) {
  const list = shuffle(OBJECTS).slice(0, 6);
  let n = 0;
  let score = 0;
  const show = () => {
    if (n >= list.length) {
      body.innerHTML = `<p class="disc-score">⭐ ${score} / ${list.length}</p><button type="button" class="btn-primary disc-again">Rejouer</button>`;
      body.querySelector('.disc-again').addEventListener('click', () => floatTab(body));
      return;
    }
    const [icon, name, floats] = list[n];
    body.innerHTML = `
      <p class="disc-question">${name} : flotte ou coule ? Devine d’abord, puis regarde.</p>
      <div class="tank"><span class="tank-object">${icon}</span><i class="tank-water"></i></div>
      <div class="disc-choices"><button type="button" class="disc-choice" data-guess="1">🛟 Ça flotte</button><button type="button" class="disc-choice" data-guess="0">⚓ Ça coule</button></div>
      <p class="disc-feedback" aria-live="polite"></p>
      <button type="button" class="btn-primary disc-next" hidden>Continuer</button>`;
    const buttons = body.querySelectorAll('[data-guess]');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((x) => { x.disabled = true; });
      const ok = (b.dataset.guess === '1') === floats;
      body.querySelector('.tank-object').classList.add(floats ? 'is-floating' : 'is-sinking');
      sfx('drop');
      if (ok) { score++; setTimeout(() => reward(b), 700); }
      const why = name.includes('bateau') ? 'Il est en acier, mais creux et plein d’air : sa forme le fait flotter.' : name.includes('glaçon') ? 'La glace est un peu plus légère que l’eau liquide.' : floats ? 'À volume égal, il est plus léger que l’eau.' : 'À volume égal, il est plus lourd que l’eau.';
      say(body.querySelector('.disc-feedback'), `${ok ? 'Bien deviné.' : 'Surprise.'} ${why}`, ok);
      body.querySelector('.disc-next').hidden = false;
    }));
    body.querySelector('.disc-next').addEventListener('click', () => { n++; show(); });
  };
  show();
}

function leverTab(body) {
  const mass = rand(1, 3) * 2;
  const dist = rand(1, 3);
  const mine = [1, 2, 3, 4, 6, 12].filter((m) => Number.isInteger((mass * dist) / m) && (mass * dist) / m <= 6);
  const my = mine[rand(0, mine.length - 1)];
  let d = 0;
  let won = false;
  body.innerHTML = `
    <p class="disc-question">À gauche, ${mass} kg à la case ${dist}. Tu as ${my} kg : sur quelle case les poser à droite pour équilibrer la balançoire ?</p>
    <div class="lever"><div class="lever-bar"><span class="lever-load" style="left:${50 - dist * 7.5}%">${mass} kg</span><span class="lever-load lever-mine" hidden>${my} kg</span></div><i class="lever-foot"></i></div>
    <div class="lever-cases">${[1, 2, 3, 4, 5, 6].map((c) => `<button type="button" data-case="${c}">${c}</button>`).join('')}</div>
    <p class="disc-feedback" aria-live="polite"></p>
    <button type="button" class="btn-secondary disc-again">Autre défi</button>`;
  const bar = body.querySelector('.lever-bar');
  const tilt = () => { bar.style.transform = `rotate(${Math.max(-12, Math.min(12, (d * my - mass * dist) * 1.6))}deg)`; };
  tilt();
  body.querySelectorAll('[data-case]').forEach((b) => b.addEventListener('click', () => {
    d = Number(b.dataset.case);
    const load = body.querySelector('.lever-mine');
    load.hidden = false;
    load.style.left = `${50 + d * 7.5}%`;
    sfx('drop');
    tilt();
    const diff = d * my - mass * dist;
    say(body.querySelector('.disc-feedback'), diff === 0 ? `Équilibre : ${mass} × ${dist} = ${my} × ${d}.` : diff > 0 ? 'Le côté droit descend : rapproche ton poids du centre.' : 'Le côté gauche reste en bas : éloigne ton poids du centre.', diff === 0);
    if (!diff && !won) { won = true; reward(b, 4); }
  }));
  body.querySelector('.disc-again').addEventListener('click', () => leverTab(body));
}

function waterTab(body) {
  body.innerHTML = `
    <p class="disc-question">Change la température et observe les particules d’eau.</p>
    <div class="water-box">${Array.from({ length: 30 }, (_, i) => `<i style="--i:${i};--col:${i % 6};--row:${Math.floor(i / 6)}"></i>`).join('')}</div>
    <p class="water-state" aria-live="polite"></p>
    <input type="range" class="water-temp" min="-20" max="120" step="5" value="20" aria-label="Température en degrés">
    <p class="disc-note">Repères pour de l’eau pure, à la pression habituelle au niveau de la mer : elle gèle à 0 °C et bout à 100 °C.</p>`;
  const box = body.querySelector('.water-box');
  const input = body.querySelector('input');
  let previous = '';
  const update = () => {
    const t = Number(input.value);
    const state = t < 0 ? 'solid' : t === 0 ? 'melt' : t < 100 ? 'liquid' : t === 100 ? 'boil' : 'gas';
    box.dataset.state = state;
    body.querySelector('.water-state').textContent = `${t} °C : ${{ solid: 'solide (glace). Les particules sont rangées et bougent peu.', melt: 'la glace fond, ou l’eau gèle.', liquid: 'liquide. Les particules glissent les unes sur les autres.', boil: 'l’eau bout : elle se transforme en vapeur.', gas: 'gaz (vapeur d’eau). Les particules sont éloignées et rapides.' }[state]}`;
    if (previous && previous !== state) sfx('pop');
    previous = state;
  };
  input.addEventListener('input', update);
  update();
}

function shadowTab(body) {
  body.innerHTML = `
    <p class="disc-question">Déplace le Soleil et observe l’ombre de l’arbre.</p>
    <svg class="shadow-scene" viewBox="0 0 400 220" role="img" aria-label="Le Soleil, un arbre et son ombre">
      <rect width="400" height="180" fill="#cfeaff"/><rect y="180" width="400" height="40" fill="#8fcf6a"/>
      <polygon class="shade" fill="#1f3d1a" opacity=".45"/>
      <text x="200" y="182" text-anchor="middle" font-size="70">🌳</text><text class="sun" text-anchor="middle" font-size="36">☀️</text>
    </svg>
    <input type="range" min="15" max="165" step="1" value="45" aria-label="Position du Soleil">
    <p class="disc-feedback" aria-live="polite"></p>`;
  const input = body.querySelector('input');
  const update = () => {
    const angle = (Number(input.value) * Math.PI) / 180;
    const sun = body.querySelector('.sun');
    sun.setAttribute('x', 200 - Math.cos(angle) * 170);
    sun.setAttribute('y', 188 - Math.sin(angle) * 150);
    const length = Math.max(-180, Math.min(180, 50 / Math.tan(angle)));
    body.querySelector('.shade').setAttribute('points', `186,182 214,182 ${206 + length},196 ${194 + length},196`);
    say(body.querySelector('.disc-feedback'), Math.abs(length) < 20 ? 'Soleil haut : l’ombre est courte.' : `Soleil bas : l’ombre est longue, du côté opposé au Soleil.`);
  };
  input.addEventListener('input', update);
  update();
}

const PHYSICS_QUIZ = [
  ['Pour que la lampe s’allume, le circuit doit être…', 'fermé', ['ouvert', 'coupé'], 'Le courant a besoin d’une boucle complète.'],
  ['Quand l’eau gèle, elle passe…', 'de liquide à solide', ['de solide à liquide', 'de liquide à gaz'], 'C’est la solidification.'],
  ['L’eau qui disparaît d’une flaque au soleil…', 's’évapore', ['fond', 'gèle'], 'Elle devient de la vapeur d’eau, un gaz invisible.'],
  ['Quelle force fait tomber la pomme ?', 'La pesanteur (la gravité)', ['Le magnétisme', 'Le vent'], 'La Terre attire les objets vers elle.'],
  ['Un aimant attire…', 'un clou en fer', ['une gomme', 'un bâton de bois'], 'Il n’attire pas tous les métaux : l’aluminium n’est pas attiré.'],
  ['D’où vient l’ombre ?', 'Un objet bloque la lumière', ['Le sol change de couleur', 'L’air se refroidit'], 'La lumière se propage en ligne droite.'],
  ['Le son d’une guitare vient…', 'de la vibration des cordes', ['de la couleur du bois', 'de la lumière'], 'La vibration se transmet dans l’air jusqu’à l’oreille.'],
  ['Laquelle est une énergie renouvelable ?', 'Le vent', ['Le pétrole', 'Le charbon'], 'Le vent ne s’épuise pas quand on l’utilise.'],
  ['Pour mesurer une masse, on utilise…', 'une balance', ['un thermomètre', 'une règle'], 'La masse se mesure en grammes ou en kilogrammes.']
];

/** Onglet des leçons de l’atelier. */
function lessonsTab(body, atelier) {
  body.innerHTML = `<div class="lessons">${atelierLessons(atelier).map((l) => lessonItem(l)).join('')}</div>`;
  bindLessonAudio(body);
}

import { physicsTabs, physicsQuestions } from './physicsPlus.js';
import { heatRocketTabs, heatRocketQuestions } from './heatRocket.js';
import { aiLab } from './aiLab.js';

const LABS = {
  ia: aiLab,
  geo: GEO_LAB,
  info: {
    icon: '💻', title: 'L’atelier informatique', tabs: [
      { label: '📖 Leçons', render: (b) => lessonsTab(b, 'info') },
      { label: '💡 Le binaire', render: binaryTab },
      { label: '🕵️ Message secret', render: secretTab },
      { label: '📊 Trier', render: bubbleTab },
      { label: '🖨️ Les appareils', render: (b) => sorting(b, { prompt: 'Cet élément sert à…', bins: ['Faire entrer', 'Faire sortir', 'Garder en mémoire'], items: PARTS }) },
      { label: '❓ Quiz et prudence', render: (b) => quiz(b, INFO_QUIZ) }
    ]
  },
  robot: {
    icon: '🤖', title: 'L’atelier robotique', tabs: [
      { label: '📖 Leçons', render: (b) => lessonsTab(b, 'robot') },
      { label: '🎮 Programmer le robot', render: (b) => robotTab(b) },
      { label: '🔌 Capteur ou action ?', render: (b) => sorting(b, { prompt: 'Cette pièce sert au robot à…', bins: ['Percevoir (capteur)', 'Agir (actionneur)'], items: PIECES }) },
      { label: '🔁 Le bon ordre', render: (b) => ordering(b, { prompt: 'Le robot arrose une plante. Remets ses étapes dans l’ordre.', items: ['Mesurer l’humidité de la terre', 'Vérifier : la terre est-elle sèche ?', 'Ouvrir l’eau', 'Attendre quelques secondes', 'Fermer l’eau'], done: 'Bravo : percevoir, décider, agir.' }) },
      { label: '❓ Quiz', render: (b) => quiz(b, ROBOT_QUIZ) }
    ]
  },
  physique: {
    icon: '🔬', title: 'Le labo de physique', tabs: [
      { label: '📖 Leçons', render: (b) => lessonsTab(b, 'physique') },
      { label: '🔋 Circuit', render: circuitTab },
      { label: '🛟 Flotte ou coule', render: floatTab },
      { label: '⚖️ Balançoire', render: leverTab },
      { label: '🧊 Les états de l’eau', render: waterTab },
      { label: '🌳 Les ombres', render: shadowTab },
      ...heatRocketTabs,
      ...physicsTabs,
      { label: '❓ Quiz', render: (b) => quiz(b, [...PHYSICS_QUIZ, ...physicsQuestions, ...heatRocketQuestions]) }
    ]
  }
};

export function renderLabScreen(container, params, navigate) {
  const lab = LABS[params.lab] || LABS.info;
  setGeoGrade(params.grade);
  shell(container, { ...lab, onBack: () => navigate('hub', { grade: params.grade }) });
}
