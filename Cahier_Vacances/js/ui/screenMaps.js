// Cartes à toucher (France, continents, monde), drapeaux et système solaire animé.
import { MAPS } from '../engine/mapData.js';
import { shell, quiz, ordering, shuffle, reward, say } from './discoverKit.js';
import { sfx } from './soundManager.js';
import { flagsTab, flagImg } from './flags.js';
import { isCalm } from './accessState.js';
import { escapeHtml } from './notebookDecor.js';

const numbers = (d) => (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
const distanceTo = (item, x, y) => {
  if (item.x !== undefined) return Math.hypot(item.x - x, item.y - y);
  const n = numbers(item.d);
  let best = Infinity;
  for (let i = 0; i < n.length; i += 2) best = Math.min(best, Math.hypot(n[i] - x, n[i + 1] - y));
  return best;
};

function mapTab(body, map) {
  let layer = map.layers[0];
  let mode = 'explore';
  let round = null;
  let zoom = 1;

  const draw = () => {
    const land = map.layers[0];
    const dot = map.w / 80 / Math.sqrt(zoom);
    body.innerHTML = `
      <div class="map-controls">
        <div class="map-chips">${map.layers.map((l) => `<button type="button" data-layer="${l.id}" aria-pressed="${l === layer}">${l.name}</button>`).join('')}</div>
        <div class="map-chips"><button type="button" data-mode="explore" aria-pressed="${mode === 'explore'}">👀 J’explore</button><button type="button" data-mode="find" aria-pressed="${mode === 'find'}">🎯 Je cherche</button></div>
      </div>
      <p class="disc-question map-ask" aria-live="polite"></p>
      <div class="map-zoom"><button type="button" data-zoom="-1" aria-label="Dézoomer">➖</button><span>Zoom ×${zoom}</span><button type="button" data-zoom="1" aria-label="Zoomer">➕</button></div>
      <div class="map-scroll"><svg class="map" style="width:${zoom * 100}%" viewBox="0 0 ${map.w} ${map.h}" role="group" aria-label="Carte : ${map.name}">
        <rect width="${map.w}" height="${map.h}" class="map-sea"/>
        ${map.base ? `<path d="${map.base}" class="map-base"/>` : ''}
        ${land.items.map((it, i) => `<path d="${it.d}" class="map-land map-c${it.c ?? i % 6}" ${layer === land ? `data-item="${i}"` : ''}/>`).join('')}
        ${layer !== land && layer.kind === 'area' ? layer.items.map((it, i) => `<path d="${it.d}" class="map-area" data-item="${i}"/>`).join('') : ''}
        ${layer.kind === 'line' ? layer.items.map((it, i) => `<path d="${it.d}" class="map-river" data-item="${i}"/>`).join('') : ''}
        ${layer.kind === 'point' ? layer.items.map((it, i) => `<circle cx="${it.x}" cy="${it.y}" r="${dot}" class="map-point" data-item="${i}"/>`).join('') : ''}
        <text class="map-label" font-size="${map.w / 28}" text-anchor="middle"></text>
      </svg></div>
      <p class="disc-feedback" aria-live="polite">${mode === 'explore' ? 'Touche la carte pour découvrir les noms.' : ''}</p>
      <div class="map-list">${mode === 'explore' ? layer.items.map((it, i) => `<button type="button" data-pick="${i}">${escapeHtml(it.name)}</button>`).join('') : ''}</div>`;
    bind();
    if (mode === 'find') ask();
  };

  const svg = () => body.querySelector('svg');
  const shape = (i) => body.querySelector(`[data-item="${i}"]`);

  const highlight = (i, cls = 'is-picked') => {
    const el = shape(i);
    if (!el) return;
    el.classList.add(cls);
    const item = layer.items[i];
    const box = el.getBBox();
    const label = body.querySelector('.map-label');
    const x = item.x ?? box.x + box.width / 2;
    const y = item.y !== undefined ? item.y - map.w / 50 : box.y + box.height / 2;
    label.textContent = item.name;
    const half = (item.name.length * map.w) / 100;
    label.setAttribute('x', Math.max(half, Math.min(map.w - half, x)));
    label.setAttribute('y', Math.max(map.w / 25, y));
  };
  const clear = () => {
    body.querySelectorAll('.is-picked,.is-good,.is-bad').forEach((el) => el.classList.remove('is-picked', 'is-good', 'is-bad'));
    body.querySelector('.map-label').textContent = '';
  };

  const show = (i) => {
    clear();
    highlight(i);
    sfx('pick');
    say(body.querySelector('.disc-feedback'), `${layer.items[i].name}. ${layer.items[i].fact}`);
    addFlag(layer.items[i]);
  };

  const addFlag = (item) => {
    if (item.code) body.querySelector('.disc-feedback').insertAdjacentHTML('afterbegin', flagImg(item.code, 'Drapeau', 'flag flag-inline'));
  };

  const ask = () => {
    if (!round) {
      // Les tout petits pays ne sont pas demandés : trop difficiles à viser au doigt
      const usable = layer.items.map((_, i) => i).filter((i) => {
        if (layer.kind !== 'area') return true;
        const b = shape(i)?.getBBox();
        return b && Math.max(b.width, b.height) > map.w / 45;
      });
      round = { list: shuffle(usable).slice(0, Math.min(8, usable.length)), n: 0, score: 0, locked: false };
    }
    const prompt = body.querySelector('.map-ask');
    if (round.n >= round.list.length) {
      prompt.innerHTML = `⭐ ${round.score} / ${round.list.length} <button type="button" class="btn-primary btn-sm map-again">Rejouer</button>`;
      prompt.querySelector('button').addEventListener('click', () => { round = null; draw(); });
      return;
    }
    round.locked = false;
    prompt.textContent = `${round.n + 1}/${round.list.length} · Touche : ${layer.items[round.list[round.n]].name}`;
  };

  const answer = (i) => {
    if (!round || round.locked || round.n >= round.list.length) return;
    round.locked = true;
    const wanted = round.list[round.n];
    const ok = i === wanted;
    clear();
    const feedback = body.querySelector('.disc-feedback');
    if (ok) {
      round.score++;
      highlight(wanted, 'is-good');
      reward(shape(wanted));
      say(feedback, `Bravo. ${layer.items[wanted].fact}`, true);
      addFlag(layer.items[wanted]);
    } else {
      shape(i)?.classList.add('is-bad');
      highlight(wanted, 'is-good');
      sfx('drop');
      say(feedback, `Tu as touché : ${layer.items[i].name}. Regarde où se trouve : ${layer.items[wanted].name}.`, false);
    }
    round.n++;
    const current = round;
    setTimeout(() => { if (round === current && body.isConnected) { clear(); say(feedback, ''); ask(); } }, ok ? 1500 : 2800);
  };

  const bind = () => {
    body.querySelectorAll('[data-layer]').forEach((b) => b.addEventListener('click', () => { layer = map.layers.find((l) => l.id === b.dataset.layer); round = null; sfx('tick'); draw(); }));
    body.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; round = null; sfx('tick'); draw(); }));
    body.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
      const scroller = body.querySelector('.map-scroll');
      const cx = (scroller.scrollLeft + scroller.clientWidth / 2) / scroller.scrollWidth;
      const cy = (scroller.scrollTop + scroller.clientHeight / 2) / scroller.scrollHeight;
      zoom = Math.max(1, Math.min(4, zoom + Number(b.dataset.zoom)));
      body.querySelector('.map-zoom span').textContent = `Zoom ×${zoom}`;
      svg().style.width = `${zoom * 100}%`;
      body.querySelectorAll('.map-point').forEach((p) => p.setAttribute('r', map.w / 80 / Math.sqrt(zoom)));
      scroller.scrollLeft = cx * scroller.scrollWidth - scroller.clientWidth / 2;
      scroller.scrollTop = cy * scroller.scrollHeight - scroller.clientHeight / 2;
    }));
    body.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => { show(Number(b.dataset.pick)); svg().scrollIntoView({ block: 'nearest' }); }));
    svg().addEventListener('click', (e) => {
      let index = e.target.dataset?.item === undefined ? -1 : Number(e.target.dataset.item);
      // Points et fleuves : on prend le plus proche du doigt, avec une marge confortable
      if (layer.kind !== 'area') {
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg().getScreenCTM().inverse());
        const best = layer.items.map((it, i) => [distanceTo(it, p.x, p.y), i]).sort((a, b) => a[0] - b[0])[0];
        index = best[0] < map.w / 14 / zoom ? best[1] : -1;
        // Deux points très serrés : la bonne réponse l'emporte
        const wanted = mode === 'find' ? round?.list[round.n] : undefined;
        if (wanted !== undefined && index >= 0 && distanceTo(layer.items[wanted], p.x, p.y) <= best[0] + map.w / 70 / zoom) index = wanted;
      }
      if (index < 0) return;
      if (mode === 'explore') show(index);
      else answer(index);
    });
  };
  draw();
}

