/** Carte d'aventure d'une matière : trois étapes puis un trésor, le chemin se dévoile au fil des niveaux réussis. */
import { DIFFICULTIES, UNLOCK_THRESHOLD, getLevelStats, isDifficultyUnlocked } from '../engine/quizEngine.js';
import { renderMascotSvg, getMascotForGrade } from './mascotRenderer.js';

const LANDS = {
  francais: ['La forêt des mots', '🌳', '📚', '🦉'],
  maths: ['La montagne des nombres', '⛰️', '🔢', '🐐'],
  anglais: ['L’île d’Angleterre', '🌴', '⛵', '🦜'],
  sciences: ['Le volcan des savants', '🌋', '🔭', '🦖'],
  histoire: ['La route des châteaux', '🏰', '🛡️', '🐎'],
  geographie: ['Le tour du monde', '🏔️', '🧭', '🐘']
};
const DEFAULT_LAND = ['Le sentier de l’aventure', '🌲', '🍄', '🦔'];

// Position des étapes dans un dessin de 400 × 150
const POINTS = [[34, 116], [144, 46], [254, 106], [364, 42]];
const SEGMENTS = [
  'M34 116 C60 60 100 30 144 46',
  'M144 46 C196 62 196 126 254 106',
  'M254 106 C312 88 312 34 364 42'
];
const at = ([x, y]) => `left:${x / 4}%;top:${y / 1.5}%`;

export function adventureMapHtml(state, grade, subjectId) {
  const [name, ...scenery] = LANDS[subjectId] || DEFAULT_LAND;
  const done = DIFFICULTIES.map((d) => getLevelStats(state, grade, subjectId, d.id).bestScore >= UNLOCK_THRESHOLD);
  const open = DIFFICULTIES.map((d) => isDifficultyUnlocked(state, grade, subjectId, d.id));
  const count = done.filter(Boolean).length;
  const todo = done.indexOf(false);
  const here = todo === -1 ? 3 : todo;
  const [hx, hy] = POINTS[here];

  const stops = DIFFICULTIES.map((d, i) => `<button type="button" class="map-stop ${done[i] ? 'is-done' : ''} ${open[i] ? '' : 'is-locked'}" style="${at(POINTS[i])}" data-difficulty="${d.id}"
      aria-label="Étape ${i + 1}, niveau ${d.label} : ${done[i] ? 'réussie' : open[i] ? 'à jouer' : 'encore cachée'}" ${open[i] ? '' : 'disabled'}>${done[i] ? '✓' : open[i] ? i + 1 : '🔒'}</button>`).join('');

  return `<section class="card adventure-map" aria-label="Carte d’aventure">
    <h2>🗺️ ${name} <small>${count === 3 ? 'Trésor trouvé, bravo !' : `${count} étape${count > 1 ? 's' : ''} sur 3`}</small></h2>
    <div class="map-field">
      <svg viewBox="0 0 400 150" aria-hidden="true">
        ${SEGMENTS.map((d, i) => (done[i]
          ? `<path class="map-road" d="${d}" pathLength="1" style="animation-delay:${i * 0.45}s"/>`
          : `<path class="map-fog" d="${d}"/>`)).join('')}
      </svg>
      <span class="map-deco" style="left:21%;top:80%" aria-hidden="true">${scenery[0]}</span>
      <span class="map-deco" style="left:50%;top:20%" aria-hidden="true">${scenery[1]}</span>
      <span class="map-deco" style="left:78%;top:80%" aria-hidden="true">${scenery[2]}</span>
      ${stops}
      <span class="map-treasure ${count === 3 ? 'is-found' : ''}" style="${at(POINTS[3])}" aria-hidden="true">${count === 3 ? '🏆' : '🎁'}</span>
      <span class="map-hero" style="left:${hx / 4}%;top:${hy / 1.5}%" aria-hidden="true">${renderMascotSvg(state.mascot.equipped, 46, getMascotForGrade(state, grade))}</span>
    </div>
  </section>`;
}
