// Labo de physique : dilatation, fusion et ébullition, fusée.
// Modèles simplifiés ; chaque hypothèse utile est dite à l’enfant.
import { experiment } from './physicsPlus.js';
import { reward, say, rand } from './discoverKit.js';
import { reduceMotion } from './accessState.js';
import { sfx } from './soundManager.js';

const fr = (n, d = 1) => Number(n.toFixed(d)).toLocaleString('fr-FR');
const label = (x, y, t, c = '#173655', anchor = 'middle', size = 14) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${c}">${t}</text>`;

/* ================= Dilatation ================= */
const STEEL = 0.012; // mm par mètre et par degré
/** Masse d’un mètre cube d’eau (kg) selon la température, formule de Kell simplifiée. */
const density = (t) => 1000 * (1 - ((t + 288.9414) * (t - 3.9863) ** 2) / (508929.2 * (t + 68.12963)));
export const poolGain = (t) => 75000 * (density(15) / density(t) - 1); // litres, pour 75 m³ à 15 °C

const EXPANSION = [
  {
    name: 'Le pont', icon: '🌉', ask: 'Un pont en acier est posé un jour où il fait 10 °C. Laisse-lui assez de place pour l’été.',
    inputs: [['Température', -10, 40, 5, 10, '°C'], ['Longueur du pont', 50, 200, 50, 100, 'm'], ['Espace laissé au bout', 0, 10, 1, 2, 'cm']],
    draw: ([t, l, gap]) => {
      const grow = (STEEL * l * (t - 10)) / 10; // cm
      const left = gap - grow;
      const stuck = left < -0.001;
      const end = 262 - Math.max(0, left) * 8;
      return [`<rect y="112" width="320" height="38" fill="#6fb7dd"/><rect width="26" height="150" fill="#8a7a6a"/><rect x="262" y="52" width="58" height="98" fill="#8a7a6a"/>
        <path d="M90 74V130M180 74V130" stroke="#6b7785" stroke-width="12"/>
        <rect x="26" y="56" width="${end - 26}" height="18" fill="${stuck ? '#c0392b' : '#3b5b78'}"/>
        <text x="110" y="52" font-size="24">🚗</text>${label(160, 20, stuck ? 'Aïe, le pont pousse contre le bord' : `Espace restant : ${fr(left)} cm`, stuck ? '#a52f2f' : '#173655')}`,
      `Le pont ${Math.abs(grow) < 0.001 ? 'garde sa longueur' : `${grow > 0 ? 's’allonge' : 'raccourcit'} de ${fr(Math.abs(grow))} cm`}`];
    },
    goal: 'Choisis un pont de 100 m et monte à 40 °C. Quel est le plus petit espace, en centimètres entiers, qui suffit ? Essaie ensuite avec 200 m.',
    why: '4 cm pour 100 m (il s’allonge de 3,6 cm) et 8 cm pour 200 m (7,2 cm). Cet espace s’appelle un joint de dilatation. Sur le dessin, il est très agrandi.'
  },
  {
    name: 'La ferraille', icon: '🔩', ask: 'Quatre barres de 10 m sont à 10 °C. Chauffe-les : laquelle s’allonge le plus ?',
    inputs: [['Température', 10, 80, 10, 10, '°C']],
    draw: ([t]) => {
      const bars = [['Acier', STEEL, '#4c6a88'], ['Béton', 0.010, '#8b8b86'], ['Aluminium', 0.023, '#5f8fa8'], ['Verre', 0.009, '#2f8f83']];
      return [`<path d="M170 8V142" stroke="#264661" stroke-dasharray="4 4"/>` + bars.map(([name, k, color], i) => {
        const mm = k * 10 * (t - 10);
        const y = 12 + i * 33;
        return `<rect x="84" y="${y}" width="${86 + mm * 4}" height="22" rx="4" fill="${color}"/>${label(78, y + 16, name, '#173655', 'end')}${label(178 + mm * 4, y + 16, `+${fr(mm)} mm`, '#173655', 'start')}`;
      }).join(''), t === 10 ? 'Toutes les barres mesurent 10 m' : `À ${t} °C, l’acier a gagné ${fr(STEEL * 10 * (t - 10))} mm`];
    },
    goal: 'Monte à 80 °C et compare l’acier et le béton. Pourquoi est-ce pratique pour construire ?',
    why: 'L’acier et le béton s’allongent presque autant. On peut donc glisser des barres d’acier, le ferraillage, dans le béton : c’est le béton armé. L’aluminium s’allonge presque deux fois plus que l’acier. Les allongements sont très agrandis sur le dessin.'
  },
  {
    name: 'La piscine', icon: '🏊', ask: 'Cette piscine contient 75 m³ d’eau à 15 °C. Que fait le niveau quand l’eau se réchauffe ?',
    inputs: [['Température de l’eau', 10, 35, 5, 15, '°C']],
    draw: ([t]) => {
      const litres = poolGain(t);
      const mm = litres / 50; // surface : 10 m × 5 m
      const y = 64 - mm * 4;
      return [`<path d="M30 30V134H290V30" fill="none" stroke="#7d8b97" stroke-width="10"/><rect x="35" y="${y}" width="250" height="${129 - y}" fill="#3fa9dc"/>
        <path d="M35 64H285" stroke="#173655" stroke-width="2" stroke-dasharray="6 5"/>${label(160, 112, 'niveau à 15 °C : en pointillés', '#08263b')}<text x="70" y="${y + 9}" font-size="26">🛟</text>`,
      t === 15 ? 'Niveau de départ' : `${litres > 0 ? '+' : '−'}${fr(Math.abs(litres), 0)} litres environ, niveau ${litres > 0 ? 'plus haut' : 'plus bas'} de ${fr(Math.abs(mm))} mm`];
    },
    goal: 'Passe de 15 à 30 °C. Le niveau monte-t-il de quelques millimètres ou de quelques mètres ?',
    why: 'Environ 5 mm. L’eau se dilate, mais très peu : on agrandit le mouvement sur le dessin. Dans une vraie piscine, l’évaporation fait souvent baisser le niveau davantage.'
  }
];