/* ---------- Système solaire ---------- */
const PLANETS = [
  ['Mercure', '#a8a29e', 9, 70, 88, '88 jours', 'La plus petite planète et la plus proche du Soleil.'],
  ['Vénus', '#eab676', 15, 115, 225, '225 jours', 'La planète la plus chaude, sous d’épais nuages.'],
  ['La Terre', '#3b82f6', 16, 165, 365, '365 jours', 'Notre planète. Elle a un satellite naturel : la Lune.'],
  ['Mars', '#dc5b3c', 12, 212, 687, '687 jours', 'La planète rouge. Elle a deux petites lunes.'],
  ['Jupiter', '#d9a066', 36, 278, 4333, 'environ 12 ans', 'La plus grande planète, avec sa grande tache rouge.'],
  ['Saturne', '#e8d08a', 30, 355, 10759, 'environ 29 ans', 'Célèbre pour ses anneaux de glace et de roches.'],
  ['Uranus', '#7dd3d8', 22, 420, 30687, 'environ 84 ans', 'Elle tourne presque couchée sur le côté.'],
  ['Neptune', '#4f6fe0', 22, 470, 60190, 'environ 165 ans', 'La planète la plus éloignée du Soleil.']
];

function solarTab(body) {
  let paused = isCalm();
  body.innerHTML = `
    <p class="disc-intro">Touche une planète. Les tailles et les distances ne sont pas à l’échelle.</p>
    <svg class="solar" viewBox="-500 -500 1000 1000" role="group" aria-label="Le système solaire">
      <rect x="-500" y="-500" width="1000" height="1000" rx="30" fill="#141a3d"/>
      ${Array.from({ length: 60 }, (_, i) => `<circle cx="${((i * 397) % 960) - 480}" cy="${((i * 631) % 960) - 480}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.25 + (i % 4) * 0.15}"/>`).join('')}
      ${PLANETS.map((p) => `<circle r="${p[3]}" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="2"/>`).join('')}
      <circle r="44" fill="#ffc93c" class="solar-sun" data-planet="sun"/>
      ${PLANETS.map((p, i) => `<g data-planet="${i}" class="solar-planet" tabindex="0" role="button" aria-label="${p[0]}">
        <circle r="${p[2] + 16}" fill="transparent"/><circle r="${p[2]}" fill="${p[1]}"/>
        ${p[0] === 'Saturne' ? `<ellipse rx="${p[2] + 18}" ry="9" fill="none" stroke="#f3e3b0" stroke-width="5"/>` : ''}
      </g>`).join('')}
    </svg>
    <div class="map-chips"><button type="button" class="solar-pause">${paused ? '▶️ Faire tourner' : '⏸️ Arrêter'}</button></div>
    <p class="disc-feedback" aria-live="polite"></p>
    <div class="map-list">${PLANETS.map((p, i) => `<button type="button" data-pick="${i}">${p[0]}</button>`).join('')}</div>`;
  const groups = [...body.querySelectorAll('.solar-planet')];
  const angle = PLANETS.map((_, i) => i * 2.4);
  const place = () => groups.forEach((g, i) => g.setAttribute('transform', `translate(${Math.cos(angle[i]) * PLANETS[i][3]} ${Math.sin(angle[i]) * PLANETS[i][3]})`));
  let last = null;
  const tick = (t) => {
    if (!body.isConnected) return;
    const dt = last === null ? 0 : Math.min(0.05, (t - last) / 1000);
    last = t;
    if (!paused) {
      // Vitesses resserrées pour que les planètes lointaines bougent quand même
      PLANETS.forEach((p, i) => { angle[i] -= dt * 0.9 * (88 / p[4]) ** 0.45; });
      place();
    }
    requestAnimationFrame(tick);
  };
  place();
  requestAnimationFrame(tick);
  const feedback = body.querySelector('.disc-feedback');
  const show = (key) => {
    sfx('pick');
    groups.forEach((g, i) => g.classList.toggle('is-picked', String(i) === key));
    if (key === 'sun') return say(feedback, 'Le Soleil est une étoile. Les planètes tournent autour de lui.');
    const p = PLANETS[key];
    say(feedback, `${p[0]} : ${p[6]} Un tour autour du Soleil dure ${p[5]}.`);
  };
  body.querySelector('svg').addEventListener('click', (e) => { const g = e.target.closest('[data-planet]'); if (g) show(g.dataset.planet); });
  body.querySelector('svg').addEventListener('keydown', (e) => { const g = e.target.closest('[data-planet]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.planet); } });
  body.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => show(b.dataset.pick)));
  body.querySelector('.solar-pause').addEventListener('click', (e) => { paused = !paused; e.target.textContent = paused ? '▶️ Faire tourner' : '⏸️ Arrêter'; });
}

const SPACE_QUIZ = [
  ['Autour de quoi tournent les planètes ?', 'Le Soleil', ['La Terre', 'La Lune'], 'Le Soleil est au centre du système solaire.'],
  ['Quelle est la plus grande planète ?', 'Jupiter', ['Saturne', 'La Terre'], 'Jupiter est de très loin la plus grande.'],
  ['Quelle est la planète la plus proche du Soleil ?', 'Mercure', ['Vénus', 'Mars'], 'Mercure fait le tour du Soleil en 88 jours.'],
  ['Quelle est la planète la plus chaude ?', 'Vénus', ['Mercure', 'Mars'], 'Ses nuages épais retiennent la chaleur.'],
  ['Qu’appelle-t-on la planète rouge ?', 'Mars', ['Jupiter', 'Vénus'], 'Son sol contient de la rouille.'],
  ['Le Soleil est…', 'une étoile', ['une planète', 'un satellite'], 'C’est l’étoile la plus proche de nous.'],
  ['En combien de temps la Terre tourne-t-elle autour du Soleil ?', 'Environ un an', ['Environ un jour', 'Environ un mois'], 'Un jour, c’est un tour de la Terre sur elle-même.'],
  ['La Lune est…', 'le satellite naturel de la Terre', ['une étoile', 'une planète'], 'Elle tourne autour de la Terre.'],
  ['Combien y a-t-il de planètes dans le système solaire ?', '8', ['7', '9'], 'Pluton est classée planète naine depuis 2006.'],
  ['Qui fait le jour et la nuit ?', 'La Terre tourne sur elle-même', ['Le Soleil s’éteint', 'La Lune cache le Soleil'], 'La moitié tournée vers le Soleil est éclairée.']
];

export function renderMapsScreen(container, params, navigate) {
  shell(container, {
    icon: '🗺️',
    title: 'Cartes et planètes',
    onBack: () => navigate('hub', { grade: params.grade }),
    tabs: [
      ...Object.values(MAPS).map((map) => ({ label: `${map.icon} ${map.name}`, render: (body) => mapTab(body, map) })),
      { label: '🚩 Les drapeaux', render: flagsTab },
      { label: '🪐 Le système solaire', render: solarTab },
      { label: '🔢 Les planètes dans l’ordre', render: (body) => ordering(body, { prompt: 'Touche les planètes, de la plus proche du Soleil à la plus éloignée.', items: PLANETS.map((p) => p[0]), done: 'Bravo, tu connais le système solaire.' }) },
      { label: '❓ Quiz de l’espace', render: (body) => quiz(body, SPACE_QUIZ) }
    ]
  });
}
