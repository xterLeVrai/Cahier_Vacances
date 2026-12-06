import { loadGradeData, getExercisesFor, pickRandomSeries } from '../engine/dataLoader.js';
import { validateExerciseAnswer } from '../engine/validators.js';
import { recordSeriesResult } from '../engine/quizEngine.js';
import { evaluateRewards } from '../engine/rewardsEngine.js';
import { loadSave } from '../storage/saveManager.js';
import { getMascotForGrade, getMascotInfo } from './mascotRenderer.js';

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export async function renderGameScreen(container, params, navigate) {
  const { grade, subjectId, difficulty } = params;
  const gradeData = await loadGradeData(grade);
  const allExercises = getExercisesFor(gradeData, subjectId, difficulty);
  const exercises = pickRandomSeries(allExercises, 5);

  if (!exercises.length) {
    container.innerHTML = `<div class="card"><p>Aucun exercice disponible pour ce niveau.</p></div>`;
    return;
  }

  let currentIndex = 0;
  let correctCount = 0;
  let answered = false;

  const renderCurrent = () => {
    answered = false;
    const exo = exercises[currentIndex];
    const progressPct = Math.round(((currentIndex) / exercises.length) * 100);
    const mascotInfo = getMascotInfo(getMascotForGrade(loadSave(), grade));
    const mascotFirstName = mascotInfo.name.split(' ')[0];

    container.innerHTML = `
      <div class="game-topbar">
        <button type="button" class="btn-ghost btn-sm" id="btn-quit-game">✕ Quitter</button>
        <div class="progress-track" style="flex:1;">
          <div class="progress-fill" style="width:${progressPct}%"></div>
        </div>
        <span class="pill">Question ${currentIndex + 1} / ${exercises.length}</span>
      </div>

      <section class="card game-stage">
        <div class="question-header">
          <p class="question-text">${exo.question}</p>
          ${exo.illustration ? `<div class="question-illustration" style="font-size:2.8rem;">${exo.illustration}</div>` : ''}
        </div>

        <div id="exercise-interactive-zone"></div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn-secondary btn-sm" id="btn-hint">💡 Indice de ${mascotFirstName}</button>
          <div id="action-zone"></div>
        </div>

        <div id="hint-container" class="hint-box hidden">
          <span style="font-size:1.5rem;">${mascotInfo.icon}</span>
          <span>${exo.hint}</span>
        </div>

        <div id="feedback-container" class="hidden"></div>
      </section>
    `;

    container.querySelector('#btn-quit-game').addEventListener('click', () => {
      navigate('levels', { grade, subjectId });
    });

    container.querySelector('#btn-hint').addEventListener('click', () => {
      container.querySelector('#hint-container').classList.remove('hidden');
    });

    const interactiveZone = container.querySelector('#exercise-interactive-zone');
    const actionZone = container.querySelector('#action-zone');
    const feedbackEl = container.querySelector('#feedback-container');

    const showFeedback = (isCorrect) => {
      if (answered) return;
      answered = true;
      if (isCorrect) correctCount++;

      feedbackEl.className = `feedback-banner ${isCorrect ? 'ok' : 'ko'}`;
      feedbackEl.innerHTML = `
        <strong>${isCorrect ? '🎉 Bravo ! Bonne réponse !' : '💡 Pas tout à fait, voici l’astuce :'}</strong>
        <span>${exo.explanation}</span>
      `;
      feedbackEl.classList.remove('hidden');

      const isLast = currentIndex === exercises.length - 1;
      actionZone.innerHTML = `
        <button type="button" class="btn-primary" id="btn-next-question">
          ${isLast ? 'Voir mon bilan 🏆' : 'Question suivante →'}
        </button>
      `;
      actionZone.querySelector('#btn-next-question').addEventListener('click', () => {
        if (isLast) {
          const summary = recordSeriesResult(grade, subjectId, difficulty, correctCount, exercises.length);
          const rewards = evaluateRewards(loadSave(), { ...summary, difficulty });
          navigate('summary', { grade, subjectId, difficulty, summary, rewards });
        } else {
          currentIndex++;
          renderCurrent();
        }
      });
    };

    if (exo.type === 'qcm') {
      interactiveZone.innerHTML = `
        <div class="qcm-grid">
          ${exo.choices
            .map(
              (choice, idx) =>
                `<button type="button" class="choice-btn" data-choice="${idx}">${choice}</button>`
            )
            .join('')}
        </div>
      `;
      interactiveZone.querySelectorAll('[data-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const chosen = Number(btn.dataset.choice);
          const ok = validateExerciseAnswer(exo, chosen);
          interactiveZone.querySelectorAll('[data-choice]').forEach((b) => {
            b.disabled = true;
            const idx = Number(b.dataset.choice);
            if (idx === exo.answerIndex) b.classList.add('is-correct');
            else if (idx === chosen && !ok) b.classList.add('is-wrong');
          });
          showFeedback(ok);
        });
      });
    } else if (exo.type === 'fill_blank') {
      interactiveZone.innerHTML = `
        <div class="fill-blank-box">
          <span>${exo.promptBefore || ''}</span>
          <input id="fill-answer-input" class="input-field fill-input" type="text" autocomplete="off" placeholder="Ta réponse..." />
          <span>${exo.promptAfter || ''}</span>
        </div>
      `;
      actionZone.innerHTML = `<button type="button" class="btn-primary" id="btn-validate-fill">Valider</button>`;

      const input = interactiveZone.querySelector('#fill-answer-input');
      const submitFill = () => {
        if (answered) return;
        const val = input.value;
        if (!val.trim()) return;
        input.disabled = true;
        const ok = validateExerciseAnswer(exo, val);
        showFeedback(ok);
      };
      actionZone.querySelector('#btn-validate-fill').addEventListener('click', submitFill);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') submitFill();
      });
      input.focus();
    } else if (exo.type === 'matching') {
      const rightItems = shuffleArray(exo.pairs.map((p) => ({ id: p.id, text: p.right })));
      let selectedLeftId = null;
      const userPairs = {}; // leftId -> rightId

      const renderMatching = () => {
        const pairOrder = exo.pairs.map((p) => p.id);
        interactiveZone.innerHTML = `
          <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:10px;">
            Touche un élément à gauche, puis son correspondant à droite pour les associer :
          </p>
          <div class="matching-grid">
            <div class="matching-col">
              ${exo.pairs
                .map((p, idx) => {
                  const isSel = selectedLeftId === p.id;
                  const paired = Boolean(userPairs[p.id]);
                  const cls = isSel ? 'is-selected' : paired ? `pair-${idx % 4}` : '';
                  return `<button type="button" class="match-item ${cls}" data-left="${p.id}" ${answered ? 'disabled' : ''}>${p.left}</button>`;
                })
                .join('')}
            </div>
            <div class="matching-col">
              ${rightItems
                .map((r) => {
                  const matchedLeftId = Object.keys(userPairs).find((l) => userPairs[l] === r.id);
                  const pairIdx = matchedLeftId ? pairOrder.indexOf(matchedLeftId) : -1;
                  const cls = pairIdx >= 0 ? `pair-${pairIdx % 4}` : '';
                  return `<button type="button" class="match-item ${cls}" data-right="${r.id}" ${answered ? 'disabled' : ''}>${r.text}</button>`;
                })
                .join('')}
            </div>
          </div>
        `;

        if (!answered) {
          interactiveZone.querySelectorAll('[data-left]').forEach((btn) => {
            btn.addEventListener('click', () => {
              selectedLeftId = btn.dataset.left;
              renderMatching();
            });
          });

          interactiveZone.querySelectorAll('[data-right]').forEach((btn) => {
            btn.addEventListener('click', () => {
              if (!selectedLeftId) return;
              const rightId = btn.dataset.right;
              // Libère ce rightId s'il était déjà associé ailleurs
              for (const k of Object.keys(userPairs)) {
                if (userPairs[k] === rightId) delete userPairs[k];
              }
              userPairs[selectedLeftId] = rightId;
              selectedLeftId = null;
              renderMatching();
            });
          });
        }

        const allPaired = Object.keys(userPairs).length === exo.pairs.length;
        if (!answered) {
          actionZone.innerHTML = `
            <button type="button" class="btn-primary" id="btn-validate-match" ${allPaired ? '' : 'disabled'}>
              Valider les paires
            </button>
          `;
          if (allPaired) {
            actionZone.querySelector('#btn-validate-match').addEventListener('click', () => {
              const ok = validateExerciseAnswer(exo, userPairs);
              showFeedback(ok);
              interactiveZone.querySelectorAll('button').forEach((b) => (b.disabled = true));
            });
          }
        }
      };

      renderMatching();
    }
  };

  renderCurrent();
}
