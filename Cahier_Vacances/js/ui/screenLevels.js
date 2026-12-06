import { loadSave } from '../storage/saveManager.js';
import { loadGradeData, getExercisesFor } from '../engine/dataLoader.js';
import {
  DIFFICULTIES,
  UNLOCK_THRESHOLD,
  getLevelStats,
  isDifficultyUnlocked
} from '../engine/quizEngine.js';

export async function renderLevelsScreen(container, params, navigate) {
  const { grade, subjectId } = params;
  const state = loadSave();
  const gradeData = await loadGradeData(grade);
  const subject = gradeData.subjects.find((s) => s.id === subjectId);

  container.innerHTML = `
    <div>
      <button type="button" class="btn-ghost" id="btn-back-hub">← Retour aux matières (${gradeData.label})</button>
      <h1>${subject.icon} ${subject.name}</h1>
      <p style="color: var(--text-secondary);">
        Obtiens au moins <strong>${UNLOCK_THRESHOLD} %</strong> de bonnes réponses pour débloquer le niveau suivant.
      </p>
    </div>

    <div style="display:flex; flex-direction:column; gap:14px;">
      ${DIFFICULTIES.map((diff, index) => {
        const unlocked = isDifficultyUnlocked(state, grade, subjectId, diff.id);
        const stats = getLevelStats(state, grade, subjectId, diff.id);
        const exos = getExercisesFor(gradeData, subjectId, diff.id);
        const prevLabel = index > 0 ? DIFFICULTIES[index - 1].label : '';

        return `
          <div class="card ${unlocked ? '' : 'card-locked'} level-row">
            <div style="display:flex; align-items:center; gap:14px;">
              <div class="subject-icon">${unlocked ? diff.badge : '🔒'}</div>
              <div>
                <h3>${diff.label}</h3>
                <p style="color:var(--text-secondary); font-size:0.92rem;">
                  ${
                    unlocked
                      ? `${diff.desc} • Série de ${Math.min(5, exos.length)} questions (${exos.length} disponibles)`
                      : `Réussis le niveau ${prevLabel} avec ${UNLOCK_THRESHOLD} % pour débloquer`
                  }
                </p>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
              ${
                stats.attempts > 0
                  ? `<span class="pill pill-gold">Meilleur : ${stats.bestScore}% (${'⭐'.repeat(stats.bestStars) || '0'})</span>`
                  : ''
              }
              <button
                type="button"
                class="${unlocked ? 'btn-primary' : 'btn-secondary'}"
                data-difficulty="${diff.id}"
                ${unlocked && exos.length > 0 ? '' : 'disabled'}
              >
                ${unlocked ? 'Jouer' : 'Verrouillé'}
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelector('#btn-back-hub').addEventListener('click', () =>
    navigate('hub', { grade })
  );

  container.querySelectorAll('[data-difficulty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate('game', { grade, subjectId, difficulty: btn.dataset.difficulty });
    });
  });
}
