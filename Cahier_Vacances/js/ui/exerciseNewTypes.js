import { attachKeypad, isNumericAnswer } from './keypad.js';
import { validateExerciseAnswer, validateProblemStep } from '../engine/validators.js';
import { escapeHtml } from './notebookDecor.js';
import { playCorrectSound, playWrongSound } from './soundManager.js';

function shuffleIndices(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (length > 2 && arr.every((v, i) => v === i)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

/* ------------------------------------------------------------------ *
 * Problème à étapes guidées
 * ------------------------------------------------------------------ */
export function renderProblemExercise({ exo, interactiveZone, actionZone, showFeedback, isAnswered }) {
  const steps = Array.isArray(exo.steps) ? exo.steps : [];
  let stepIndex = 0;
  let allCorrect = true;
  let stepSolved = false;

  if (!steps.length) {
    showFeedback(false);
    return;
  }

  const renderStep = () => {
    const step = steps[stepIndex];
    const isLast = stepIndex === steps.length - 1;
    stepSolved = false;
    let misses = 0;
    const unit = step.unit ? `<span class="problem-unit">${escapeHtml(step.unit)}</span>` : '';

    interactiveZone.innerHTML = `
      <div class="problem-card">
        <div class="problem-steps-dots" aria-label="Étape ${stepIndex + 1} sur ${steps.length}">
          ${steps
            .map((_, i) => {
              const cls = i < stepIndex ? 'is-done' : i === stepIndex ? 'is-current' : '';
              return `<span class="problem-dot ${cls}">${i < stepIndex ? '✓' : i + 1}</span>`;
            })
            .join('')}
        </div>
        <div class="problem-step">
          <span class="problem-step-label">Étape ${stepIndex + 1} / ${steps.length}</span>
          <p class="problem-step-prompt">${escapeHtml(step.prompt)}</p>
          ${
            step.type === 'choice'
              ? `<div class="qcm-grid problem-choices">
                  ${(step.choices || [])
                    .map(
                      (choice, idx) => `
                        <button type="button" class="choice-btn" data-step-choice="${idx}">
                          <span class="choice-letter">${'ABCD'[idx] || idx + 1}</span>
                          <span class="choice-text">${escapeHtml(choice)}</span>
                        </button>
                      `
                    )
                    .join('')}
                </div>`
              : `<div class="fill-blank-box problem-input-box">
                  <input id="problem-step-input" class="input-field fill-input" type="text" inputmode="${step.inputMode || 'text'}" autocomplete="off" placeholder="Ta réponse..." />
                  ${unit}
                </div>`
          }
          <div id="problem-step-feedback" class="problem-step-feedback hidden"></div>
        </div>
      </div>
    `;

    const stepFeedback = interactiveZone.querySelector('#problem-step-feedback');
    const actionEl = actionZone;

    const finishStep = () => {
      stepSolved = true;
      playCorrectSound();
      stepFeedback.className = 'problem-step-feedback is-ok';
      stepFeedback.innerHTML = `
        <strong>✅ Bien joué !</strong>
        <span>${escapeHtml(step.explanation || '')}</span>
      `;
      stepFeedback.classList.remove('hidden');
      actionEl.innerHTML = `
        <button type="button" class="btn-primary" id="btn-problem-next">
          ${isLast ? 'Terminer le problème ✓' : 'Étape suivante →'}
        </button>
      `;
      actionEl.querySelector('#btn-problem-next').addEventListener('click', () => {
        if (isLast) {
          showFeedback(allCorrect);
        } else {
          stepIndex++;
          renderStep();
        }
      });
      if (!isLast) {
        actionEl.querySelector('#btn-problem-next').focus();
      }
    };

    const showStepError = () => {
      allCorrect = false;
      playWrongSound();
      stepFeedback.className = 'problem-step-feedback is-ko';
      stepFeedback.innerHTML = `
        <strong>🤔 Pas encore…</strong>
        <span>Observe bien l’énoncé et réessaie.</span>
      `;
      stepFeedback.classList.remove('hidden');
      misses++;
      if (misses < 2) return;
      stepFeedback.insertAdjacentHTML('beforeend', '<button type="button" class="btn-secondary btn-sm" data-reveal>👀 Voir la réponse</button>');
      stepFeedback.querySelector('[data-reveal]').addEventListener('click', () => {
        const answer = step.type === 'choice' ? step.choices[step.answerIndex] : step.acceptedAnswers[0];
        interactiveZone.querySelectorAll('[data-step-choice], #problem-step-input').forEach((el) => (el.disabled = true));
        finishStep();
        stepFeedback.querySelector('strong').textContent = `La réponse était : ${answer}`;
      });
    };

    if (step.type === 'choice') {
      interactiveZone.querySelectorAll('[data-step-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (stepSolved || isAnswered()) return;
          const chosen = Number(btn.dataset.stepChoice);
          const ok = validateProblemStep(step, chosen);
          if (ok) {
            interactiveZone.querySelectorAll('[data-step-choice]').forEach((b) => {
              b.disabled = true;
              if (Number(b.dataset.stepChoice) === Number(step.answerIndex)) {
                b.classList.add('is-correct');
              }
            });
            finishStep();
          } else {
            btn.disabled = true;
            btn.classList.add('is-wrong');
            showStepError();
          }
        });
      });
    } else {
      const input = interactiveZone.querySelector('#problem-step-input');
      const inputBox = interactiveZone.querySelector('.problem-input-box');
      // Avec une unité, la variante « 400 cm² » ne doit pas priver du pavé de chiffres
      const expected = step.acceptedAnswers || step.answers || [];
      if (isNumericAnswer(step.unit ? [].concat(expected).slice(0, 1) : expected)) attachKeypad(input, inputBox);
      actionEl.innerHTML = `<button type="button" class="btn-primary" id="btn-problem-validate">Valider l’étape</button>`;
      const submit = () => {
        if (stepSolved || isAnswered()) return;
        const value = input.value;
        if (!value.trim()) {
          input.focus();
          return;
        }
        const ok = validateProblemStep(step, value);
        if (ok) {
          input.disabled = true;
          inputBox.classList.remove('has-error');
          finishStep();
        } else {
          inputBox.classList.add('has-error');
          showStepError();
          input.select();
        }
      };
      actionEl.querySelector('#btn-problem-validate').addEventListener('click', submit);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submit();
        }
      });
      input.focus();
    }
  };

  renderStep();
}

