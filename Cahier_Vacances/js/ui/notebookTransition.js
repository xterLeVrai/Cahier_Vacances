import { getSubjectTheme, escapeHtml } from './notebookDecor.js';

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
    exerciseCount = 100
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

  const rings = Array.from({ length: 9 }, () => '<span class="nb-ring"></span>').join('');

  const overlay = document.createElement('div');
  overlay.className = 'nb-transition-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.setProperty('--nb-accent', theme.accent);
  overlay.style.setProperty('--nb-accent-dark', theme.accentDark);
  overlay.style.setProperty('--nb-soft', theme.soft);
  overlay.style.setProperty('--nb-tape', theme.tape);

  overlay.innerHTML = `
    <div class="nb-scene">
      <span class="nb-sparkle nb-sparkle-1">✨</span>
      <span class="nb-sparkle nb-sparkle-2">✏️</span>
      <span class="nb-sparkle nb-sparkle-3">⭐</span>
      <span class="nb-sparkle nb-sparkle-4">📚</span>

      <div class="nb-book">
        <div class="nb-inside">
          <div class="nb-rings" aria-hidden="true">${rings}</div>
          <div class="nb-page">
            <div class="nb-page-head">
              <span class="nb-sticker">${safeIcon}</span>
              <div class="nb-page-titles">
                <small>Cahier de vacances • ${safeGrade}</small>
                <h2>${safeSubject}</h2>
              </div>
              <span class="nb-count">${Number(exerciseCount) || 0} exercices</span>
            </div>

            <div class="nb-fields">
              <p><span>Prénom :</span><strong>${safePlayer}</strong></p>
              <p><span>Classe :</span><strong>${safeGrade}</strong></p>
              <p><span>Matière :</span><strong>${safeSubject}</strong></p>
            </div>

            <div class="nb-program">
              <p class="nb-program-title">Au programme</p>
              <div class="nb-program-chips">
                <span>🌱 Facile</span>
                <span>🚀 Moyen</span>
                <span>🏆 Difficile</span>
              </div>
            </div>

            <span class="nb-page-doodle" aria-hidden="true">✏️</span>
          </div>
        </div>

        <div class="nb-cover">
          <div class="nb-cover-face nb-cover-front">
            <span class="nb-cover-tape" aria-hidden="true"></span>
            <div class="nb-cover-top">Cahier de vacances</div>
            <div class="nb-cover-label">
              <span class="nb-cover-icon">${safeIcon}</span>
              <h1>${safeSubject}</h1>
              <p>Classe de ${safeGrade}</p>
            </div>
            <div class="nb-cover-foot">
              <span class="nb-cover-name">${safePlayer}</span>
              <span class="nb-cover-stars">⭐ ✨ ⭐</span>
            </div>
          </div>
          <div class="nb-cover-face nb-cover-back">
            <span class="nb-cover-back-note">Cap sur la Rentrée !</span>
          </div>
        </div>
      </div>
    </div>
    <p class="nb-caption">Ouverture du cahier…</p>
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

  timers.push(setTimeout(() => overlay.classList.add('is-visible'), 20));
  timers.push(setTimeout(() => overlay.classList.add('is-opening'), 520));
  timers.push(setTimeout(() => overlay.classList.add('is-revealing'), 1260));
  timers.push(setTimeout(finish, 2250));
}
