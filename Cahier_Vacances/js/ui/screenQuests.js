import { loadSave } from '../storage/saveManager.js';
import { getLevelInfo } from '../engine/levelEngine.js';
import { evaluateRewards } from '../engine/rewardsEngine.js';
import {
  getDailyQuests,
  getTodayKey,
  claimDailyQuestReward
} from '../engine/questEngine.js';
import {
  SHOP_CATEGORIES,
  SHOP_ITEMS,
  getSpendablePoints,
  isShopItemOwned,
  purchaseShopItem
} from '../engine/shopEngine.js';
import {
  renderMascotSvg,
  getMascotForGrade,
  getMascotInfo
} from './mascotRenderer.js';
import { escapeHtml } from './notebookDecor.js';
import { playCorrectSound } from './soundManager.js';

function notify(message) {
  window.dispatchEvent(new CustomEvent('app-toast', { detail: message }));
}

export function renderQuestsScreen(container, params = {}, navigate, refreshHeader) {
  const state0 = loadSave();
  const grade = params.grade || state0.activeGrade || 'cm2';

  const render = () => {
    const state = loadSave();
    const quests = getDailyQuests(state);
    const balance = getSpendablePoints(state);
    const spent = Math.max(0, Number(state.spentPoints) || 0);
    const levelInfo = getLevelInfo(state.points || 0);
    const species = getMascotForGrade(state, grade);
    const mascotInfo = getMascotInfo(species);
    const completedCount = quests.filter((q) => q.completed).length;
    const claimableCount = quests.filter((q) => q.claimable).length;
    const dateLabel = new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(new Date());

    const mascotPreview = (item) =>
      renderMascotSvg({ ...state.mascot.equipped, [item.slot]: item.id }, 84, species);

    container.innerHTML = `
      <div class="quests-page">
        <div class="quests-topbar">
          <button type="button" class="btn-ghost" id="btn-quests-back">
            ${
              params.from === 'home'
                ? '← Retour à l’accueil'
                : params.from === 'trophies'
                  ? '← Retour au vestiaire'
                  : `← Retour aux matières (${grade.toUpperCase()})`
            }
          </button>
          <div class="quests-topbar-actions">
            <button type="button" class="btn-secondary btn-sm" id="btn-open-trophies">🏆 Vestiaire</button>
          </div>
        </div>

        <section class="quests-hero">
          <div class="quests-hero-main">
            <span class="pill pill-gold">🗓 ${escapeHtml(dateLabel)}</span>
            <h1>🎯 Missions du jour & Boutique</h1>
            <p>
              Termine les missions du jour pour gagner des points, puis dépense ton solde
              dans la boutique contre des accessoires, des décors et des thèmes spéciaux !
            </p>
          </div>
          <div class="quests-balance-card">
            <div class="quests-balance-top">
              <span class="quests-balance-icon">🪙</span>
              <div>
                <small>Solde disponible</small>
                <strong id="quests-balance">${balance} points</strong>
              </div>
            </div>
            <div class="quests-balance-meta">
              <span>${levelInfo.icon} Niv. ${levelInfo.level} • ${escapeHtml(levelInfo.title)}</span>
              <span>Total gagné : ${state.points || 0}${spent ? ` • Dépensé : ${spent}` : ''}</span>
            </div>
          </div>
        </section>

        <section class="quests-section">
          <div class="section-heading">
            <div>
              <h2>📋 Mes missions du jour</h2>
              <p>
                ${completedCount}/${quests.length} mission${completedCount > 1 ? 's' : ''} terminée${completedCount > 1 ? 's' : ''}
                ${claimableCount ? ` • ${claimableCount} récompense${claimableCount > 1 ? 's' : ''} à récupérer !` : ''}
              </p>
            </div>
            <span class="pill pill-teal">Renouvelées chaque jour</span>
          </div>
          <div class="quests-grid">
            ${quests
              .map((quest) => {
                const statusClass = quest.claimed
                  ? 'is-claimed'
                  : quest.claimable
                    ? 'is-claimable'
                    : quest.completed
                      ? 'is-done'
                      : '';
                return `
                  <article class="quest-card ${statusClass}" data-quest="${quest.id}">
                    <div class="quest-card-head">
                      <span class="quest-icon">${quest.icon}</span>
                      <div class="quest-card-title">
                        <strong>${escapeHtml(quest.title)}</strong>
                        <small>${escapeHtml(quest.desc)}</small>
                      </div>
                      <span class="pill pill-gold quest-reward">+${quest.reward} 🪙</span>
                    </div>
                    <div class="quest-progress-row">
                      <div class="progress-track">
                        <div class="progress-fill" style="width:${quest.progressPct}%"></div>
                      </div>
                      <span class="quest-progress-label">${quest.current} / ${quest.target}</span>
                    </div>
                    <div class="quest-card-foot">
                      ${
                        quest.claimed
                          ? '<span class="quest-status is-claimed">✓ Récompense récupérée</span>'
                          : quest.claimable
                            ? `<button type="button" class="btn-primary btn-sm" data-claim="${quest.id}">Récupérer +${quest.reward} 🪙</button>`
                            : quest.completed
                              ? '<span class="quest-status">✅ Mission accomplie</span>'
                              : '<span class="quest-status">En cours…</span>'
                      }
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>

        <section class="quests-section">
          <div class="section-heading">
            <div>
              <h2>🛍 Boutique de ${escapeHtml(mascotInfo.name.split(' ')[0])}</h2>
              <p>
                Les points dépensés en boutique ne font pas baisser ton niveau :
                ton niveau dépend des points gagnés depuis le début.
              </p>
            </div>
            <span class="pill pill-points">🪙 ${balance} point${balance !== 1 ? 's' : ''} disponible${balance !== 1 ? 's' : ''}</span>
          </div>

          ${SHOP_CATEGORIES.map((category) => {
            const items = SHOP_ITEMS.filter((item) => item.category === category.id);
            return `
              <div class="shop-category">
                <h3 class="shop-category-title">${category.icon} ${escapeHtml(category.label)}</h3>
                <div class="shop-grid">
                  ${items
                    .map((item) => {
                      const owned = isShopItemOwned(state, item.id);
                      const canAfford = balance >= item.price;
                      const missing = Math.max(0, item.price - balance);
                      const preview =
                        item.category === 'theme'
                          ? `<div class="shop-theme-swatch" style="--swatch-bg:${item.bg}; --swatch-accent:${item.accent};"><span>${item.icon}</span></div>`
                          : `<div class="shop-mascot-preview">${mascotPreview(item)}</div>`;
                      return `
                        <article class="shop-item-card ${owned ? 'is-owned' : ''}" data-shop-item="${item.id}">
                          <div class="shop-item-preview">
                            ${preview}
                            <span class="shop-item-name-emoji" aria-hidden="true">${item.icon}</span>
                          </div>
                          <div class="shop-item-body">
                            <strong>${escapeHtml(item.name)}</strong>
                            <small>${escapeHtml(item.desc)}</small>
                          </div>
                          <div class="shop-item-foot">
                            ${
                              owned
                                ? `<button type="button" class="btn-secondary btn-sm shop-buy-btn" disabled>✓ Débloqué</button>
                                   <small class="shop-item-note">${
                                     item.category === 'theme'
                                       ? 'Choisis-le dans 🎨 Thème'
                                       : 'Équipe-le dans 🏆 Vestiaire'
                                   }</small>`
                                : `<button
                                     type="button"
                                     class="btn-primary btn-sm shop-buy-btn"
                                     data-buy="${item.id}"
                                     ${canAfford ? '' : 'disabled'}
                                   >
                                     ${canAfford ? `Acheter • ${item.price} 🪙` : `Il manque ${missing} 🪙`}
                                   </button>`
                            }
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          }).join('')}
        </section>

        <p class="quests-footnote">
          Astuce : les missions sont calculées pour l’élève actif <strong>${escapeHtml(state.playerName)}</strong>.
          Chaque élève garde ses missions, son solde et ses achats.
        </p>
      </div>
    `;

    container.querySelector('#btn-quests-back').addEventListener('click', () => {
      if (params.from === 'home') navigate('home');
      else if (params.from === 'trophies') navigate('trophies', { grade });
      else navigate('hub', { grade });
    });
    container.querySelector('#btn-open-trophies').addEventListener('click', () =>
      navigate('trophies', { grade })
    );

    container.querySelectorAll('[data-claim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const beforeLevel = getLevelInfo(loadSave().points || 0).level;
        const result = claimDailyQuestReward(btn.dataset.claim);
        if (!result.ok) {
          notify(result.error || 'Impossible de récupérer la récompense.');
          return;
        }
        evaluateRewards(loadSave(), null);
        playCorrectSound();
        const afterLevel = getLevelInfo(loadSave().points || 0).level;
        refreshHeader?.();
        let message = `🎉 Récompense récupérée : +${result.rewardPoints} points !`;
        if (afterLevel > beforeLevel) {
          message += ` Niveau ${afterLevel} atteint !`;
        }
        notify(message);
        render();
      });
    });

    container.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const result = purchaseShopItem(btn.dataset.buy);
        if (!result.ok) {
          notify(result.error || 'Achat impossible.');
          return;
        }
        evaluateRewards(loadSave(), null);
        playCorrectSound();
        refreshHeader?.();
        if (result.item.category === 'theme') {
          notify(`🎨 Thème « ${result.item.name} » débloqué ! Choisis-le dans 🎨 Thème.`);
        } else if (result.item.category === 'decor') {
          notify(`🌿 Décor « ${result.item.name} » débloqué ! Équipe-le dans le vestiaire.`);
        } else {
          notify(`🎁 « ${result.item.name} » débloqué ! Équipe-le dans le vestiaire.`);
        }
        render();
      });
    });
  };

  render();
}
