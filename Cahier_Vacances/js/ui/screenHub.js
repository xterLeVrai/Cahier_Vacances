import { loadSave } from '../storage/saveManager.js';
import { loadGradeData, getSubjectExerciseCount } from '../engine/dataLoader.js';
import { DIFFICULTIES, getLevelStats } from '../engine/quizEngine.js';

export async function renderHubScreen(container, params, navigate) {
  const state = loadSave();
  const grade = params.grade || state.activeGrade || 'cm2';
  const gradeData = await loadGradeData(grade);

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div>
        <button type="button" class="btn-ghost" id="btn-back-home">← Changer de classe</button>
        <h1>Classe de ${gradeData.label}</h1>
        <p style="color: var(--text-secondary);">${gradeData.description}</p>
      </div>
      <button type="button" class="btn-teal" id="btn-open-trophies">
        🏆 Mes trophées (${state.badges.length})
      </button>
    </div>

    <div class="grid-2">
      ${gradeData.subjects
        .map((subj) => {
          const exoCount = getSubjectExerciseCount(gradeData, subj.id);
          const available = exoCount > 0;
          let earnedStars = 0;
          const maxStars = DIFFICULTIES.length * 3;
          DIFFICULTIES.forEach((d) => {
            earnedStars += getLevelStats(state, grade, subj.id, d.id).bestStars || 0;
          });
          const pct = Math.round((earnedStars / maxStars) * 100);

          return `
            <button
              type="button"
              class="card ${available ? 'card-interactive' : 'card-locked'} subject-card"
              data-subject="${subj.id}"
              ${available ? '' : 'disabled'}
            >
              <div style="display:flex; align-items:center; gap:14px;">
                <div class="subject-icon">${subj.icon}</div>
                <div style="flex:1;">
                  <h3>${subj.name}</h3>
                  <span style="font-size:0.88rem; color: var(--text-secondary);">
                    ${available ? `${exoCount} exercices disponibles` : 'Contenu bientôt disponible'}
                  </span>
                </div>
                <span class="pill pill-gold">⭐ ${earnedStars}/${maxStars}</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelector('#btn-back-home').addEventListener('click', () => navigate('home'));
  container.querySelector('#btn-open-trophies').addEventListener('click', () =>
    navigate('trophies', { grade })
  );

  container.querySelectorAll('[data-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate('levels', { grade, subjectId: btn.dataset.subject });
    });
  });
}
