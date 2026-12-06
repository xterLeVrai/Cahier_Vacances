import { loadSave, saveState } from '../storage/saveManager.js';
import { BADGES, MASCOT_ITEMS, isItemUnlocked } from '../engine/rewardsEngine.js';
import {
  renderMascotSvg,
  MASCOT_SPECIES,
  getMascotForGrade,
  getMascotInfo
} from './mascotRenderer.js';

const SLOTS = [
  { id: 'hat', label: 'Chapeaux' },
  { id: 'glasses', label: 'Lunettes' },
  { id: 'neck', label: 'Accessoires' },
  { id: 'bg', label: 'Décors' }
];

export function renderTrophiesScreen(container, params, navigate, refreshHeader) {
  const grade = params.grade || loadSave().activeGrade || 'cm2';

  const render = () => {
    const state = loadSave();
    const species = getMascotForGrade(state, grade);
    const info = getMascotInfo(species);

    container.innerHTML = `
      <div>
        <button type="button" class="btn-ghost" id="btn-back-hub">← Retour aux matières</button>
        <h1>🏆 Mes trophées & Vestiaire (${grade.toUpperCase()})</h1>
      </div>

      <div class="trophies-layout">
        <section class="card mascot-stage">
          ${renderMascotSvg(state.mascot.equipped, 180, species)}
          <h3>${info.name}</h3>
          <span class="pill pill-gold">⭐ ${state.stars} étoiles cumulées</span>
          <p style="font-size:0.9rem; color:var(--text-secondary);">
            Gagne des étoiles dans les matières pour débloquer de nouveaux styles !
          </p>
        </section>

        <div style="display:flex; flex-direction:column; gap:18px;">
          <section class="card">
            <h2 style="margin-bottom:10px;">Mascotte pour le ${grade.toUpperCase()}</h2>
            <div class="accessory-grid">
              ${MASCOT_SPECIES.map((m) => `
                <button
                  type="button"
                  class="accessory-btn ${species === m.id ? 'active' : ''}"
                  data-species="${m.id}"
                >
                  ${m.icon} ${m.name}
                </button>
              `).join('')}
            </div>
          </section>

          <section class="card">
            <h2 style="margin-bottom:12px;">Personnaliser ${info.name.split(' ')[0]}</h2>
            <div style="display:flex; flex-direction:column; gap:14px;">
              ${SLOTS.map((slot) => {
                const items = MASCOT_ITEMS.filter((i) => i.slot === slot.id);
                return `
                  <div>
                    <strong style="display:block; margin-bottom:6px;">${slot.label}</strong>
                    <div class="accessory-grid">
                      ${
                        slot.id !== 'hat' && slot.id !== 'bg'
                          ? `<button type="button" class="accessory-btn ${state.mascot.equipped[slot.id] === 'none' ? 'active' : ''}" data-slot="${slot.id}" data-item="none">Aucun</button>`
                          : ''
                      }
                      ${items
                        .map((item) => {
                          const unlocked = isItemUnlocked(state, item);
                          const active = state.mascot.equipped[slot.id] === item.id;
                          return `
                            <button
                              type="button"
                              class="accessory-btn ${active ? 'active' : ''}"
                              data-slot="${slot.id}"
                              data-item="${item.id}"
                              ${unlocked ? '' : 'disabled'}
                              title="${unlocked ? item.name : `Débloqué à ${item.reqStars} étoiles`}"
                            >
                              ${item.icon} ${item.name} ${unlocked ? '' : `(🔒 ${item.reqStars}⭐)`}
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>

          <section class="card">
            <h2 style="margin-bottom:12px;">Mes badges (${state.badges.length} / ${BADGES.length})</h2>
            <div class="badges-grid">
              ${BADGES.map((badge) => {
                const owned = state.badges.includes(badge.id);
                return `
                  <div class="badge-card ${owned ? '' : 'locked'}">
                    <span style="font-size:2rem;">${badge.icon}</span>
                    <strong>${badge.name}</strong>
                    <small style="color:var(--text-secondary);">${badge.desc}</small>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        </div>
      </div>
    `;

    container.querySelector('#btn-back-hub').addEventListener('click', () =>
      navigate('hub', { grade })
    );

    container.querySelectorAll('[data-species]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = loadSave();
        if (!current.mascot.byGrade) current.mascot.byGrade = {};
        current.mascot.byGrade[grade] = btn.dataset.species;
        saveState(current);
        refreshHeader();
        render();
      });
    });

    container.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = loadSave();
        current.mascot.equipped[btn.dataset.slot] = btn.dataset.item;
        saveState(current);
        refreshHeader();
        render();
      });
    });
  };

  render();
}
