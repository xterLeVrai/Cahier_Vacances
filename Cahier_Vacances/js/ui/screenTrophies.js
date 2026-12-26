import { loadSave, saveState } from '../storage/saveManager.js';
import { BADGES, MASCOT_ITEMS, isItemUnlocked, getUnlockLabel } from '../engine/rewardsEngine.js';
import { getLevelInfo } from '../engine/levelEngine.js';
import { getSpendablePoints } from '../engine/shopEngine.js';
import {
  renderMascotSvg,
  MASCOT_SPECIES,
  getMascotForGrade,
  getMascotInfo
} from './mascotRenderer.js';
import { escapeHtml } from './notebookDecor.js';

const SLOTS = [
  { id: 'hat', label: 'Chapeaux', icon: '🎩' },
  { id: 'glasses', label: 'Lunettes', icon: '👓' },
  { id: 'neck', label: 'Au cou et au dos', icon: '🧣' },
  { id: 'bg', label: 'Décors', icon: '🌿' }
];

export function renderTrophiesScreen(container, params, navigate, refreshHeader) {
  const grade = params.grade || loadSave().activeGrade || 'cm2';

  const render = () => {
    const state = loadSave();
    const species = getMascotForGrade(state, grade);
    const info = getMascotInfo(species);
    const levelInfo = getLevelInfo(state.points || 0);
    const stats = state.stats || {};
    const unlockedItemsCount = MASCOT_ITEMS.filter((item) => item.slot !== 'species' && isItemUnlocked(state, item)).length;

    container.innerHTML = `
      <div class="trophies-page">
        <div class="trophies-topbar">
          <button type="button" class="btn-ghost" id="btn-back-hub">← Retour aux matières</button>
          <div class="trophies-title">
            <span class="pill pill-gold">🏆 ${escapeHtml(state.playerName)} • ${grade.toUpperCase().replace('6E', '6e')}</span>
            <h1>Mes trophées & Vestiaire</h1>
            <button type="button" class="btn-teal btn-sm" id="btn-open-shop">🛍 Boutique</button>
          </div>
        </div>

        <div class="trophies-layout">
          <section class="card mascot-stage trophies-stage">
            <div class="trophies-stage-glow" aria-hidden="true"></div>
            <div class="trophies-mascot-wrap">
              ${renderMascotSvg(state.mascot.equipped, 190, species)}
            </div>
            <h3>${escapeHtml(info.name)}</h3>
            <div class="trophies-level-badge" style="--level-color:${levelInfo.color}">
              <span>${levelInfo.icon}</span>
              <div>
                <small>Niveau ${levelInfo.level}</small>
                <strong>${escapeHtml(levelInfo.title)}</strong>
              </div>
            </div>
            <div class="trophies-progress">
              <div class="progress-track">
                <div class="progress-fill" style="width:${levelInfo.progressPct}%; background:linear-gradient(90deg, ${levelInfo.color}, #ff8a3d)"></div>
              </div>
              <small>
                ${
                  levelInfo.nextLevel
                    ? `${levelInfo.pointsToNext} pts pour le niveau ${levelInfo.nextLevel}`
                    : 'Niveau maximum atteint !'
                }
              </small>
            </div>
            <div class="trophies-pills">
              <span class="pill pill-points">🪙 ${getSpendablePoints(state)} points disponibles</span>
              <span class="pill pill-gold">⭐ ${state.stars || 0} étoile${(state.stars || 0) !== 1 ? 's' : ''}</span>
            </div>
            <div class="trophies-stats">
              <div><strong>${stats.seriesCompleted || 0}</strong><small>séries terminées</small></div>
              <div><strong>${stats.perfectRuns || 0}</strong><small>sans faute</small></div>
              <div><strong>${stats.correctAnswers || 0}</strong><small>bonnes réponses</small></div>
            </div>
            <p class="trophies-stage-note">
              Termine des séries pour gagner des points, monter de niveau et débloquer des accessoires !
            </p>
          </section>

          <div class="trophies-column">
            <section class="card trophies-card">
              <div class="trophies-card-head">
                <h2>🐾 Mascotte du ${grade.toUpperCase().replace('6E', '6e')}</h2>
                <span class="pill">${MASCOT_SPECIES.length} compagnons</span>
              </div>
              <div class="accessory-grid">
                ${MASCOT_SPECIES.map((m) => {
                  const unlocked = isItemUnlocked(state, m);
                  return `
                    <button
                      type="button"
                      class="accessory-btn species-btn ${species === m.id ? 'active' : ''} ${unlocked ? '' : 'is-locked'}"
                      data-species="${m.id}"
                      ${unlocked ? '' : 'disabled'}
                    >
                      <span class="species-btn-icon">${m.icon}</span>
                      <span>${escapeHtml(m.name)}</span>
                      ${unlocked ? '' : `<small>🔒 ${escapeHtml(getUnlockLabel(m))}</small>`}
                    </button>
                  `;
                }).join('')}
              </div>
            </section>

            <section class="card trophies-card">
              <div class="trophies-card-head">
                <h2>✨ Personnaliser ${escapeHtml(info.name.split(' ')[0])}</h2>
                <span class="pill pill-teal">${unlockedItemsCount} / ${MASCOT_ITEMS.filter((item) => item.slot !== 'species').length} débloqués</span>
              </div>
              <div class="customization-list">
                ${SLOTS.map((slot) => {
                  const items = MASCOT_ITEMS.filter((i) => i.slot === slot.id);
                  return `
                    <div class="customization-row">
                      <strong class="customization-label">${slot.icon} ${slot.label}</strong>
                      <div class="accessory-grid">
                        ${
                          slot.id === 'glasses' || slot.id === 'neck'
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
                                class="accessory-btn item-btn ${active ? 'active' : ''} ${unlocked ? '' : 'is-locked'}"
                                data-slot="${slot.id}"
                                data-item="${item.id}"
                                ${unlocked ? '' : 'disabled'}
                                title="${unlocked ? escapeHtml(item.name) : `Débloqué : ${escapeHtml(getUnlockLabel(item))}`}"
                              >
                                <span>${item.icon}</span>
                                <span>${escapeHtml(item.name)}</span>
                                ${unlocked ? '' : `<small>🔒 ${escapeHtml(getUnlockLabel(item))}</small>`}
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

            <section class="card trophies-card">
              <div class="trophies-card-head">
                <h2>🎖 Mes badges</h2>
                <span class="pill pill-gold">${state.badges.length} / ${BADGES.length}</span>
              </div>
              <div class="badges-grid">
                ${BADGES.map((badge) => {
                  const owned = state.badges.includes(badge.id);
                  return `
                    <div class="badge-card ${owned ? 'is-owned' : 'locked'}">
                      <span class="badge-icon">${badge.icon}</span>
                      <strong>${escapeHtml(badge.name)}</strong>
                      <small>${escapeHtml(badge.desc)}</small>
                      ${owned ? '<span class="badge-owned-tag">✓ Obtenu</span>' : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#btn-back-hub').addEventListener('click', () =>
      navigate('hub', { grade })
    );
    container.querySelector('#btn-open-shop').addEventListener('click', () =>
      navigate('quests', { grade, from: 'trophies' })
    );

    container.querySelectorAll('[data-species]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = loadSave();
        if (!current.mascot.byGrade) current.mascot.byGrade = {};
        current.mascot.byGrade[grade] = btn.dataset.species;
        saveState(current);
        refreshHeader?.();
        render();
      });
    });

    container.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = loadSave();
        current.mascot.equipped[btn.dataset.slot] = btn.dataset.item;
        saveState(current);
        refreshHeader?.();
        render();
      });
    });
  };

  render();
}
