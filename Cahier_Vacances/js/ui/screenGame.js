import { lessonsForMistake } from '../engine/lessonMatch.js';
import { getResume, saveResume, clearResume } from '../engine/resume.js';
import { addFlag, answerText } from '../engine/flags.js';
import { REVIEW_POINTS } from '../engine/quizEngine.js';
import { attachKeypad, isNumericAnswer } from './keypad.js';
import { attachSlate } from './slate.js';
import { lessonItem, bindLessonAudio } from './lessonView.js';
import { usesKeyboard } from './access.js';
import { loadGradeData, getExercisesFor, pickSeriesWithHistory, generateGames } from '../engine/dataLoader.js';
import { validateExerciseAnswer } from '../engine/validators.js';
import { DIFFICULTIES, recordSeriesResult, recordAnswer } from '../engine/quizEngine.js';
import { evaluateRewards } from '../engine/rewardsEngine.js';
import { recordDailyQuestProgress } from '../engine/questEngine.js';
import { loadSave, saveState } from '../storage/saveManager.js';
import { getMascotForGrade, getMascotInfo } from './mascotRenderer.js';
import { notebookRings, notebookThemeStyle, escapeHtml } from './notebookDecor.js';
import {
  renderProblemExercise,
  renderOrderingExercise,
  renderSortingExercise
} from './exerciseNewTypes.js';
import { playCorrectSound, playWrongSound, sfx } from './soundManager.js';
import { MINI_GAMES, GAME_LABELS, enableDragAndDrop } from './miniGames.js';
import { celebrate, shake, fireworks } from './fx.js';
import { renderTrack, moveHero, reactionHtml } from './companion.js';
import { canSpeak, speakExercise, speakText, stopSpeech } from './speech.js';
import { NEW_GAMES, NEW_GAME_LABELS } from './newGames.js';
import { playNotes, stopNotes } from './music.js';
import { say, learnEnglish, makeSpeakable, listenList, bindListenList } from './english.js';
import { generateQuestions } from '../engine/dynamicQuestions.js';
import { applyProgramme } from '../engine/programme.js';
import { MODES, buildMode, today, modeHistory } from './modes.js';
import { renderPuzzle } from './puzzleGames.js';

// Après une erreur : la leçon s'ouvre sur place, sans quitter la partie
function offerLesson(box, grade, exo) {
  const { lessons, matched } = lessonsForMistake(grade, exo);
  if (!lessons.length) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn-secondary btn-sm lesson-open';
  button.setAttribute('aria-expanded', 'false');
  button.textContent = matched ? '📖 Revoir la leçon' : '📖 Voir les leçons';
  const panel = document.createElement('div');
  panel.className = 'lessons lesson-panel';
  panel.hidden = true;
  panel.innerHTML = lessons.map((l) => lessonItem(l, { subject: l.subject || exo.subject })).join('');
  if (matched) panel.querySelector('details').open = true;
  bindLessonAudio(panel);
  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
  });
  box.append(button, panel);
}

// Lire la correction à voix haute, et signaler une question qui semble fausse
function feedbackTools(box, grade, subjectId, exo, spoken) {
  const row = document.createElement('div');
  row.className = 'feedback-tools';
  if (canSpeak()) {
    const read = document.createElement('button');
    read.type = 'button';
    read.className = 'btn-secondary btn-sm';
    read.textContent = '🔈 Lire la correction';
    read.addEventListener('click', () => speakText(spoken, { subject: subjectId === 'anglais' || exo.subject === 'anglais' ? 'anglais' : exo.subject || subjectId }));
    row.appendChild(read);
  }
  const flag = document.createElement('button');
  flag.type = 'button';
  flag.className = 'btn-ghost btn-sm';
  flag.textContent = '🚩 Signaler cette question';
  flag.addEventListener('click', () => {
    const saved = addFlag({ grade, subject: subjectId, question: exo.question, answer: answerText(exo), explanation: exo.explanation || '' });
    flag.textContent = saved ? '✓ Signalée, merci' : 'Impossible de l’enregistrer';
    flag.disabled = true;
  });
  row.appendChild(flag);
  box.appendChild(row);
}

