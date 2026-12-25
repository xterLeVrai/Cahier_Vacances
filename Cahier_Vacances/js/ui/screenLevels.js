import { lessonsFor } from '../engine/lessons.js';
import { loadSave } from '../storage/saveManager.js';
import { loadGradeData, getExercisesFor } from '../engine/dataLoader.js';
import {
  DIFFICULTIES,
  UNLOCK_THRESHOLD,
  getLevelStats,
  isDifficultyUnlocked
} from '../engine/quizEngine.js';
import { getLevelBonusLabel } from '../engine/levelEngine.js';
import { getSpendablePoints } from '../engine/shopEngine.js';
import { notebookRings, notebookThemeStyle, escapeHtml } from './notebookDecor.js';
import { openImagier } from './english.js';

const CLOCK_WORDS = { '00': 'heures', 15: 'heures et quart', 30: 'heures et demie' };

function clockHtml(time) {
  const [h, m] = time.split(':');
  const label = m === '45' ? `${Number(h) + 1} heures moins le quart` : `${h} ${CLOCK_WORDS[m]}`;
  const hand = (turn, length, width, color) => `<line x1="50" y1="50" x2="${(50 + length * Math.sin(turn * 2 * Math.PI)).toFixed(1)}" y2="${(50 - length * Math.cos(turn * 2 * Math.PI)).toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  const numbers = Array.from({ length: 12 }, (_, i) => `<text x="${(50 + 37 * Math.sin((i + 1) * Math.PI / 6)).toFixed(1)}" y="${(53.5 - 37 * Math.cos((i + 1) * Math.PI / 6)).toFixed(1)}">${i + 1}</text>`).join('');
  return `<figure class="lesson-clock">
    <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#23304a" stroke-width="3"/>
      <g font-size="10" font-weight="800" text-anchor="middle" fill="#23304a">${numbers}</g>
      ${hand((Number(h) % 12 + Number(m) / 60) / 12, 20, 5, '#e11d48')}${hand(Number(m) / 60, 31, 3, '#2563eb')}<circle cx="50" cy="50" r="3" fill="#23304a"/></svg>
    <figcaption>${label}</figcaption>
  </figure>`;
}

function lessonsHtml(grade, subjectId) {
  const lessons = lessonsFor(grade, subjectId);
  if (!lessons.length) return '';
  return `<section class="card lessons" aria-labelledby="lessons-title">
    <h2 id="lessons-title">📖 Les leçons</h2>
    <p class="lessons-note">Lis la leçon, puis entraîne-toi.</p>
    ${lessons.map((l) => `<details class="lesson">
      <summary>${escapeHtml(l.title)}</summary>
      <ul>${l.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      ${l.clocks.length ? `<div class="lesson-clocks">${l.clocks.map(clockHtml).join('')}</div><p class="lessons-note">Petite aiguille en rouge, grande aiguille en bleu.</p>` : ''}
      ${l.clocks.length ? '<button type="button" class="btn-primary btn-sm lesson-practice">🖐️ Je m’entraîne avec l’horloge</button>' : ''}
      <p class="lesson-example"><strong>Exemple :</strong> ${escapeHtml(l.example)}</p>
      ${subjectId !== 'anglais' && window.speechSynthesis ? '<button type="button" class="btn-ghost btn-sm lesson-read">🔊 Écouter</button>' : ''}
    </details>`).join('')}
  </section>`;
}

function bindLessons(container, grade, navigate) {
  container.querySelectorAll('.lesson-practice').forEach((btn) => btn.addEventListener('click', () => navigate('game', { grade, mode: 'atelier', kind: 'clock' })));
  container.querySelectorAll('.lesson-read').forEach((btn) => btn.addEventListener('click', () => {
    const lesson = btn.closest('.lesson');
    const text = [...lesson.querySelectorAll('summary, li, p')].map((el) => el.textContent).join('. ');
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'fr-FR';
    speech.rate = 0.95;
    window.speechSynthesis.speak(speech);
  }));
}

export async function renderLevelsScreen(container, params, navigate) {
  const { grade, subjectId } = params;
  const state = loadSave();
  const gradeData = await loadGradeData(grade);
  const subject = gradeData.subjects.find((s) => s.id === subjectId);

  container.innerHTML = `
    <div class="notebook-levels" style="${notebookThemeStyle(subjectId)}">
      <div class="notebook-levels-nav">
        <button type="button" class="btn-ghost" id="btn-back-hub">← Retour aux matières (${escapeHtml(gradeData.label)})</button>
        <span class="pill">${escapeHtml(subject.icon)} ${escapeHtml(subject.name)}</span>
      </div>

      <section class="notebook-levels-cover">
        ${notebookRings(9)}
        <span class="notebook-tape" aria-hidden="true"></span>
        <div class="notebook-levels-head">
          <div class="subject-icon">${escapeHtml(subject.icon)}</div>
          <div>
            <small>Cahier de vacances • ${escapeHtml(gradeData.label)}</small>
            <h1>${escapeHtml(subject.name)}</h1>
            <p>
              Obtiens au moins <strong>${UNLOCK_THRESHOLD} %</strong> de bonnes réponses pour débloquer le niveau suivant
              et gagner des points pour monter de niveau.
            </p>
          </div>
        </div>
        <div class="notebook-levels-foot">
          <span>Choisis ton niveau : 🌱 Facile • 🚀 Moyen • 🏆 Difficile</span>
          <span>🪙 ${getSpendablePoints(state)} points disponibles</span>
        </div>
      </section>

      ${subjectId === 'anglais' ? '<button type="button" class="btn-teal imagier-open" id="btn-imagier">🔊 Imagier parlant : écoute les mots en anglais</button>' : ''}

      ${lessonsHtml(grade, subjectId)}

      <div class="notebook-level-list">
        ${DIFFICULTIES.map((diff, index) => {
          const unlocked = isDifficultyUnlocked(state, grade, subjectId, diff.id);
          const stats = getLevelStats(state, grade, subjectId, diff.id);
          const exos = getExercisesFor(gradeData, subjectId, diff.id);
          const prevLabel = index > 0 ? DIFFICULTIES[index - 1].label : '';

          return `
            <div class="card ${unlocked ? '' : 'card-locked'} level-row notebook-level-card" data-difficulty-theme="${diff.id}">
              <div class="level-card-main">
                <div class="subject-icon">${unlocked ? diff.badge : '🔒'}</div>
                <div>
                  <h3>${diff.label}</h3>
                  <p class="level-desc">
                    ${
                      unlocked
                        ? `${diff.desc} • Série de ${Math.min(5, exos.length)} questions (${exos.length} disponibles, plus des questions tirées au hasard)`
                        : `Réussis le niveau ${prevLabel} avec ${UNLOCK_THRESHOLD} % pour débloquer`
                    }
                  </p>
                  <div class="level-chips">
                    <span class="pill pill-points-soft">🪙 ${getLevelBonusLabel(diff.id)}</span>
                    <span class="pill">📝 ${Math.min(5, exos.length)} questions</span>
                  </div>
                </div>
              </div>

              <div class="level-card-side">
                ${
                  stats.attempts > 0
                    ? `<div class="level-best">
                         <span class="pill pill-gold">Meilleur : ${stats.bestScore}%</span>
                         <span class="level-stars">${'⭐'.repeat(stats.bestStars) || '☆'}</span>
                       </div>`
                    : '<span class="pill">Pas encore joué</span>'
                }
                <button
                  type="button"
                  class="${unlocked ? 'btn-primary' : 'btn-secondary'}"
                  data-difficulty="${diff.id}"
                  ${unlocked && exos.length > 0 ? '' : 'disabled'}
                >
                  ${unlocked ? 'Jouer →' : '🔒 Verrouillé'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  bindLessons(container, grade, navigate);
  container.querySelector('#btn-back-hub').addEventListener('click', () =>
    navigate('hub', { grade })
  );

  container.querySelector('#btn-imagier')?.addEventListener('click', openImagier);

  container.querySelectorAll('[data-difficulty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigate('game', { grade, subjectId, difficulty: btn.dataset.difficulty });
    });
  });
}