function expansionTab(body) {
  body.innerHTML = `<div class="junior"><div class="map-chips" role="group" aria-label="Choisir une expérience">${EXPANSION.map((e, i) => `<button type="button" data-exp="${i}">${e.icon} ${e.name}</button>`).join('')}</div></div><div data-stage></div>`;
  const open = (i) => {
    body.querySelectorAll('[data-exp]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.exp) === i)));
    experiment(body.querySelector('[data-stage]'), EXPANSION[i]);
  };
  body.querySelectorAll('[data-exp]').forEach((b) => b.addEventListener('click', () => { sfx('tick'); open(Number(b.dataset.exp)); }));
  open(0);
}

/* ================= Fusion et ébullition ================= */
// [nom, symbole, fusion, ébullition, avec article]. La roche est un mélange : elle fond sur un intervalle.
export const MATERIALS = [
  { name: 'Azote', it: 'l’azote', icon: '💨', melt: -210, boil: -196, info: 'C’est le gaz principal de l’air.' },
  { name: 'Eau', it: 'l’eau', icon: '💧', melt: 0, boil: 100, info: 'Solide, on l’appelle la glace.' },
  { name: 'Plomb', it: 'le plomb', icon: '⚫', melt: 327, boil: 1749, info: 'Il fond facilement pour un métal, mais il est toxique.' },
  { name: 'Aluminium', it: 'l’aluminium', icon: '🥫', melt: 660, boil: 2519, info: 'On fond les canettes pour les recycler.' },
  { name: 'Or', it: 'l’or', icon: '🪙', melt: 1064, boil: 2856, info: 'Les bijoutiers le font fondre pour lui donner une forme.' },
  { name: 'Roche', it: 'la roche', icon: '🪨', melt: 1000, melted: 1200, info: 'Ici, du basalte. C’est un mélange : il fond peu à peu, entre 1 000 et 1 200 °C environ, et devient de la lave.' },
  { name: 'Fer', it: 'le fer', icon: '🔩', melt: 1538, boil: 2861, info: 'Dans les hauts fourneaux, il coule comme un liquide.' },
  { name: 'Tungstène', it: 'le tungstène', icon: '💡', melt: 3422, boil: 5555, info: 'C’est le métal qui fond à la température la plus élevée.' }
];
// Petits pas près de 0 °C, grands pas dans le four
const TEMPS = [-220, -210, -205, -200, -196, -180, -150, -100, -50, -20, -10, 0, 10, 20, 50, 80, 100, 120, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1800, 2000, 2200, 2400, 2600, 2800, 2900, 3000, 3200, 3400, 3500, 4000, 4500, 5000, 5500, 5600, 6000];

/** solid, melt, liquid, boil ou gas ; « unknown » pour la roche au-delà de ce qu’on affirme. */
export function stateAt(m, t) {
  if (m.melted) return t < m.melt ? 'solid' : t < m.melted ? 'melt' : t <= 2000 ? 'liquid' : 'unknown';
  return t < m.melt ? 'solid' : t === m.melt ? 'melt' : t < m.boil ? 'liquid' : t === m.boil ? 'boil' : 'gas';
}
const STATES = { solid: 'Solide', melt: 'En train de fondre', liquid: 'Liquide', boil: 'En train de bouillir', gas: 'Gaz', unknown: 'Trop chaud pour ce modèle' };
const deg = (t) => `${String(t).replace('-', '−').replace(/(\d)(?=(\d{3})$)/, '$1 ')} °C`;

function meltingTab(body) {
  body.innerHTML = `<div class="junior">
    <p class="disc-question">Règle le four, du grand froid à la fournaise. Qui est solide, liquide ou gazeux ?</p>
    <p class="science-result" aria-live="polite"></p>
    <input type="range" min="0" max="${TEMPS.length - 1}" value="${TEMPS.indexOf(20)}" aria-label="Température du four">
    <div class="melt-grid">${MATERIALS.map((m, i) => `<button type="button" class="melt-card" data-mat="${i}"><span aria-hidden="true">${m.icon}</span><strong>${m.name}</strong><small></small></button>`).join('')}</div>
    <div class="water-box melt-box" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => `<i style="--i:${i};--col:${i % 6};--row:${Math.floor(i / 6)}"></i>`).join('')}</div>
    <p class="water-state" aria-live="polite"></p>
    <div class="mission"><strong>Le défi du four</strong><p data-ask></p>
      <div class="map-chips">${[['solid', 'Solide'], ['liquid', 'Liquide'], ['gas', 'Gaz']].map(([id, t]) => `<button type="button" data-answer="${id}">${t}</button>`).join('')}</div>
      <p class="disc-feedback" aria-live="polite"></p><button type="button" class="btn-secondary" data-next hidden>Autre défi</button></div>
    <p class="disc-note">Températures arrondies, à la pression habituelle au niveau de la mer. Ne fais jamais fondre de métal ni de plastique à la maison.</p></div>`;
  const q = (s) => body.querySelector(s);
  const input = q('input');
  let chosen = 1;
  const update = () => {
    const t = TEMPS[input.value];
    input.setAttribute('aria-valuetext', deg(t));
    q('.science-result').textContent = `🌡️ ${deg(t)}`;
    body.querySelectorAll('[data-mat]').forEach((b, i) => {
      const s = stateAt(MATERIALS[i], t);
      b.dataset.state = s;
      b.querySelector('small').textContent = STATES[s];
      b.setAttribute('aria-pressed', String(i === chosen));
    });
    const m = MATERIALS[chosen];
    const s = stateAt(m, t);
    q('.melt-box').dataset.state = s === 'unknown' ? 'liquid' : s;
    q('.water-state').textContent = `${m.name} : ${STATES[s].toLowerCase()}. ${m.melted ? '' : `Fusion vers ${deg(m.melt)}, ébullition vers ${deg(m.boil)}. `}${m.info}`;
  };
  input.addEventListener('input', update);
  body.querySelectorAll('[data-mat]').forEach((b) => b.addEventListener('click', () => { chosen = Number(b.dataset.mat); sfx('tick'); update(); }));

  let last = '';
  const answers = [...body.querySelectorAll('[data-answer]')];
  const challenge = () => {
    let m; let t; let s;
    do {
      m = MATERIALS[rand(0, MATERIALS.length - 1)];
      t = TEMPS[rand(0, TEMPS.length - 1)];
      s = stateAt(m, t);
    } while (!['solid', 'liquid', 'gas'].includes(s) || m.name === last);
    last = m.name;
    q('[data-ask]').textContent = m.melted
      ? `Le basalte fond entre 1 000 et 1 200 °C environ. À ${deg(t)}, il est…`
      : `${m.it[0].toUpperCase()}${m.it.slice(1)} : fusion vers ${deg(m.melt)}, ébullition vers ${deg(m.boil)}. À ${deg(t)}, c’est…`;
    say(q('.disc-feedback'), '');
    q('[data-next]').hidden = true;
    answers.forEach((b) => {
      b.disabled = false;
      b.onclick = () => {
        const ok = b.dataset.answer === s;
        answers.forEach((x) => { x.disabled = true; });
        if (ok) reward(b); else sfx('drop');
        const why = s === 'solid' ? 'il ne fait pas assez chaud pour le faire fondre' : s === 'gas' ? 'la température d’ébullition est dépassée' : m.melted ? 'la fusion est terminée' : 'on est entre la fusion et l’ébullition';
        say(q('.disc-feedback'), `${ok ? 'Bravo' : 'Pas tout à fait'} : ${STATES[s].toLowerCase()}, car ${why}.`, ok);
        q('[data-next]').hidden = false;
      };
    });
  };
  q('[data-next]').addEventListener('click', challenge);
  update();
  challenge();
}

/* ================= Raclette à la bougie ================= */
// Températures indicatives : la cire et le fromage sont des mélanges, ils n’ont pas une température de fusion unique.
const ROOM = 20;
const waxState = (t) => (t < 50 ? 'solide' : t < 60 ? 'entre les deux' : 'liquide');
const cheeseState = (t) => (t < 30 ? 'ferme' : t < 60 ? 'ramolli' : 'coulant');
const RACLETTE_STEPS = ['Faire fondre la cire', 'Faire couler le fromage', 'Éteindre, puis attendre que les deux durcissent'];

function racletteTab(body) {
  body.innerHTML = `<div class="junior">
    <p class="disc-question">Allume les bougies sous le fromage, puis éteins-les. Qui fond ? Qui durcit ?</p>
    <svg class="science-view" viewBox="0 0 320 200" role="img" aria-label="Un poêlon à raclette au-dessus de deux bougies"></svg>
    <p class="science-result" aria-live="off"></p>
    <div class="map-chips"><button type="button" class="btn-primary" data-fire>🔥 Allumer les bougies</button></div>
    <p class="disc-feedback" aria-live="polite"></p>
    <div class="mission"><strong>Tes missions</strong><ul class="rocket-missions">${RACLETTE_STEPS.map((t) => `<li>${t}</li>`).join('')}</ul>
      <details><summary>Voir l’explication</summary>
      <p>Avec la chaleur, la cire solide devient liquide : c’est la fusion. Quand elle refroidit, elle redevient solide : c’est la solidification.</p>
      <p>Le fromage est un mélange. Son gras fond d’abord, vers 30 °C, puis le reste se ramollit et il coule vers 60 °C. En refroidissant, il redevient ferme, mais pas exactement comme avant : sa forme et sa texture ont changé.</p>
      <p>La bougie raccourcit pour une autre raison : une partie de la cire brûle dans la flamme. Cette cire-là ne revient pas.</p></details></div>
    <p class="disc-note">Le temps est accéléré et les températures sont indicatives. À la maison, on allume les bougies avec un adulte, et on ne touche ni la flamme, ni la cire chaude, ni le poêlon.</p></div>`;
  const root = body.firstElementChild;
  const q = (s) => root.querySelector(s);
  const done = new Set();
  let wax = ROOM; let cheese = ROOM; let lit = false; let frame = 0; let before = 0; let said = ''; let spread = 0;

  const draw = (tick = 0) => {
    const melt = Math.max(0, Math.min(1, (wax - 50) / 10)); // part de cire fondue
    const flow = Math.max(0, Math.min(1, (cheese - 30) / 30)); // de ferme à coulant
    spread = Math.max(spread, flow); // le fromage étalé durcit sans reprendre sa forme
    const half = 42 + spread * 30; const top = 40 + spread * 13; const r = 3 + spread * 7;
    const tip = 104 + (tick % 2) * 4;
    const candle = (x) => `<rect x="${x - 30}" y="146" width="60" height="34" fill="#f6ecd2"/>
      <rect x="${x - 30}" y="146" width="60" height="${melt * 28}" fill="#f2b84b"/>
      <path d="M${x - 32} 144V182H${x + 32}V144" fill="none" stroke="#8695a3" stroke-width="4"/><path d="M${x} 148V136" stroke="#333" stroke-width="2.5"/>
      ${lit ? `<path d="M${x} ${tip}Q${x + 14} 128 ${x} 138Q${x - 14} 128 ${x} ${tip}Z" fill="#ff8a1f"/><path d="M${x} 118Q${x + 6} 131 ${x} 136Q${x - 6} 131 ${x} 118Z" fill="#ffe45c"/>` : ''}`;
    q('svg').innerHTML = `<rect y="182" width="320" height="18" fill="#dcb78c"/>
      <path d="M52 182V76M252 182V76" stroke="#6b7785" stroke-width="6"/>
      <path d="M252 74H312" stroke="#7a4a2b" stroke-width="11" stroke-linecap="round"/>
      <rect x="${152 - half}" y="${top}" width="${half * 2}" height="${68 - top}" rx="${r}" fill="${flow > 0.5 ? '#ffd04f' : '#f7dc86'}" stroke="#c98f22" stroke-width="2"/>
      <path d="M54 54V72H250V54" fill="none" stroke="#2f3a45" stroke-width="8" stroke-linejoin="round"/>
      ${candle(104)}${candle(200)}
      ${label(152, 24, `Fromage : ${cheeseState(cheese)}`)}${label(152, 196, `Cire : ${waxState(wax)}`, '#2b1608')}`;
    q('.science-result').textContent = `Cire : ${fr(wax, 0)} °C · Fromage : ${fr(cheese, 0)} °C`;
  };
  const check = () => {
    const now = [wax >= 60, cheese >= 60, !lit && done.has(0) && done.has(1) && wax < 50 && cheese < 30];
    const fresh = now.map((ok, i) => (ok && !done.has(i) ? i : -1)).filter((i) => i >= 0);
    fresh.forEach((i) => { done.add(i); root.querySelectorAll('.rocket-missions li')[i].classList.add('is-done'); });
    if (fresh.length) reward(q('[data-fire]'), fresh.length * 2);
    let text = '';
    if (lit && wax >= 60 && cheese >= 60) text = 'La cire est liquide et le fromage coule. Éteins les bougies pour voir la suite.';
    else if (lit && wax >= 60) text = 'La cire a fondu. Le fromage, lui, se ramollit encore.';
    else if (!lit && done.has(0) && done.has(1) && wax < 50 && cheese < 30) text = 'Tout a durci. La cire est redevenue solide. Le fromage est ferme, mais il n’est plus tout à fait comme avant.';
    if (text && text !== said) { said = text; say(q('.disc-feedback'), text, true); }
  };
  const step = (now) => {
    if (!root.isConnected) return;
    const dt = Math.max(0, Math.min(0.1, (now - before) / 1000)); before = now;
    wax += ((lit ? 75 : ROOM) - wax) * (dt / 2.5);
    cheese += ((lit ? 80 : ROOM) - cheese) * (dt / 3.5);
    draw(Math.floor(now / 180)); check();
    if (lit || cheese > ROOM + 0.5) frame = requestAnimationFrame(step);
  };
  q('[data-fire]').addEventListener('click', () => {
    lit = !lit; said = '';
    q('[data-fire]').textContent = lit ? '💨 Éteindre les bougies' : '🔥 Allumer les bougies';
    say(q('.disc-feedback'), lit ? 'La chaleur monte…' : 'Tout refroidit…');
    sfx('tick');
    cancelAnimationFrame(frame);
    if (reduceMotion()) { wax = lit ? 75 : ROOM; cheese = lit ? 80 : ROOM; draw(); check(); return; }
    before = performance.now();
    frame = requestAnimationFrame(step);
  });
  draw();
}

/* ================= Fusée ================= */
const EMPTY = 5; // tonnes : fusée sans carburant ni chargement
const JET = 2000; // vitesse des gaz, en m/s
export const WORLDS = { terre: { name: 'Terre', g: 9.81, r: 6371000 }, lune: { name: 'Lune', g: 1.62, r: 1737000 } };

/** Montée verticale sans air. Poussée en kN, masses en tonnes. Renvoie les points [temps, altitude, vitesse, moteur]. */
export function flight({ thrust, fuel, cargo, world = 'terre' }) {
  const { g, r } = WORLDS[world];
  const weight = (EMPTY + fuel + cargo) * g;
  if (thrust <= weight) return { lifts: false, weight, points: [], top: 0 };
  const dt = 0.1;
  const flow = thrust / JET; // tonnes par seconde
  let m = EMPTY + fuel + cargo; let left = fuel; let h = 0; let v = 0; let t = 0;
  const points = [[0, 0, 0, true]];
  let escaped = false;
  while (t < 4000) {
    const on = left > 0;
    const burn = on ? Math.min(flow * dt, left) : 0;
    const a = (on ? (thrust * (burn / (flow * dt))) / (m - burn / 2) : 0) - g * (r / (r + h)) ** 2;
    h += v * dt + (a * dt * dt) / 2;
    v += a * dt; t += dt; m -= burn; left -= burn;
    if (left < 1e-9) left = 0;
    points.push([t, h, v, left > 0]);
    if (!left && v * v >= (2 * g * r * r) / (r + h)) { escaped = true; break; }
    if (!left && v <= 0) break;
  }
  return { lifts: true, weight, points, top: h, escaped, burnTime: fuel / flow };
}

const MISSIONS = [
  ['Décoller de la Terre', (p, f) => p.world === 'terre' && f.lifts],
  ['Dépasser 100 km depuis la Terre', (p, f) => p.world === 'terre' && f.top >= 100000],
  ['Emporter 5 tonnes au-delà de 100 km depuis la Terre', (p, f) => p.world === 'terre' && p.cargo >= 5 && f.top >= 100000]
];

function rocketTab(body) {
  body.innerHTML = `<div class="junior">
    <p class="disc-question">Règle ta fusée, puis lance-la. Peux-tu atteindre l’espace ?</p>
    <div class="map-chips" role="group" aria-label="Lieu du décollage"><button type="button" data-world="terre">🌍 Terre</button><button type="button" data-world="lune">🌙 Lune</button></div>
    <svg class="science-view rocket-view" viewBox="0 0 320 300" role="img" aria-label="La fusée et son altitude"></svg>
    <p class="science-result" aria-live="off"></p>
    <label>Poussée du moteur <output></output><input type="range" name="thrust" min="100" max="800" step="50" value="200" aria-label="Poussée du moteur"></label>
    <label>Carburant <output></output><input type="range" name="fuel" min="5" max="30" step="5" value="20" aria-label="Carburant"></label>
    <label>Chargement <output></output><input type="range" name="cargo" min="0" max="5" step="1" value="2" aria-label="Chargement"></label>
    <p class="rocket-forces"></p>
    <div class="map-chips"><button type="button" class="btn-primary" data-launch>🚀 Lancer</button></div>
    <p class="disc-feedback" aria-live="polite"></p>
    <div class="mission"><strong>Tes missions</strong><ul class="rocket-missions">${MISSIONS.map(([t]) => `<li>${t}</li>`).join('')}</ul>
      <details><summary>Comment ça marche ?</summary>
      <p>Le moteur éjecte des gaz vers le bas. En retour, les gaz poussent la fusée vers le haut. Elle décolle seulement si cette poussée est plus forte que son poids. Le kilonewton (kN) sert à mesurer ces forces.</p>
      <p>Ajouter du carburant fait pousser plus longtemps, mais alourdit la fusée au départ. Quand il est épuisé, elle continue sur son élan, puis ralentit à cause de la gravité.</p>
      <p>On parle souvent d’espace à partir de 100 km. Mais pour rester en orbite près de la Terre, il faut aussi filer sur le côté à environ 28 000 km/h. Ici, la fusée monte tout droit et on oublie l’air, qui la freinerait.</p></details></div></div>`;
  const q = (s) => body.querySelector(s);
  const svg = q('svg');
  const sliders = [...body.querySelectorAll('input')];
  const units = { thrust: 'kN', fuel: 't', cargo: 't' };
  const done = new Set();
  let world = 'terre'; let frame = 0; let timer = 0; let flying = false;
  const params = () => ({ world, ...Object.fromEntries(sliders.map((s) => [s.name, Number(s.value)])) });
  const stars = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 83) % 320}" cy="${(i * 47) % 255}" r="${i % 3 ? 1 : 1.6}" fill="#fff"/>`).join('');

  // L’échelle s’adapte au vol : le sol en bas, le point le plus haut près du bord
  const draw = (h, scale, on, tick = 0) => {
    const moon = world === 'lune';
    const y = (alt) => 262 - (alt / scale) * 222;
    const space = y(100000);
    const marks = [0.25, 0.5, 0.75, 1].map((k) => Math.round((scale * k) / 1000));
    svg.innerHTML = `<defs><linearGradient id="rk-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0b1030"/><stop offset=".55" stop-color="#23508f"/><stop offset="1" stop-color="#8fd0f5"/></linearGradient></defs>
      <rect width="320" height="300" fill="#0b1030"/>${stars}
      ${moon ? '' : `<rect y="${Math.max(0, space)}" width="320" height="${300 - Math.max(0, space)}" fill="url(#rk-sky)"/>`}
      <rect y="272" width="320" height="28" fill="${moon ? '#8d8f98' : '#3c8d4f'}"/>
      ${marks.map((km) => `<path d="M0 ${y(km * 1000)}H10" stroke="#fff" stroke-width="2"/>${label(14, y(km * 1000) + 5, `${fr(km, 0)} km`, '#fff', 'start', 13)}`).join('')}
      ${moon || space < 0 ? '' : `<path d="M84 ${space}H320" stroke="#ffd23f" stroke-width="2" stroke-dasharray="6 5"/>${label(314, space - 6, '100 km : l’espace', '#ffe27a', 'end', 13)}`}
      <g transform="translate(160 ${y(Math.min(h, scale))})">${on ? `<path d="M-7 10Q0 ${34 + (tick % 2) * 8} 7 10Z" fill="#ff8a1f"/><path d="M-4 10Q0 ${22 + (tick % 2) * 5} 4 10Z" fill="#ffe45c"/>` : ''}
        <path d="M-8 2L-15 12H-6ZM8 2L15 12H6Z" fill="#c8442d"/><path d="M0 -34Q11 -22 8 10H-8Q-11 -22 0 -34Z" fill="#f4f7fb" stroke="#31465c" stroke-width="1.5"/><circle cy="-13" r="4" fill="#3fa9dc" stroke="#31465c"/></g>`;
  };
  const forces = () => {
    const p = params();
    sliders.forEach((s) => { const t = `${s.value} ${units[s.name]}`; s.previousElementSibling.textContent = t; s.setAttribute('aria-valuetext', t.replace('kN', 'kilonewtons').replace(/ t$/, ' tonnes')); });
    body.querySelectorAll('[data-world]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.world === world)));
    const { weight } = flight(p);
    q('.rocket-forces').textContent = `Poids au départ : ${fr(weight, 0)} kN · Poussée : ${p.thrust} kN`;
  };
  const rest = () => {
    forces();
    draw(0, 120000, false);
    q('.science-result').textContent = 'Prête au décollage';
    say(q('.disc-feedback'), '');
  };
  const lock = (on) => {
    flying = on;
    [...sliders, ...body.querySelectorAll('[data-world]')].forEach((x) => { x.disabled = on; });
    q('[data-launch]').disabled = on;
  };
  const finish = (p, f) => {
    lock(false);
    q('[data-launch]').textContent = '🚀 Relancer';
    let text;
    if (!f.lifts) text = `La fusée reste au sol : son poids (${fr(f.weight, 0)} kN) est plus fort que la poussée (${p.thrust} kN). Augmente la poussée ou allège-la.`;
    else if (f.escaped) text = `Elle va si vite que la gravité de la ${WORLDS[world].name} ne la fera pas retomber.`;
    else text = `Altitude maximale : ${fr(f.top / 1000, 0)} km.${world === 'terre' ? f.top >= 100000 ? ' Tu as dépassé les 100 km.' : ' Il en faut 100 pour atteindre l’espace : change un réglage à la fois.' : ' La Lune attire six fois moins fort que la Terre.'}`;
    say(q('.disc-feedback'), text, f.lifts ? true : false);
    const fresh = MISSIONS.map(([, test], i) => (!done.has(i) && test(p, f) ? i : -1)).filter((i) => i >= 0);
    fresh.forEach((i) => { done.add(i); body.querySelectorAll('.rocket-missions li')[i].classList.add('is-done'); });
    if (fresh.length) reward(q('[data-launch]'), fresh.length * 2); else sfx(f.lifts ? 'pop' : 'drop');
  };
  const launch = () => {
    if (flying) return;
    const p = params();
    const f = flight(p);
    const scale = f.escaped ? Math.max(120000, f.top * 1.6) : Math.max(120000, f.top * 1.08);
    const caption = ([, h, v, on]) => { q('.science-result').textContent = `${on ? 'Moteur allumé' : 'Sur son élan'} · ${fr(h / 1000, 0)} km · ${fr(Math.max(0, v) * 3.6, 0)} km/h`; };
    const end = f.points[f.points.length - 1];
    lock(true);
    say(q('.disc-feedback'), '');
    if (!f.lifts) {
      draw(0, 120000, !reduceMotion());
      q('.science-result').textContent = 'Le moteur pousse…';
      timer = setTimeout(() => { if (body.isConnected) { draw(0, 120000, false); q('.science-result').textContent = 'Pas de décollage'; finish(p, f); } }, reduceMotion() ? 0 : 1200);
      return;
    }
    if (reduceMotion()) { draw(f.escaped ? scale : f.top, scale, false); caption(end); finish(p, f); return; }
    let n = 3;
    const count = () => {
      if (!body.isConnected) return;
      if (n > 0) { q('.science-result').textContent = `${n}…`; draw(0, scale, false); sfx('tick'); n--; timer = setTimeout(count, 600); return; }
      const start = performance.now();
      const step = (now) => {
        if (!body.isConnected) return;
        const k = Math.min(1, (now - start) / 7000);
        const point = f.points[Math.round(k * (f.points.length - 1))];
        draw(f.escaped ? (point[1] / f.top) * scale : point[1], scale, point[3], Math.floor(now / 90));
        caption(point);
        if (k < 1) frame = requestAnimationFrame(step); else finish(p, f);
      };
      frame = requestAnimationFrame(step);
    };
    count();
  };
  sliders.forEach((s) => s.addEventListener('input', rest));
  body.querySelectorAll('[data-world]').forEach((b) => b.addEventListener('click', () => { cancelAnimationFrame(frame); clearTimeout(timer); world = b.dataset.world; sfx('tick'); rest(); }));
  q('[data-launch]').addEventListener('click', launch);
  rest();
}