// Une deuxième chance n'a de sens que s'il reste quelque chose à chercher
const SINGLE_TRY = ['problem', 'program', 'lights', 'piano', 'memory'];
const allowsRetry = (exo, mode) => !exo.puzzle && mode !== 'sprint' && !SINGLE_TRY.includes(exo.type)
  && !((exo.type === 'qcm' || exo.type === 'bubbles') && exo.choices?.length <= 2);

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export async function renderGameScreen(container, params, navigate) {
  const { grade, mode, kind } = params;
  // En mode de jeu, la matière change à chaque question
  let { subjectId, difficulty = 'moyen' } = params;
  const studentId = loadSave().activeStudentId;
  // Reprise d'une série interrompue : mêmes questions, mêmes réponses déjà données
  const saved = params.resume ? getResume(studentId) : null;
  if (params.resume && !saved) {
    navigate('hub', { grade });
    return;
  }
  const modeInfo = MODES.find((m) => m.id === mode);
  const gradeData = await loadGradeData(grade);
  const allExercises = getExercisesFor(gradeData, subjectId, difficulty);
  const state = loadSave();
  if (!state.questionHistory || typeof state.questionHistory !== 'object') {
    state.questionHistory = {};
  }
  const historyKey = `${grade}:${subjectId}:${difficulty}`;
  const fresh = () => applyProgramme(generateQuestions(grade, subjectId, difficulty), grade);
  const ownHistory = Array.isArray(state.questionHistory[historyKey])
    ? state.questionHistory[historyKey]
    : [];
  // Ce qui a été posé dans un mode de jeu compte aussi comme déjà vu
  const inSeries = new Set(allExercises.map((e) => e.id));
  const previousHistory = [...modeHistory(grade).filter((id) => inSeries.has(id) && !ownHistory.includes(id)), ...ownHistory];
  const { series: exercises, history: nextHistory } = saved
    ? { series: saved.exercises, history: [] }
    : modeInfo
    ? { series: buildMode(mode, gradeData, grade, kind), history: [] }
    : pickSeriesWithHistory(
      [...allExercises, ...fresh()],
      5,
      previousHistory,
      applyProgramme(generateGames(grade, subjectId, difficulty), grade)
    );
  if (!modeInfo && !saved && exercises.length) {
    state.questionHistory[historyKey] = nextHistory;
    saveState(state);
  }
  const subjectOf = (id) => gradeData.subjects.find((s) => s.id === id) || { id, name: id, icon: '📚' };
  let subject = subjectOf(subjectId);
  const difficultyInfo = DIFFICULTIES.find((d) => d.id === difficulty) || {
    id: difficulty,
    label: difficulty,
    badge: '✨'
  };

  // En anglais, chaque série contient au moins un exercice d'écoute
  if (!saved && subjectId === 'anglais' && exercises.length && !exercises.some((e) => e.audio)) {
    const listening = shuffleArray(fresh().filter((e) => e.audio));
    if (listening.length) exercises[Math.floor(Math.random() * exercises.length)] = listening[0];
  }
  learnEnglish([...allExercises, ...exercises]);

  if (!exercises.length) {
    container.innerHTML = `<div class="card"><p>${mode === 'revoir' ? 'Aucune erreur à revoir pour le moment. Fais d’abord quelques exercices, puis reviens ici.' : 'Aucun exercice disponible pour ce niveau.'}</p><button type="button" class="btn-primary" id="btn-empty-back">Retour</button></div>`;
    container.querySelector('#btn-empty-back').addEventListener('click', () => navigate('hub', { grade }));
    if (mode === 'lecon') container.querySelector('p').textContent = 'Pas assez de questions sur cette leçon.';
    return;
  }

  let currentIndex = saved?.index || 0;
  let correctCount = saved?.correctCount || 0;
  let currentStreak = saved?.currentStreak || 0;
  let bestStreak = saved?.bestStreak || 0;
  let answered = false;
  // Première erreur déjà notée sur la question en cours
  let missed = Boolean(saved?.missed);
  const results = saved ? [...saved.results] : [];
  const mistakes = saved ? [...saved.mistakes] : [];
  const startedAt = Date.now() - (saved?.elapsed || 0);
  const label = modeInfo ? modeInfo.name : `${subjectOf(params.subjectId).name}, niveau ${difficultyInfo.label.toLowerCase()}`;
  const persist = (index) => saveResume(studentId, {
    grade, mode, kind, subjectId: params.subjectId, difficulty: params.difficulty, label,
    exercises, index, missed, results, correctCount, currentStreak, bestStreak, mistakes,
    elapsed: Date.now() - startedAt
  });

  // Fin d'un mode de jeu : pas d'étoiles de niveau, un bilan simple et le record personnel
  const finishMode = () => {
    const save = loadSave();
    const total = exercises.length;
    const gained = correctCount * 2;
    save.points = (save.points || 0) + gained;
    let record = '';
    if (mode === 'sprint') {
      const seconds = Math.round((Date.now() - startedAt) / 1000);
      const best = { ...(save.stats.sprintBest || {}) };
      const previous = best[grade];
      const better = correctCount > 0 && (!previous || correctCount > previous.score || (correctCount === previous.score && seconds < previous.seconds));
      if (better) best[grade] = { score: correctCount, seconds };
      save.stats.sprintBest = best;
      record = better
        ? `<p><strong>Nouveau record : ${correctCount}/${total} en ${seconds} secondes.</strong></p>`
        : previous ? `<p>Cette fois : ${seconds} secondes. Ton record : ${previous.score}/${total} en ${previous.seconds} secondes.</p>` : '';
    }
    const session = mode === 'seance';
    if (session) save.stats.seance = { ...(save.stats.seance || {}), [grade]: today() };
    save.stats.correctAnswers = (save.stats.correctAnswers || 0) + correctCount;
    save.stats.answeredQuestions = (save.stats.answeredQuestions || 0) + total;
    // Une partie d'au moins 5 questions compte aussi comme une série
    const fullRun = total >= 5;
    const percentage = total ? Math.round((correctCount / total) * 100) : 0;
    if (fullRun) {
      save.stats.seriesCompleted = (save.stats.seriesCompleted || 0) + 1;
      if (percentage === 100) save.stats.perfectRuns = (save.stats.perfectRuns || 0) + 1;
    }
    saveState(save);
    recordDailyQuestProgress({ percentage, correctCount, pointsEarned: gained, partial: !fullRun });
    const rewards = evaluateRewards(loadSave(), fullRun ? { percentage, correctCount, totalCount: total, bestStreak, grade } : null);
    const badges = (rewards?.newBadges || []).map((b) => `<p>${b.icon} Nouveau trophée : <strong>${escapeHtml(b.name)}</strong></p>`).join('');
    stopNotes();
    container.innerHTML = `
      <div class="card mode-summary">
        <h2 tabindex="-1">${session ? '🌙 Tu as fini pour aujourd’hui' : `${modeInfo.icon} ${escapeHtml(modeInfo.name)}`}</h2>
        ${session ? '<p>Ta séance est terminée. Tu peux fermer le cahier et aller jouer. À demain.</p>' : ''}
        <p style="font-size:1.6rem;"><strong>${correctCount} / ${total}</strong> bonnes réponses</p>
        ${record}
        <p>+ ${gained} points</p>
        ${badges}
        ${mistakes.length ? `<details class="summary-mistakes"><summary>Revoir mes erreurs (${mistakes.length})</summary>
          <ul>${mistakes.map((m) => `<li><strong>${escapeHtml(m.question)}</strong><span>${escapeHtml(m.explanation)}</span></li>`).join('')}</ul></details>` : '<p>Aucune erreur, bravo.</p>'}
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          ${mode === 'lecon' ? '<button type="button" class="btn-secondary" id="btn-mode-book">📖 Retour au cahier</button>' : ''}
          ${session ? '<button type="button" class="btn-primary" id="btn-mode-garden">🌻 Voir mon jardin</button>' : '<button type="button" class="btn-primary" id="btn-mode-again">Rejouer</button>'}
          <button type="button" class="btn-secondary" id="btn-other-book">📚 Choisir un autre cahier</button>
          <button type="button" class="btn-secondary" id="btn-end-home">🏠 Accueil</button>
        </div>
      </div>`;
    container.querySelector('#btn-mode-again')?.addEventListener('click', () => navigate('game', { grade, mode, kind, subjectId: params.subjectId }));
    container.querySelector('#btn-mode-book')?.addEventListener('click', () => navigate('levels', { grade, subjectId: params.subjectId }));
    container.querySelector('#btn-mode-garden')?.addEventListener('click', () => navigate('garden', { grade }));
    container.querySelector('#btn-other-book').addEventListener('click', () => navigate('hub', { grade, toBooks: true }));
    container.querySelector('#btn-end-home').addEventListener('click', () => navigate('home'));
    container.querySelector('h2').focus();
  };

  const finishRun = () => {
    clearResume(studentId);
    if (modeInfo) {
      finishMode();
      return;
    }
    const summary = recordSeriesResult(grade, subjectId, difficulty, correctCount, exercises.length);
    const questUpdate = recordDailyQuestProgress(summary);
    const rewards = evaluateRewards(loadSave(), { ...summary, difficulty, grade, subjectId, bestStreak });
    navigate('summary', { grade, subjectId, difficulty, summary: { ...summary, bestStreak }, mistakes, rewards, questUpdate });
  };

  const renderCurrent = () => {
    answered = false;
    const shownAt = Date.now();
    const seconds = () => (Date.now() - shownAt) / 1000;
    stopNotes();
    const exo = exercises[currentIndex];
    if (modeInfo) {
      subjectId = exo.subject;
      subject = subjectOf(subjectId);
      difficulty = exo.difficulty || 'moyen';
    }
    const mascotInfo = getMascotInfo(getMascotForGrade(loadSave(), grade));
    const mascotFirstName = mascotInfo.name.split(' ')[0];

    container.innerHTML = `
      <div class="notebook-game" style="${notebookThemeStyle(subjectId)}">
        <div class="game-topbar notebook-topbar">
          <button type="button" class="btn-ghost btn-sm notebook-quit" id="btn-quit-game">← Quitter</button>
          ${renderTrack(grade, exercises.length, results)}
          <span class="pill pill-gold">${currentIndex + 1} / ${exercises.length}</span>
        </div>

        <section class="notebook-sheet game-stage">
          ${notebookRings(9)}
          <span class="notebook-tape" aria-hidden="true"></span>

          <div class="notebook-sheet-head">
            <span class="notebook-subject-tag">${escapeHtml(subject.icon)} ${escapeHtml(subject.name)}</span>
            <span class="notebook-difficulty-tag">${modeInfo ? `${modeInfo.icon} ${escapeHtml(modeInfo.name)}` : `${escapeHtml(difficultyInfo.badge)} ${escapeHtml(difficultyInfo.label)}`}</span>
          </div>
          ${GAME_LABELS[exo.type] || NEW_GAME_LABELS[exo.type] ? `<span class="game-tag">${GAME_LABELS[exo.type] || NEW_GAME_LABELS[exo.type]}</span>` : ''}
          <div class="question-header">
            <p class="question-text" tabindex="-1">${escapeHtml(exo.question)}</p>
            ${canSpeak() ? '<button type="button" class="speak-btn" id="btn-speak" title="Lire la consigne à voix haute" aria-label="Lire la consigne à voix haute">🔈 Lire</button>' : ''}
            ${exo.illustration && !exo.puzzle ? `<div class="question-illustration" style="font-size:2.8rem;">${escapeHtml(exo.illustration)}</div>` : ''}
          </div>

          ${exo.audio ? '<button type="button" class="listen-btn" id="btn-listen">🔊 Écouter</button>' : ''}
          <div id="exercise-interactive-zone"></div>

          <div class="notebook-actions-row">
            <button type="button" class="btn-secondary btn-sm" id="btn-hint" aria-expanded="false" aria-controls="hint-container">💡 Indice de ${escapeHtml(mascotFirstName)}</button>
            <div id="action-zone"></div>
          </div>

          <div id="hint-container" class="hint-box hidden">
            <span style="font-size:1.5rem;">${escapeHtml(mascotInfo.icon)}</span>
            <span>${escapeHtml(exo.hint)}</span>
          </div>

          <div id="feedback-container" role="status" class="hidden"></div>
        </section>
      </div>
    `;

    container.querySelector('#btn-quit-game').addEventListener('click', () => {
      if (modeInfo && mode !== 'lecon') navigate('hub', { grade });
      else navigate('levels', { grade, subjectId: params.subjectId });
    });

    container.querySelector('#btn-speak')?.addEventListener('click', () => speakExercise(exo, container.querySelector('#exercise-interactive-zone')));
    if (usesKeyboard()) container.querySelector('.question-text').focus();

    container.querySelector('#btn-hint').addEventListener('click', (event) => {
      const hint = container.querySelector('#hint-container');
      const visible = !hint.classList.toggle('hidden');
      event.currentTarget.setAttribute('aria-expanded', String(visible));
      if (visible) hint.scrollIntoView({ block: 'nearest' });
    });

    let interactiveZone = container.querySelector('#exercise-interactive-zone');
    const actionZone = container.querySelector('#action-zone');
    const feedbackEl = container.querySelector('#feedback-container');

    const listen = () => (exo.audio.speech ? say(exo.audio.speech) : playNotes(exo.audio.notes, exo.audio.instrument));
    if (exo.audio) {
      const listenBtn = container.querySelector('#btn-listen');
      listenBtn.addEventListener('click', listen);
      setTimeout(() => { if (listenBtn.isConnected && !answered) listen(); }, 450);
    }

    const retryNote = () => {
      if (container.querySelector('.retry-note')) return;
      const note = document.createElement('p');
      note.className = 'retry-note';
      note.setAttribute('role', 'status');
      note.textContent = '🔄 Pas encore. Tu as une deuxième chance.';
      interactiveZone.before(note);
    };

    const noteMistake = () => {
      recordAnswer(grade, subjectId, exo, false, seconds());
      mistakes.push({ question: exo.question, explanation: exo.explanation });
    };

    // La première erreur compte pour la révision ; l'enfant peut encore réussir la question
    const secondChance = (reset) => {
      missed = true;
      noteMistake();
      currentStreak = 0;
      playWrongSound();
      shake(container.querySelector('.game-stage'));
      persist(currentIndex);
      // On laisse le jeu finir son traitement avant de remettre la question en place
      queueMicrotask(() => {
        reset();
        retryNote();
      });
    };

    const remount = () => {
      const fresh = interactiveZone.cloneNode(false);
      interactiveZone.replaceWith(fresh);
      interactiveZone = fresh;
      actionZone.innerHTML = '';
      mount();
    };

    const showFeedback = (isCorrect, note = '') => {
      if (answered) return;
      if (!isCorrect && !missed && allowsRetry(exo, mode)) {
        secondChance(exo.type === 'fill_blank' ? () => {
          const input = interactiveZone.querySelector('#fill-answer-input');
          input.disabled = false;
          input.focus();
          input.select();
        } : remount);
        return;
      }
      answered = true;
      results.push(isCorrect);
      let review;
      if (!missed) {
        if (isCorrect) review = recordAnswer(grade, subjectId, exo, true, seconds());
        else noteMistake();
      }
      container.querySelector('.retry-note')?.remove();
      interactiveZone.querySelector('.keypad')?.remove();
      moveHero(container, exercises.length, results);
      if (isCorrect) {
        correctCount++;
        // Réussie au second essai : la question compte, mais la série de réussites repart
        currentStreak = missed ? 0 : currentStreak + 1;
        bestStreak = Math.max(bestStreak, currentStreak);
        playCorrectSound(currentStreak);
        celebrate(interactiveZone, currentStreak);
        if (currentStreak >= 3) fireworks(currentStreak);
      } else {
        currentStreak = 0;
        playWrongSound();
        shake(container.querySelector('.game-stage'));
      }

      feedbackEl.className = `feedback-banner ${isCorrect ? 'ok' : 'ko'}`;
      feedbackEl.innerHTML = `
        ${reactionHtml(grade, isCorrect, currentStreak)}
        <strong>${isCorrect ? '🎉 Bravo ! Bonne réponse !' : '💡 Pas tout à fait, voici l’astuce :'}</strong>
        ${note ? `<span>${escapeHtml(note)}</span>` : ''}
        <span>${escapeHtml(exo.explanation)}</span>
        ${review?.reviewed ? `<span><strong>🔁 Erreur corrigée : +${REVIEW_POINTS} points.</strong></span>` : ''}
        ${subjectId === 'anglais' ? listenList(exo) : ''}
      `;
      bindListenList(feedbackEl);
      feedbackTools(feedbackEl, grade, subjectId, exo, [note, exo.explanation].filter(Boolean).join('. '));
      if (!isCorrect) offerLesson(feedbackEl, grade, { ...exo, subject: exo.subject || subjectId });
      missed = false;
      persist(currentIndex + 1);
      feedbackEl.classList.remove('hidden');

      const isLast = currentIndex === exercises.length - 1;
      actionZone.innerHTML = `
        <button type="button" class="btn-primary" id="btn-next-question">
          ${isLast ? 'Voir mon bilan 🏆' : 'Question suivante →'}
        </button>
      `;
      if (usesKeyboard()) actionZone.querySelector('#btn-next-question').focus();
      if (feedbackEl.getBoundingClientRect().bottom > window.innerHeight) {
        feedbackEl.scrollIntoView({ block: 'nearest' });
      }
      actionZone.querySelector('#btn-next-question').addEventListener('click', () => {
        stopNotes();
        stopSpeech();
        if (isLast) {
          finishRun();
        } else {
          sfx('flip');
          currentIndex++;
          renderCurrent();
          window.scrollTo(0, 0);
          dispatchEvent(new CustomEvent('cap:pause-point'));
        }
      });
    };

    const mount = () => {
    if (exo.puzzle) {
      renderPuzzle({ mode, board: exo.puzzle, zone: interactiveZone, actionZone, showFeedback });
    } else if (exo.type === 'qcm') {
      interactiveZone.innerHTML = `
        <div class="qcm-grid">
          ${exo.choices
            .map(
              (choice, idx) => `
                <button type="button" class="choice-btn" data-choice="${idx}">
                  <span class="choice-letter">${'ABCD'[idx] || idx + 1}</span>
                  <span class="choice-text">${escapeHtml(choice)}</span>
                </button>
              `
            )
            .join('')}
        </div>
      `;
      interactiveZone.querySelectorAll('[data-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const chosen = Number(btn.dataset.choice);
          const ok = validateExerciseAnswer(exo, chosen);
          if (!ok && !missed && allowsRetry(exo, mode)) {
            // La bonne réponse reste cachée pour le second essai
            btn.disabled = true;
            btn.classList.add('is-wrong');
            secondChance(() => {});
            return;
          }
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
          <span>${escapeHtml(exo.promptBefore || '')}</span>
          <input id="fill-answer-input" class="input-field fill-input" type="text" autocomplete="off" aria-label="Ta réponse" placeholder="Ta réponse..." />
          <span>${escapeHtml(exo.promptAfter || '')}</span>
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
      if (isNumericAnswer(exo.acceptedAnswers)) attachKeypad(input, interactiveZone.querySelector('.fill-blank-box'));
      input.focus();
    } else if (exo.type === 'matching') {
      const rightItems = shuffleArray(exo.pairs.map((p) => ({ id: p.id, text: p.right })));
      let selectedLeftId = null;
      const userPairs = {}; // leftId -> rightId

      const renderMatching = () => {
        const pairOrder = exo.pairs.map((p) => p.id);
        interactiveZone.innerHTML = `
          <p class="matching-instructions">
            Touche un élément à gauche, puis son correspondant à droite pour les associer :
          </p>
          <div class="matching-grid">
            <div class="matching-col">
              ${exo.pairs
                .map((p, idx) => {
                  const isSel = selectedLeftId === p.id;
                  const paired = Boolean(userPairs[p.id]);
                  const cls = isSel ? 'is-selected' : paired ? `pair-${idx % 4}` : '';
                  return `<button type="button" class="match-item ${cls}" data-left="${p.id}" ${answered ? 'disabled' : ''}>${escapeHtml(p.left)}</button>`;
                })
                .join('')}
            </div>
            <div class="matching-col">
              ${rightItems
                .map((r) => {
                  const matchedLeftId = Object.keys(userPairs).find((l) => userPairs[l] === r.id);
                  const pairIdx = matchedLeftId ? pairOrder.indexOf(matchedLeftId) : -1;
                  const cls = pairIdx >= 0 ? `pair-${pairIdx % 4}` : '';
                  return `<button type="button" class="match-item ${cls}" data-right="${r.id}" ${answered ? 'disabled' : ''}>${escapeHtml(r.text)}</button>`;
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
              if (usesKeyboard()) interactiveZone.querySelector('[data-right]')?.focus();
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
              if (usesKeyboard()) {
                const next = [...interactiveZone.querySelectorAll('[data-left]')].find((el) => !userPairs[el.dataset.left]);
                (next || actionZone.querySelector('#btn-validate-match'))?.focus();
              }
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
    } else if (exo.type === 'problem') {
      renderProblemExercise({ exo, interactiveZone, actionZone, showFeedback, isAnswered: () => answered });
    } else if (exo.type === 'ordering') {
      renderOrderingExercise({ exo, interactiveZone, actionZone, showFeedback, isAnswered: () => answered });
    } else if (exo.type === 'sorting') {
      renderSortingExercise({ exo, interactiveZone, actionZone, showFeedback, isAnswered: () => answered });
    } else if (MINI_GAMES[exo.type]) {
      MINI_GAMES[exo.type]({ exo, zone: interactiveZone, actionZone, showFeedback, isAnswered: () => answered });
    } else if (NEW_GAMES[exo.type]) {
      NEW_GAMES[exo.type]({ exo, zone: interactiveZone, actionZone, showFeedback, isAnswered: () => answered });
    }
    enableDragAndDrop(interactiveZone);
    if (subjectId === 'anglais') makeSpeakable(interactiveZone);
    };

    attachSlate(container.querySelector('.notebook-actions-row'));
    mount();
    if (missed) retryNote();
  };

  // Toutes les réponses étaient données : il ne restait qu'à voir le bilan
  if (currentIndex >= exercises.length) setTimeout(finishRun, 0);
  else renderCurrent();
}
