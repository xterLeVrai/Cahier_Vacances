import { renderMascotSvg } from './mascotRenderer.js';
import { escapeHtml } from './notebookDecor.js';
import { sfx } from './soundManager.js';
import { reduceMotion } from './accessState.js';
import { confetti, fireworks, burst } from './fx.js';

const CHEST = `<button type="button" class="fin-chest" aria-label="Ouvrir le coffre">
      <span class="fin-loot">💎</span><span class="fin-loot">🪙</span><span class="fin-loot">⭐</span><span class="fin-loot">👑</span><span class="fin-loot">🪙</span>
      <span class="fin-chest-lid"></span><span class="fin-chest-body"><i></i></span>
    </button>`;

/** Petite surprise au fond du coffre : pour le plaisir, sans effet sur les points. */
const SURPRISES = ['🦄 Une licorne passe te féliciter', '🐉 Un petit dragon applaudit', '🚀 Une fusée décolle en ton honneur', '🌈 Un arc-en-ciel rien que pour toi',
  '🐙 Une pieuvre t’envoie huit bravos', '🦋 Un papillon se pose sur ton cahier', '🎈 Des ballons pour fêter ça', '🐬 Un dauphin fait un saut pour toi'];

const SCENES = {
  perfect: {
    title: 'Sans faute !',
    cheers: ['Tu es en or !', 'Quel talent !', 'Champion / championne du cahier !'],
    prop: CHEST.replace('</button>', '<span class="fin-trophy">🏆</span></button>')
  },
  success: {
    title: 'Objectif réussi !',
    cheers: ['Le trésor est à toi !', 'Beau travail !', 'Tu progresses à vue d’œil !'],
    prop: CHEST
  },
  retry: {
    title: 'Séance terminée !',
    cheers: ['Chaque essai te fait grandir.', 'Tu as tenu jusqu’au bout, bravo.', 'La prochaine fois sera encore meilleure.'],
    prop: '<div class="fin-grow"><span class="fin-water">💧</span><span class="fin-water">💧</span><span class="fin-water">💧</span><span class="fin-plant fin-seed">🌱</span><span class="fin-plant fin-flower">🌻</span><i></i></div>'
  }
};

/** Animation de fin de séance, affichée par-dessus le bilan. */
export function playSessionFinale({ summary, success, mascot, playerName, rewardCount = 0 }) {
  if (reduceMotion()) return false;
  document.querySelectorAll('.fin-overlay').forEach((el) => el.remove());

  const kind = summary.percentage === 100 ? 'perfect' : success ? 'success' : 'retry';
  const scene = SCENES[kind];
  const cheer = scene.cheers[Math.floor(Math.random() * scene.cheers.length)];
  const name = escapeHtml(playerName || '');
  const extras = [
    summary.levelUp ? '🎉 Nouveau niveau' : '',
    summary.unlockedNext ? `🔓 Niveau ${escapeHtml(summary.unlockedNext)} débloqué` : '',
    rewardCount ? `🎁 ${rewardCount} récompense${rewardCount > 1 ? 's' : ''}` : ''
  ].filter(Boolean);

  const overlay = document.createElement('div');
  overlay.className = `fin-overlay is-${kind}`;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Fin de la séance');
  overlay.innerHTML = `
    <div class="fin-rays" aria-hidden="true"></div>
    <div class="fin-card">
      <h2>${scene.title}</h2>
      <p class="fin-cheer">${name ? `${cheer.replace(/[ !.]+$/, '')}, <strong>${name}</strong> !` : cheer}</p>
      <div class="fin-stage">
        <div class="fin-mascot" aria-hidden="true">${renderMascotSvg(mascot.equipped, 130, mascot.species)}</div>
        ${scene.prop}
      </div>
      <div class="fin-stars" aria-label="${summary.earnedStars} étoiles sur 3">
        ${[0, 1, 2].map((i) => `<span class="${i < summary.earnedStars ? 'won' : ''}">★</span>`).join('')}
      </div>
      <div class="fin-counters">
        <div><strong data-count="${summary.correctCount}">0</strong><small>sur ${summary.totalCount} bonnes réponses</small></div>
        <div><strong data-count="${summary.pointsEarned || 0}" data-prefix="+">+0</strong><small>points 🪙</small></div>
      </div>
      <div class="fin-extras">${extras.map((t) => `<span>${t}</span>`).join('')}</div>
      <p class="fin-surprise" role="status"></p>
      <button type="button" class="btn-primary fin-next">${kind === 'retry' ? 'Voir mon bilan ›' : '🎁 Ouvrir le coffre'}</button>
    </div>`;
  document.body.appendChild(overlay);
  document.body.classList.add('nb-transitioning');

  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const started = Date.now();
  const button = overlay.querySelector('.fin-next');
  const chest = overlay.querySelector('.fin-chest');
  let opened = false;

  const close = () => {
    timers.forEach(clearTimeout);
    window.removeEventListener('keydown', onKey);
    document.body.classList.remove('nb-transitioning');
    overlay.classList.add('is-leaving');
    setTimeout(() => overlay.remove(), 300);
  };
  // Évite qu'un double appui sur « Entrée » saute l'animation
  const onKey = (e) => {
    if (e.repeat || Date.now() - started < 1200) {
      e.preventDefault();
      return;
    }
    if (e.key === 'Escape' || e.key === 'Enter') {
      e.preventDefault();
      if (e.key === 'Enter' && chest && !opened) open();
      else close();
    }
  };
  window.addEventListener('keydown', onKey);
  button.addEventListener('click', () => (chest && !opened ? open() : close()));
  chest?.addEventListener('click', () => open());

  const countUp = (el) => {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const steps = Math.min(target, 20);
    for (let i = 1; i <= steps; i++) {
      at((i * 900) / steps, () => {
        el.textContent = prefix + Math.round((target * i) / steps);
        sfx('tick');
      });
    }
  };

  at(30, () => { overlay.classList.add('is-on'); sfx('whoosh'); });
  function open() {
  if (opened) return;
  opened = true;
  overlay.classList.remove('is-ready');
  overlay.classList.add('is-open');
  sfx(kind === 'retry' ? 'pop' : 'fanfare');
  if (kind === 'perfect') { confetti(120); fireworks(2); }
  if (kind === 'success') confetti(90);
  if (chest) {
    chest.disabled = true;
    button.textContent = 'Voir mon bilan ›';
    overlay.querySelector('.fin-surprise').textContent = SURPRISES[Math.floor(Math.random() * SURPRISES.length)];
  }
  overlay.querySelectorAll('.fin-stars span').forEach((star, i) => {
    at(900 + i * 450, () => {
      star.classList.add('show');
      if (!star.classList.contains('won')) return;
      sfx('star', i * 2);
      const r = star.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, { count: 18, power: 6 });
    });
  });
  at(2200, () => overlay.querySelectorAll('[data-count]').forEach(countUp));
  at(3200, () => {
    overlay.classList.add('is-done');
    if (extras.length) sfx('coin');
    button.focus({ preventScroll: true });
  });
  }

  if (chest) {
    at(900, () => {
      if (opened) return;
      overlay.classList.add('is-ready');
      chest.focus({ preventScroll: true });
    });
    // Le coffre finit par s'ouvrir seul si personne ne le touche
    at(7000, open);
  } else {
    at(900, open);
  }
  return true;
}