export const heatRocketTabs = [
  { label: '🌉 La dilatation', render: expansionTab },
  { label: '🔥 Fondre et bouillir', render: meltingTab },
  { label: '🧀 La raclette à la bougie', render: racletteTab },
  { label: '🚀 La fusée', render: rocketTab }
];

export const heatRocketQuestions = [
  ['En été, un pont en acier…', 's’allonge un peu', ['raccourcit', 'fond'], 'C’est la dilatation : on lui laisse un petit espace au bout.'],
  ['Dans le béton armé, pourquoi l’acier convient-il bien ?', 'Il se dilate presque comme le béton', ['Il ne se dilate jamais', 'Il fond dans le béton'], 'Essaie les barres de la ferraille.'],
  ['Une piscine se réchauffe de 15 à 30 °C. Son niveau monte de…', 'quelques millimètres', ['un mètre', 'la moitié'], 'L’eau se dilate très peu.'],
  ['Lequel fond à la température la plus élevée ?', 'Le tungstène', ['Le fer', 'L’or'], 'Il fond vers 3 422 °C.'],
  ['À 1 300 °C, le basalte est…', 'liquide', ['solide', 'un gaz'], 'C’est de la lave.'],
  ['La cire fondue d’une bougie refroidit. Elle…', 'redevient solide', ['reste liquide', 'devient de l’eau'], 'C’est la solidification.'],
  ['On éteint les bougies sous la raclette. Le fromage fondu…', 'redevient ferme', ['coule encore plus', 'devient un gaz'], 'Il durcit en refroidissant, mais sa forme a changé.'],
  ['Pour décoller, la poussée d’une fusée doit être…', 'plus forte que son poids', ['égale à zéro', 'plus faible que son poids'], 'Sinon, elle reste au sol.'],
  ['Quand le carburant est épuisé, la fusée qui monte…', 'continue sur son élan', ['s’arrête net', 'devient plus lourde'], 'La gravité la ralentit ensuite peu à peu.']
];
