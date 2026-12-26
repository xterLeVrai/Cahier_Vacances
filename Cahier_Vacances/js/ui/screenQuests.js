import { loadSave, saveState } from '../storage/saveManager.js';
import { applyTheme } from './themeManager.js';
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

  let shelf = 'species';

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
      item.slot === 'species'
        ? renderMascotSvg(state.mascot.equipped, 84, item.itemId)
        : renderMascotSvg({ ...state.mascot.equipped, [item.slot]: item.itemId }, 84, species);
    const isWorn = (item) =>
      item.slot === 'species' ? species === item.itemId : state.mascot.equipped[item.slot] === item.itemId;
    const shelfItems = SHOP_ITEMS.filter((item) => item.category === shelf);

    const card = (item) => {
      const owned = isShopItemOwned(state, item.id);
      const missing = Math.max(0, item.price - balance);
      const preview = item.category === 'theme'
        ? `<div class="shop-theme-swatch" style="--swatch-bg:${item.bg}; --swatch-accent:${item.accent};"><span>${item.icon}</span></div>`
        : `<div class="shop-mascot-preview">${mascotPreview(item)}</div>`;
      let foot;
      if (!owned) {
        foot = `<button type="button" class="btn-primary btn-sm shop-buy-btn" data-buy="${item.id}" ${missing ? 'disabled' : ''}>${missing ? `${item.price} 🪙 • il manque ${missing}` : `Acheter • ${item.price} 🪙`}</button>`;
      } else if (item.category === 'theme') {
        foot = `<button type="button" class="btn-secondary btn-sm shop-buy-btn" data-wear-theme="${item.themeId}">Utiliser ce thème</button>`;
      } else {
        foot = `<button type="button" class="btn-secondary btn-sm shop-buy-btn" data-wear="${item.id}" ${isWorn(item) ? 'disabled' : ''}>${isWorn(item) ? '✓ Porté' : item.slot === 'species' ? 'Choisir' : 'Mettre'}</button>`;
      }
      return `
        <article class="shop-item-card ${owned ? 'is-owned' : ''}" data-shop-item="${item.id}">
          <div class="shop-item-preview">${preview}<span class="shop-item-name-emoji" aria-hidden="true">${item.icon}</span></div>
          <div class="shop-item-body"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.desc)}</small></div>
          <div class="shop-item-foot">${foot}</div>
        </article>`;
    };

    container.innerHTML = `
      <div class="quests-page">
        <div class="quests-topbar">
          <button type="button" class="btn-ghost" id="btn-quests-back">
            ${
              params.from === 'home'
                ? '← Retour à l’accueil'
                : params.from === 'trophies'
                  ? '← Retour au vestiaire'
                  : `← Retour aux matières (${grade.toUpperCase().replace('6E', '6e')})`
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

          <div class="shop-shelves">
            ${SHOP_CATEGORIES.map((category) => {
              const all = SHOP_ITEMS.filter((item) => item.category === category.id);
              const owned = all.filter((item) => isShopItemOwned(state, item.id)).length;
              return `<button type="button" class="shop-shelf ${category.id === shelf ? 'is-active' : ''}" data-shelf="${category.id}" aria-pressed="${category.id === shelf}">${category.icon} ${escapeHtml(category.label)} <small>${owned}/${all.length}</small></button>`;
            }).join('')}
          </div>
          <div class="shop-grid">${shelfItems.map(card).join('')}</div>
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

    const keepScroll = () => {
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
    };
    container.querySelectorAll('[data-shelf]').forEach((btn) => btn.addEventListener('click', () => {
      shelf = btn.dataset.shelf;
      keepScroll();
    }));
    container.querySelectorAll('[data-wear]').forEach((btn) => btn.addEventListener('click', () => {
      const item = SHOP_ITEMS.find((i) => i.id === btn.dataset.wear);
      const current = loadSave();
      if (item.slot === 'species') current.mascot.byGrade = { ...current.mascot.byGrade, [grade]: item.itemId };
      else current.mascot.equipped[item.slot] = item.itemId;
      saveState(current);
      refreshHeader?.();
      notify(`${item.icon} ${item.name} : c’est fait.`);
      keepScroll();
    }));
    container.querySelectorAll('[data-wear-theme]').forEach((btn) => btn.addEventListener('click', () => {
      notify(`🎨 Thème « ${applyTheme(btn.dataset.wearTheme).name} » appliqué.`);
    }));

    container.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        // Deux clics pour acheter : évite de dépenser par erreur
        if (!btn.classList.contains('is-confirm')) {
          btn.classList.add('is-confirm');
          btn.textContent = 'Clique encore pour confirmer';
          setTimeout(() => {
            if (!btn.isConnected) return;
            btn.classList.remove('is-confirm');
            btn.textContent = `Acheter • ${SHOP_ITEMS.find((i) => i.id === btn.dataset.buy).price} 🪙`;
          }, 4000);
          return;
        }
        const result = purchaseShopItem(btn.dataset.buy);
        if (!result.ok) {
          notify(result.error || 'Achat impossible.');
          return;
        }
        evaluateRewards(loadSave(), null);
        playCorrectSound();
        refreshHeader?.();
        const where = result.item.category === 'theme' ? 'Clique sur « Utiliser ce thème ».' : 'Tu peux le mettre tout de suite.';
        notify(`🎁 « ${result.item.name} » est à toi. ${where}`);
        keepScroll();
      });
    });
  };

  render();
}
