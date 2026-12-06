import { loadSave } from '../storage/saveManager.js';
import { renderMascotSvg, getMascotForGrade } from './mascotRenderer.js';
import { UNLOCK_THRESHOLD } from '../engine/quizEngine.js';

export function renderSummaryScreen(container, params, navigate) {
  const { grade, subjectId, difficulty, summary, rewards } = params;
  const state = loadSave();
  const species = getMascotForGrade(state, grade);

  const success = summary.percentage >= UNLOCK_THRESHOLD;
  const title =
    summary.percentage === 100
      ? 'Incroyable ! Sans faute !'
      : success
        ? 'Bravo, objectif réussi !'
        : 'Bien essayé ! Continue comme ça !';

  container.innerHTML = `
    <section class="card" style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:16px;">
      ${renderMascotSvg(state.mascot.equipped, 130, species)}
      <h1>${title}</h1>
      <div style="font-size:2.4rem;">
        ${'⭐'.repeat(summary.earnedStars)}${'☆'.repeat(3 - summary.earnedStars)}
      </div>
      <p style="font-size:1.2rem; font-weight:700;">
        Score : ${summary.correctCount} / ${summary.totalCount} (${summary.percentage} %)
      </p>

      ${
        summary.unlockedNext
          ? `<div class="pill pill-teal" style="font-size:1rem; padding:8px 16px;">
              🔓 Niveau ${summary.unlockedNext} débloqué !
             </div>`
          : !success
            ? `<p style="color:var(--text-secondary);">Atteins ${UNLOCK_THRESHOLD} % pour débloquer le niveau suivant.</p>`
            : ''
      }

      ${
        rewards.newBadges.length || rewards.newItems.length
          ? `
            <div style="background:var(--bg-accent-soft); border:2px solid #ffd8b8; border-radius:var(--radius-md); padding:14px 20px; width:100%; max-width:520px;">
              <strong>🎁 Nouvelles récompenses débloquées !</strong>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:8px;">
                ${rewards.newBadges.map((b) => `<span class="pill pill-gold">${b.icon} Badge : ${b.name}</span>`).join('')}
                ${rewards.newItems.map((i) => `<span class="pill pill-teal">${i.icon} ${i.name}</span>`).join('')}
              </div>
            </div>
          `
          : ''
      }

      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:8px;">
        <button type="button" class="btn-secondary" id="btn-replay">↻ Rejouer</button>
        <button type="button" class="btn-primary" id="btn-levels">Choisir un niveau</button>
        <button type="button" class="btn-teal" id="btn-trophies">🏆 Voir mes trophées</button>
      </div>
    </section>
  `;

  container.querySelector('#btn-replay').addEventListener('click', () =>
    navigate('game', { grade, subjectId, difficulty })
  );
  container.querySelector('#btn-levels').addEventListener('click', () =>
    navigate('levels', { grade, subjectId })
  );
  container.querySelector('#btn-trophies').addEventListener('click', () =>
    navigate('trophies', { grade })
  );
}
