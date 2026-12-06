import { loadSave, saveState } from '../storage/saveManager.js';
import {
  renderMascotSvg,
  MASCOT_SPECIES,
  getMascotForGrade,
  getMascotInfo
} from './mascotRenderer.js';

const GRADE_CARDS = [
  { id: 'ce2', label: 'CE2', age: '8-9 ans', desc: 'Les bases du cycle 2 : lecture, calcul et découverte.', ready: true },
  { id: 'cm1', label: 'CM1', age: '9-10 ans', desc: 'Cap sur les fractions, la conjugaison et l’histoire.', ready: false },
  { id: 'cm2', label: 'CM2', age: '10-11 ans', desc: 'Prépare l’entrée au collège en t’amusant !', ready: true }
];

function countGradeStars(state, gradeId) {
  const subjects = state.progress?.[gradeId] || {};
  let total = 0;
  for (const subj of Object.values(subjects)) {
    for (const lvl of Object.values(subj)) {
      total += lvl.bestStars || 0;
    }
  }
  return total;
}

export function renderHomeScreen(container, navigate) {
  const render = () => {
    const state = loadSave();
    const previewGrade = state.activeGrade || 'cm2';
    const previewSpecies = getMascotForGrade(state, previewGrade);
    const previewInfo = getMascotInfo(previewSpecies);

    container.innerHTML = `
      <section class="home-hero">
        <div>${renderMascotSvg(state.mascot.equipped, 130, previewSpecies)}</div>
        <div class="home-hero-text">
          <span class="pill pill-gold">✨ Cahier de vacances interactif</span>
          <h1 class="home-title">Cap sur la Rentrée !</h1>
          <p>
            Salut ! Moi c’est <strong>${previewInfo.name}</strong>. Choisis ta classe et ta mascotte
            pour relever des défis, gagner des étoiles et débloquer des accessoires !
          </p>
          <div class="name-input-row">
            <label for="player-name-input"><strong>Ton prénom :</strong></label>
            <input
              id="player-name-input"
              class="input-field"
              type="text"
              maxlength="24"
              value="${state.playerName || 'Juliette'}"
              placeholder="Ton prénom..."
            />
          </div>
        </div>
      </section>

      <section>
        <h2 style="margin-bottom: 12px;">Choisis ta classe et ta mascotte</h2>
        <div class="grid-cards">
          ${GRADE_CARDS.map((g) => {
            const stars = countGradeStars(state, g.id);
            const species = getMascotForGrade(state, g.id);
            const info = getMascotInfo(species);
            return `
              <div class="card card-interactive grade-card" role="button" tabindex="0" data-grade="${g.id}">
                <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
                  <span class="grade-badge">${g.label}</span>
                  <span class="pill">${g.age}</span>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.95rem;">${g.desc}</p>

                <div style="width:100%; padding-top:6px; border-top:1px dashed var(--border-subtle);" data-mascot-picker>
                  <small style="color:var(--text-secondary); display:block; margin-bottom:6px;">
                    Mascotte : <strong>${info.icon} ${info.name}</strong>
                  </small>
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    ${MASCOT_SPECIES.map((m) => `
                      <button
                        type="button"
                        class="accessory-btn btn-sm ${species === m.id ? 'active' : ''}"
                        data-pick-grade="${g.id}"
                        data-pick-species="${m.id}"
                        title="Choisir ${m.name} pour le ${g.label}"
                        style="min-height:34px; padding:4px 10px; font-size:0.85rem;"
                      >
                        ${m.icon} ${m.name.split(' ')[0]}
                      </button>
                    `).join('')}
                  </div>
                </div>

                <div style="display:flex; gap:8px; align-items:center; margin-top:auto; padding-top:4px;">
                  <span class="pill pill-gold">⭐ ${stars} étoiles</span>
                  ${g.ready ? '<span class="pill pill-teal">Complet • 4 matières</span>' : '<span class="pill">Bientôt</span>'}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;

    const nameInput = container.querySelector('#player-name-input');
    nameInput.addEventListener('input', (e) => {
      const current = loadSave();
      current.playerName = e.target.value.trim() || 'Explorateur';
      saveState(current);
    });

    container.querySelectorAll('[data-pick-species]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const current = loadSave();
        if (!current.mascot.byGrade) current.mascot.byGrade = {};
        current.mascot.byGrade[btn.dataset.pickGrade] = btn.dataset.pickSpecies;
        current.activeGrade = btn.dataset.pickGrade;
        saveState(current);
        render();
      });
    });

    container.querySelectorAll('[data-grade]').forEach((card) => {
      const openGrade = () => {
        const grade = card.dataset.grade;
        const current = loadSave();
        current.activeGrade = grade;
        saveState(current);
        navigate('hub', { grade });
      };
      card.addEventListener('click', openGrade);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGrade();
        }
      });
    });
  };

  render();
}
