import { getSubjectTheme, escapeHtml } from './notebookDecor.js';
import { renderMascotSvg } from './mascotRenderer.js';
import { sfx } from './soundManager.js';

// Durée totale de l'ouverture (le bouton permet toujours de passer)
const OPENING_MS = 6500;

/**
 * Joue l'animation d'ouverture du cahier de vacances puis appelle onComplete.
 * L'overlay est ajouté au <body> pour couvrir toute l'application.
 */
export function playNotebookOpening(options = {}, onComplete) {
  const {
    subjectId = 'francais',
    subjectName = 'Matière',
    subjectIcon = '📚',
    gradeLabel = 'CM1',
    playerName = 'Explorateur',
    exerciseCount = 100,
    mascot = null
  } = options;

  const reduceMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    onComplete?.();
    return;
  }

  // Nettoyer une éventuelle animation précédente
  document.querySelectorAll('.nb-transition-overlay').forEach((el) => el.remove());
  document.body.classList.remove('nb-transitioning');

  const theme = getSubjectTheme(subjectId);
  const safePlayer = escapeHtml(playerName);
  const safeSubject = escapeHtml(subjectName);
  const safeGrade = escapeHtml(gradeLabel);
  const safeIcon = escapeHtml(subjectIcon);

  const rings = Array.from({ length: 11 }, () => '<span class="nb-ring"></span>').join('');
  const mascotSvg = mascot ? renderMascotSvg(mascot.equipped, 112, mascot.species) : '';
  const burst = Array.from({ length: 18 }, (_, i) =>
    `<i style="--a:${i * 20}deg;--d:${120 + (i % 3) * 55}px">${['⭐', '✨', safeIcon][i % 3]}</i>`).join('');

  const overlay = document.createElement('div');
  overlay.className = 'nb-transition-overlay';
  overlay.style.setProperty('--nb-accent', theme.accent);
  overlay.style.setProperty('--nb-accent-dark', theme.accentDark);
  overlay.style.setProperty('--nb-soft', theme.soft);
  overlay.style.setProperty('--nb-tape', theme.tape);
  overlay.style.setProperty('--nb-duration', `${OPENING_MS}ms`);

  overlay.innerHTML = `
    <div class="nb-rays" aria-hidden="true"></div>
    <div class="nb-floaters" aria-hidden="true">
      <span>✏️</span><span>${safeIcon}</span><span>📏</span><span>⭐</span><span>🖍️</span><span>${safeIcon}</span><span>✨</span><span>📎</span>
    </div>
    <div class="nb-scene" aria-hidden="true">
      <div class="nb-book">
        <div class="nb-inside">
          <div class="nb-rings">${rings}</div>
          <div class="nb-page">
            <div class="nb-page-head">
              <span class="nb-sticker">${safeIcon}</span>
              <div class="nb-page-titles">
                <small>Cahier de vacances • ${safeGrade}</small>
                <h2>${safeSubject}</h2>
              </div>
            </div>
            <div class="nb-fields">
              <p><span>Prénom :</span><strong class="nb-write">${safePlayer}</strong></p>
              <p><span>Classe :</span><strong class="nb-write">${safeGrade}</strong></p>
              <p><span>Exercices :</span><strong class="nb-write">${Number(exerciseCount) || 0}</strong></p>
            </div>
            <div class="nb-stamps">
              <span>🌱<small>Facile</small></span>
              <span>🚀<small>Moyen</small></span>
              <span>🏆<small>Difficile</small></span>
            </div>
            <div class="nb-buddy">
              <div class="nb-mascot">${mascotSvg}</div>
              <p class="nb-bubble">Prêt, ${safePlayer} ? C’est parti !</p>
            </div>
          </div>
        </div>

        <div class="nb-leaf nb-leaf-1"></div>
        <div class="nb-leaf nb-leaf-2"></div>
        <div class="nb-leaf nb-leaf-3"></div>

        <div class="nb-cover">
          <div class="nb-cover-face nb-cover-front">
            <span class="nb-corner nb-corner-top"></span>
            <span class="nb-corner nb-corner-bottom"></span>
            <span class="nb-cover-tape"></span>
            <div class="nb-cover-top">Cahier de vacances</div>
            <div class="nb-cover-label">
              <span class="nb-cover-icon">${safeIcon}</span>
              <h1>${safeSubject}</h1>
              <p>Classe de ${safeGrade}</p>
              <p class="nb-cover-name">${safePlayer}</p>
            </div>
            <div class="nb-cover-mascot">${mascotSvg}</div>
            <span class="nb-elastic"></span>
          </div>
          <div class="nb-cover-face nb-cover-back">
            <span class="nb-cover-back-note">Cap sur la Rentrée !</span>
          </div>
        </div>
      </div>
      <div class="nb-burst">${burst}</div>
    </div>
    <div class="nb-progress" aria-hidden="true"><span></span></div>
    <button type="button" class="nb-skip">Passer ›</button>
  `;

  document.body.appendChild(overlay);
  document.body.classList.add('nb-transitioning');

  let finished = false;
  let timers = [];

  const cleanup = () => {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    window.removeEventListener('keydown', onKeyDown);
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    cleanup();
    overlay.classList.add('is-leaving');
    setTimeout(() => {
      overlay.remove();
      document.body.classList.remove('nb-transitioning');
      onComplete?.();
    }, 240);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      finish();
    }
  };

  overlay.querySelector('.nb-skip').addEventListener('click', finish);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) finish();
  });
  window.addEventListener('keydown', onKeyDown);

  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const step = (cls, sound, arg) => () => {
    if (cls) overlay.classList.add(cls);
    if (sound) sfx(sound, arg);
  };
  at(20, step('is-visible', 'whoosh'));
  at(1300, step('is-unstrapped', 'pop'));
  at(2000, step('is-opening', 'whoosh'));
  at(2700, step('is-flipping', 'flip'));
  at(2950, step(null, 'flip'));
  at(3200, step(null, 'flip'));
  at(3600, step('is-revealing', 'star', 0));
  at(3850, step(null, 'star', 2));
  at(4100, step(null, 'star', 4));
  at(4700, () => { overlay.querySelector('.nb-skip').textContent = 'Commencer ›'; });
  at(OPENING_MS, finish);
}