/* ------------------------------------------------------------------ *
 * Remettre dans l'ordre
 * ------------------------------------------------------------------ */
export function renderOrderingExercise({ exo, interactiveZone, actionZone, showFeedback, isAnswered }) {
  const items = exo.items || [];
  let poolOrder = shuffleIndices(items.length);
  // Une case par numéro : null tant qu'elle est libre
  let placed = items.map(() => null);
  let target = null; // numéro choisi par l'élève pour la prochaine étiquette
  let lastResult = null;

  const firstFree = () => placed.indexOf(null);

  // Étiquette venue de la réserve : celle qui occupait déjà la case y retourne
  const placeFromPool = (idx, pos) => {
    if (isAnswered() || pos < 0 || !poolOrder.includes(idx)) return;
    poolOrder = poolOrder.filter((i) => i !== idx);
    if (placed[pos] !== null) poolOrder.push(placed[pos]);
    placed[pos] = idx;
    target = null;
    renderOrder();
  };

  const remove = (pos) => {
    if (isAnswered() || placed[pos] === null) return;
    poolOrder.push(placed[pos]);
    placed[pos] = null;
    target = null;
    renderOrder();
  };

  const swap = (from, to) => {
    if (isAnswered() || from === to) return;
    [placed[from], placed[to]] = [placed[to], placed[from]];
    target = null;
    renderOrder();
  };

  const renderOrder = (focusSelector) => {
    const answered = isAnswered();
    interactiveZone.innerHTML = `
      <p class="exercise-instructions">
        ${escapeHtml(exo.instructions || 'Glisse chaque étiquette sur son numéro, ou touche-les dans le bon ordre.')}
      </p>
      <div class="ordering-slots" role="group" aria-label="Ordre choisi">
        ${placed
          .map((itemIdx, pos) => {
            if (itemIdx === null) {
              const chosen = target === pos;
              return `
                <button type="button" class="ordering-slot is-empty ${chosen ? 'is-target' : ''}" data-slot="${pos}" aria-pressed="${chosen}" aria-label="Numéro ${pos + 1}, libre" ${answered ? 'disabled' : ''}>
                  <span class="ordering-number">${pos + 1}</span>
                  <span class="ordering-empty-label">${chosen ? 'Touche l’étiquette qui va ici' : '…'}</span>
                </button>
              `;
            }
            const cls = lastResult === null ? '' : lastResult ? 'is-correct' : 'is-wrong';
            return `
              <button type="button" class="ordering-slot is-filled ${cls}" data-slot="${pos}" data-placed-pos="${pos}" aria-label="Numéro ${pos + 1} : ${escapeHtml(items[itemIdx])}. Toucher pour retirer" ${answered ? 'disabled' : ''}>
                <span class="ordering-number">${pos + 1}</span>
                <span class="ordering-label">${escapeHtml(items[itemIdx])}</span>
                ${answered ? '' : '<span class="ordering-grip" aria-hidden="true">⠿</span>'}
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="ordering-pool" role="group" aria-label="Étiquettes à placer">
        ${
          poolOrder.length
            ? poolOrder
                .map(
                  (idx) => `
                    <button type="button" class="ordering-chip" data-pool-idx="${idx}" ${answered ? 'disabled' : ''}>
                      ${escapeHtml(items[idx])}
                    </button>
                  `
                )
                .join('')
            : '<span class="ordering-pool-empty">Toutes les étiquettes sont placées !</span>'
        }
      </div>
    `;
    if (answered) return;

    interactiveZone.querySelectorAll('[data-pool-idx]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        placeFromPool(Number(btn.dataset.poolIdx), target ?? firstFree());
        // Au clavier, on garde la main sur l'étiquette suivante
        if (e.detail === 0) (interactiveZone.querySelector('[data-pool-idx]') || actionZone.querySelector('#btn-validate-order'))?.focus();
      });
    });
    interactiveZone.querySelectorAll('[data-slot]').forEach((slot) => {
      const pos = Number(slot.dataset.slot);
      slot.addEventListener('click', () => {
        if (isAnswered()) return;
        if (placed[pos] !== null) remove(pos);
        else {
          target = target === pos ? null : pos;
          renderOrder(`[data-slot="${pos}"]`);
        }
      });
      // Envoyé par le glisser-déposer (voir miniGames.js)
      slot.addEventListener('place', (e) => {
        const { poolIdx, placedPos } = e.detail;
        if (poolIdx !== undefined) placeFromPool(Number(poolIdx), pos);
        else if (placedPos !== undefined) swap(Number(placedPos), pos);
      });
    });
    interactiveZone.querySelector('.ordering-pool').addEventListener('place', (e) => {
      if (e.detail.placedPos !== undefined) remove(Number(e.detail.placedPos));
    });

    const complete = !placed.includes(null);
    const started = placed.some((v) => v !== null);
    actionZone.innerHTML = `
      <div class="exercise-actions">
        <button type="button" class="btn-secondary btn-sm" id="btn-reset-order" ${started ? '' : 'disabled'}>↺ Effacer</button>
        <button type="button" class="btn-primary" id="btn-validate-order" ${complete ? '' : 'disabled'}>
          Valider l’ordre
        </button>
      </div>
    `;
    actionZone.querySelector('#btn-reset-order').addEventListener('click', () => {
      if (isAnswered()) return;
      poolOrder = shuffleIndices(items.length);
      placed = items.map(() => null);
      target = null;
      renderOrder();
    });
    if (complete) {
      actionZone.querySelector('#btn-validate-order').addEventListener('click', () => {
        const ok = validateExerciseAnswer(exo, placed);
        lastResult = ok;
        showFeedback(ok);
        renderOrder();
      });
    }
    if (focusSelector) interactiveZone.querySelector(focusSelector)?.focus({ preventScroll: true });
  };

  renderOrder();
}

/* ------------------------------------------------------------------ *
 * Trier / classer dans des catégories
 * ------------------------------------------------------------------ */
export function renderSortingExercise({ exo, interactiveZone, actionZone, showFeedback, isAnswered }) {
  const categories = exo.categories || [];
  const items = exo.items || [];
  const assignments = {}; // itemId -> categoryId
  let selectedItemId = null;
  let lastResult = null;

  const renderSort = () => {
    const answered = isAnswered();
    const remaining = items.filter((item) => !assignments[item.id]);

    interactiveZone.innerHTML = `
      <p class="exercise-instructions">
        ${escapeHtml(exo.instructions || 'Touche une étiquette, puis la catégorie où elle va.')}
      </p>
      <div class="sorting-pool" aria-label="Étiquettes à classer">
        ${
          remaining.length
            ? remaining
                .map(
                  (item) => `
                    <button type="button" class="sorting-chip ${selectedItemId === item.id ? 'is-selected' : ''}" data-sort-item="${item.id}" ${answered ? 'disabled' : ''}>
                      ${escapeHtml(item.label || item.text)}
                    </button>
                  `
                )
                .join('')
            : '<span class="sorting-pool-empty">Toutes les étiquettes sont classées !</span>'
        }
      </div>
      <div class="sorting-grid" style="grid-template-columns: repeat(${Math.min(categories.length, 3)}, minmax(0, 1fr));">
        ${categories
          .map((cat) => {
            const assigned = items.filter((item) => assignments[item.id] === cat.id);
            return `
              <div class="sorting-category ${selectedItemId ? 'is-ready' : ''}" data-drop-category="${cat.id}" role="button" tabindex="0" aria-label="Classer dans ${escapeHtml(cat.label)}">
                <div class="sorting-category-head">
                  <span class="sorting-category-icon">${escapeHtml(cat.icon || '📦')}</span>
                  <strong>${escapeHtml(cat.label)}</strong>
                </div>
                <div class="sorting-bucket">
                  ${
                    assigned.length
                      ? assigned
                          .map((item) => {
                            const cls =
                              lastResult === null
                                ? ''
                                : item.category === cat.id && lastResult
                                  ? 'is-correct'
                                  : item.category === cat.id
                                    ? 'is-correct'
                                    : 'is-wrong';
                            return `
                              <button type="button" class="sorting-chip placed ${cls}" data-unassign="${item.id}" ${answered ? 'disabled' : ''}>
                                ${escapeHtml(item.label || item.text)}
                              </button>
                            `;
                          })
                          .join('')
                      : '<span class="sorting-bucket-empty">Dépose ici</span>'
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    if (!answered) {
      interactiveZone.querySelectorAll('[data-sort-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (isAnswered()) return;
          const id = btn.dataset.sortItem;
          selectedItemId = selectedItemId === id ? null : id;
          renderSort();
        });
      });

      interactiveZone.querySelectorAll('[data-unassign]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (isAnswered()) return;
          delete assignments[btn.dataset.unassign];
          renderSort();
        });
      });

      interactiveZone.querySelectorAll('[data-drop-category]').forEach((zone) => {
        const assign = () => {
          if (isAnswered() || !selectedItemId) return;
          assignments[selectedItemId] = zone.dataset.dropCategory;
          selectedItemId = null;
          renderSort();
        };
        zone.addEventListener('click', (e) => {
          if (e.target.closest('[data-unassign]')) return;
          assign();
        });
        zone.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            assign();
          }
        });
      });
    }

    if (!answered) {
      const complete = Object.keys(assignments).length === items.length;
      actionZone.innerHTML = `
        <div class="exercise-actions">
          <button type="button" class="btn-secondary btn-sm" id="btn-reset-sort" ${Object.keys(assignments).length ? '' : 'disabled'}>↺ Effacer</button>
          <button type="button" class="btn-primary" id="btn-validate-sort" ${complete ? '' : 'disabled'}>
            Valider le classement
          </button>
        </div>
      `;
      actionZone.querySelector('#btn-reset-sort').addEventListener('click', () => {
        if (isAnswered()) return;
        for (const key of Object.keys(assignments)) delete assignments[key];
        selectedItemId = null;
        renderSort();
      });
      if (complete) {
        actionZone.querySelector('#btn-validate-sort').addEventListener('click', () => {
          const ok = validateExerciseAnswer(exo, assignments);
          lastResult = ok;
          showFeedback(ok);
          renderSort();
        });
      }
    }
  };

  renderSort();
}
