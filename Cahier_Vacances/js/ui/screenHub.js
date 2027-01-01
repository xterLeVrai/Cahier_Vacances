import { MODES, sessionDone } from './modes.js';
import { expertLessonsFor } from '../engine/lessons.js';
import { lessonItem, bindLessonAudio } from './lessonView.js';
import { loadSave } from '../storage/saveManager.js';
import { loadGradeData, getSubjectExerciseCount } from '../engine/dataLoader.js';
import { DIFFICULTIES, getLevelStats } from '../engine/quizEngine.js';
import { getLevelInfo } from '../engine/levelEngine.js';
import { BADGES } from '../engine/rewardsEngine.js';
import { getDailyQuestsSummary } from '../engine/questEngine.js';
import { getSpendablePoints } from '../engine/shopEngine.js';
import { notebookThemeStyle, escapeHtml } from './notebookDecor.js';
import { getMascotForGrade } from './mascotRenderer.js';
import { playNotebookOpening } from './notebookTransition.js';

export async function renderHubScreen(container, params, navigate) {
  const state = loadSave();
  const grade = params.grade || state.activeGrade || 'cm2';
  const gradeData = await loadGradeData(grade);
  const levelInfo = getLevelInfo(state.points || 0);
  const activeStudent = state.students?.find((s) => s.id === state.activeStudentId);
  const questSummary = getDailyQuestsSummary(state);
  const spendablePoints = getSpendablePoints(state);

  container.innerHTML = `
    <section class="hub-hero">
      <div class="hub-hero-main">
        <button type="button" class="btn-ghost" id="btn-back-home">← Changer de classe</button>
        <h1 class="page-title">Classe de ${escapeHtml(gradeData.label)}</h1>
        <nav class="hub-shortcuts" aria-label="Aller directement à">
          <button type="button" class="btn-secondary btn-sm" data-jump="subject-grid">Mes cahiers ↓</button>
          <button type="button" class="btn-secondary btn-sm" data-jump="mode-row">Modes de jeu ↓</button>
          <button type="button" class="btn-secondary btn-sm" data-jump="discover-row">Expérimenter ↓</button>
        </nav>
      </div>
      <div class="hub-hero-side">
        <div class="hub-student-chip">
          <span class="hub-student-avatar" style="--student-color:${escapeHtml(activeStudent?.color || '#ff8a3d')}">
            ${escapeHtml(activeStudent?.avatar || '🦊')}
          </span>
          <div>
            <strong>${escapeHtml(state.playerName)}</strong>
            <small>${levelInfo.icon} Niv. ${levelInfo.level} • ${escapeHtml(levelInfo.title)}</small>
          </div>
        </div>
        <span class="pill pill-points">🪙 ${spendablePoints} pts disponibles</span>
        <span class="pill pill-gold" title="Étoiles gagnées">⭐ ${state.stars || 0}</span>
        ${state.parentUnlockedAll ? '<span class="pill pill-test">🧪 Mode Test</span>' : ''}
        <div class="hub-hero-actions">
          <button type="button" class="btn-primary btn-sm" id="btn-open-garden">🌻 Mon jardin</button>
          <button type="button" class="btn-secondary btn-sm" id="btn-open-quests">
            🎯 Quêtes & Boutique
            ${questSummary.claimableCount ? `<span class="pill pill-gold">${questSummary.claimableCount} 🎁</span>` : `<span class="pill">${questSummary.completedCount}/${questSummary.totalCount}</span>`}
          </button>
          <button type="button" class="btn-teal btn-sm" id="btn-open-trophies">
            🏆 Mes trophées
            <span class="pill pill-on-teal">${state.badges.length}/${BADGES.length}</span>
          </button>
        </div>
      </div>
    </section>

    <div class="subject-grid" role="group" aria-label="Mes cahiers">
      ${gradeData.subjects
        .map((subj) => {
          const exoCount = getSubjectExerciseCount(gradeData, subj.id);
          const available = exoCount > 0;
          let earnedStars = 0;
          let maxScoreSum = 0;
          const maxStars = DIFFICULTIES.length * 3;
          DIFFICULTIES.forEach((d) => {
            const stats = getLevelStats(state, grade, subj.id, d.id);
            earnedStars += stats.bestStars || 0;
            maxScoreSum += stats.bestScore || 0;
          });
          const pct = Math.round((earnedStars / maxStars) * 100);
          const validated = DIFFICULTIES.filter(
            (d) => getLevelStats(state, grade, subj.id, d.id).bestScore >= 70
          ).length;

          return `
            <button
              type="button"
              class="card ${available ? 'card-interactive' : 'card-locked'} subject-card subject-book-card"
              style="${notebookThemeStyle(subj.id)}"
              data-subject="${subj.id}"
              ${available ? '' : 'disabled'}
            >
              <span class="book-spine" aria-hidden="true"></span>
              <div class="subject-book-top">
                <div class="subject-icon">${subj.icon}</div>
                <div class="subject-book-titles">
                  <h3>${subj.name}</h3>
                  <span class="subject-book-count">
                    ${available ? `${exoCount} exercices disponibles` : 'Contenu bientôt disponible'}
                  </span>
                </div>
              </div>
              <div class="subject-book-progress">
                <div class="subject-book-progress-head">
                  <span>${available ? `${validated}/3 niveaux validés` : '—'}</span>
                  <strong>⭐ ${earnedStars}/${maxStars}</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
              </div>
              <div class="subject-book-foot">
                ${available ? '<span class="subject-open-hint">Ouvrir le cahier →</span>' : '<span class="pill">Bientôt</span>'}
                <span class="subject-book-moy">${maxScoreSum ? `Moyenne ${Math.round(maxScoreSum / DIFFICULTIES.length)} %` : 'À découvrir'}</span>
              </div>
            </button>
          `;
        })
        .join('')}
    </div>

    <h2 class="discover-title">Découvrir et expérimenter</h2>
    <section class="discover-row">
      ${[['maps', '', '🗺️', 'Cartes et planètes', 'Tous les continents, drapeaux, système solaire'], ['poetry', '', '🪶', 'Poésie', 'Lire, écouter, apprendre, rimer'], ['lab', 'geo', '📐', 'Géométrie', 'Tracés, angles, parallèles et solides'], ['lab', 'info', '💻', 'Informatique', 'Binaire, codes secrets, tri'], ['lab', 'robot', '🤖', 'Robotique', 'Programme ton robot'], ['lab', 'physique', '🔬', 'Physique', '16 expériences à tester'], ['lab', 'ia', '🧠', 'Intelligence artificielle', 'Entraîne un modèle et repère ses erreurs']]
        .map(([screen, lab, icon, name, desc]) => `<button type="button" class="card card-interactive discover-card" data-screen="${screen}" data-lab="${lab}"><span aria-hidden="true">${icon}</span><strong>${name}</strong><small>${desc}</small></button>`)
        .join('')}
    </section>

    <h2 class="discover-title">Modes de jeu</h2>
    <section class="mode-row" aria-label="Modes de jeu">
      ${MODES.filter((m) => m.id !== 'expert' && !m.hidden).map((m) => `
        <button type="button" class="card card-interactive mode-card" data-mode="${m.id}" ${m.id === 'seance' && sessionDone(grade) ? 'disabled' : ''}>
          <span class="mode-icon" aria-hidden="true">${m.icon}</span>
          <strong>${m.name}</strong>
          <small>${m.id === 'seance' && sessionDone(grade) ? '✓ Terminée pour aujourd’hui. À demain.' : m.desc}</small>
        </button>`).join('')}
    </section>

    <div class="expert-row">
      ${MODES.filter((m) => m.id === 'expert').map((m) => `
        <button type="button" class="card card-interactive mode-card" data-mode="${m.id}" ${m.id === 'seance' && sessionDone(grade) ? 'disabled' : ''}>
          <span class="mode-icon" aria-hidden="true">${m.icon}</span>
          <strong>${m.name}</strong>
          <small>${m.id === 'seance' && sessionDone(grade) ? '✓ Terminée pour aujourd’hui. À demain.' : m.desc}</small>
        </button>`).join('')}
    <details class="card lessons expert-review">
      <summary>📖 Réviser pour le Défi expert</summary>
      <p class="lessons-note">Des leçons courtes, rédigées avec une IA et pas encore relues par un enseignant.</p>
      ${gradeData.subjects.map((subj) => {
        const list = expertLessonsFor(grade, subj.id);
        return list.length ? `<div style="${notebookThemeStyle(subj.id)}"><h3 class="expert-title">${subj.icon} ${escapeHtml(subj.name)}</h3>${list.map((l) => lessonItem(l, { listen: subj.id !== 'anglais' })).join('')}</div>` : '';
      }).join('')}
    </details>

    </div>
  `;

  container.querySelector('#btn-back-home').addEventListener('click', () => navigate('home'));
  container.querySelectorAll('[data-jump]').forEach((button) => {
    button.addEventListener('click', () => {
      const section = container.querySelector(`.${button.dataset.jump}`);
      section.querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
      // On garde le titre de la partie visible
      const title = section.previousElementSibling;
      (title?.matches('.discover-title') ? title : section).scrollIntoView({ block: 'start' });
    });
  });
  container.querySelector('#btn-open-garden').addEventListener('click', () => navigate('garden', { grade }));
  container.querySelector('#btn-open-trophies').addEventListener('click', () =>
    navigate('trophies', { grade })
  );
  container.querySelector('#btn-open-quests').addEventListener('click', () =>
    navigate('quests', { grade, from: 'hub' })
  );

  bindLessonAudio(container.querySelector('.expert-review'));
  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => navigate('game', { grade, mode: btn.dataset.mode }));
  });

  container.querySelectorAll('[data-screen]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.screen, { grade, lab: btn.dataset.lab }));
  });

  let transitioning = false;
  container.querySelectorAll('[data-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (transitioning) return;
      const subjectId = btn.dataset.subject;
      const subject = gradeData.subjects.find((s) => s.id === subjectId);
      if (!subject) return;
      transitioning = true;
      const currentState = loadSave();
      playNotebookOpening(
        {
          subjectId,
          subjectName: subject.name,
          subjectIcon: subject.icon,
          gradeLabel: gradeData.label,
          playerName: currentState.playerName || 'Explorateur',
          exerciseCount: getSubjectExerciseCount(gradeData, subjectId),
          mascot: { equipped: currentState.mascot.equipped, species: getMascotForGrade(currentState, grade) }
        },
        () => {
          transitioning = false;
          navigate('levels', { grade, subjectId });
        }
      );
    });
  });
}
