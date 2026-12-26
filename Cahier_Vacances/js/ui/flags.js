// Drapeaux des pays : explorer par continent et deux petits jeux.
import { COUNTRIES } from '../engine/countries.js';
import { shuffle, reward, say } from './discoverKit.js';
import { sfx } from './soundManager.js';
import { escapeHtml as esc } from './notebookDecor.js';

const GROUPS = [['europe', 'Europe'], ['afrique', 'Afrique'], ['asie', 'Asie'], ['amnord', 'Amérique du Nord'], ['amsud', 'Amérique du Sud'], ['oceanie', 'Océanie'], ['tous', 'Le monde']];
// Drapeaux presque identiques : jamais proposés ensemble dans les jeux
const TWINS = { td: 'ro', ro: 'td', id: 'mc', mc: 'id' };

export const flagImg = (code, alt = '', cls = 'flag') => `<img class="${cls}" src="assets/flags/${code}.png" alt="${esc(alt)}" width="160" height="107">`;

// La Russie figure en Europe et en Asie : une seule fois dans « Le monde »
const countriesOf = (id) => (id === 'tous' ? [...new Map(Object.values(COUNTRIES).flat().map((k) => [k.code, k])).values()] : COUNTRIES[id])
  .slice().sort((a, b) => a.name.localeCompare(b.name, 'fr'));

export function flagsTab(body) {
  let group = 'europe';
  let mode = 'explore';
  let game = null;

  const draw = () => {
    body.innerHTML = `
      <div class="map-chips">${GROUPS.map(([id, name]) => `<button type="button" data-group="${id}" aria-pressed="${id === group}">${name}</button>`).join('')}</div>
      <div class="map-chips">${[['explore', '👀 J’explore'], ['name', '🎯 Quel pays ?'], ['flag', '🔎 Quel drapeau ?']].map(([id, label]) => `<button type="button" data-mode="${id}" aria-pressed="${id === mode}">${label}</button>`).join('')}</div>
      <div class="flag-zone"></div>`;
    body.querySelectorAll('[data-group]').forEach((b) => b.addEventListener('click', () => { group = b.dataset.group; game = null; sfx('tick'); draw(); }));
    body.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; game = null; sfx('tick'); draw(); }));
    if (mode === 'explore') explore(); else play();
  };

  const explore = () => {
    const zone = body.querySelector('.flag-zone');
    const list = countriesOf(group);
    zone.innerHTML = `<p class="disc-step">${list.length} pays. Touche un drapeau pour l’agrandir.</p>
      <div class="flag-detail" aria-live="polite"></div>
      <div class="flag-grid">${list.map((k, i) => `<button type="button" data-flag="${i}">${flagImg(k.code)}<span>${esc(k.name)}</span></button>`).join('')}</div>`;
    const detail = zone.querySelector('.flag-detail');
    zone.querySelectorAll('[data-flag]').forEach((b) => b.addEventListener('click', () => {
      const k = list[b.dataset.flag];
      sfx('pick');
      detail.innerHTML = `${flagImg(k.code, 'Drapeau : ' + k.name, 'flag flag-big')}<strong>${esc(k.name)}</strong><span>${esc(k.fact)}</span>`;
      detail.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }));
  };

  const play = () => {
    const zone = body.querySelector('.flag-zone');
    const list = countriesOf(group);
    if (!game) game = { asked: shuffle(list).slice(0, 10), n: 0, score: 0 };
    if (game.n >= game.asked.length) {
      zone.innerHTML = `<p class="disc-score">⭐ ${game.score} / ${game.asked.length}</p><button type="button" class="btn-primary flag-again">Rejouer</button>`;
      zone.querySelector('button').addEventListener('click', () => { game = null; play(); });
      return;
    }
    const good = game.asked[game.n];
    const others = shuffle(list.filter((k) => k.code !== good.code && k.code !== TWINS[good.code])).slice(0, 3);
    const choices = shuffle([good, ...others]);
    const byName = mode === 'name';
    zone.innerHTML = `<p class="disc-step">Question ${game.n + 1} sur ${game.asked.length}</p>
      <p class="disc-question">${byName ? 'À quel pays appartient ce drapeau ?' : `Où est le drapeau de ce pays : ${esc(good.name)} ?`}</p>
      ${byName ? `<div class="flag-detail">${flagImg(good.code, 'Drapeau à reconnaître', 'flag flag-big')}</div>` : ''}
      <div class="${byName ? 'disc-choices' : 'flag-choices'}">${choices.map((k, i) => `<button type="button" class="disc-choice" data-code="${k.code}">${byName ? esc(k.name) : flagImg(k.code, 'Proposition ' + (i + 1))}</button>`).join('')}</div>
      <p class="disc-feedback" aria-live="polite"></p>
      <button type="button" class="btn-primary flag-next" hidden>Continuer</button>`;
    const buttons = zone.querySelectorAll('[data-code]');
    buttons.forEach((b) => b.addEventListener('click', () => {
      const ok = b.dataset.code === good.code;
      buttons.forEach((x) => { x.disabled = true; if (x.dataset.code === good.code) x.classList.add('is-good'); });
      if (ok) { game.score++; reward(b); } else { b.classList.add('is-bad'); sfx('drop'); }
      const picked = choices.find((k) => k.code === b.dataset.code);
      say(zone.querySelector('.disc-feedback'), `${ok ? 'Bravo.' : byName ? `C’est : ${good.name}.` : `Tu as touché le drapeau de : ${picked.name}.`} ${good.fact}`, ok);
      zone.querySelector('.flag-next').hidden = false;
    }));
    zone.querySelector('.flag-next').addEventListener('click', () => { game.n++; play(); });
  };

  draw();
}
