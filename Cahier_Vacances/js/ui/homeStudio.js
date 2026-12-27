import { loadSave } from '../storage/saveManager.js';
import { THEMES, applyTheme, getThemeId, isThemeUnlocked } from './themeManager.js';

/**
 * Panneau « ambiance et réglages » de l’accueil, placé à côté de la dernière carte de classe.
 * Les interrupteurs pilotent les boutons du pied de page : une seule logique pour les deux.
 */

const TOGGLES = ['btn-sound', 'btn-music', 'btn-calm', 'btn-dys'];

function themeChip(theme, activeId, state) {
  const unlocked = isThemeUnlocked(theme.id, state);
  const active = theme.id === activeId;
  return `
    <button type="button" class="studio-theme${active ? ' is-active' : ''}${unlocked ? '' : ' is-locked'}"
      data-studio-theme="${theme.id}" aria-pressed="${active}"
      title="${unlocked ? theme.desc : 'À débloquer dans la boutique'}"
      style="--swatch-bg:${theme.bg}; --swatch-accent:${theme.accent};">
      <span class="studio-swatch" aria-hidden="true">${unlocked ? theme.icon || '' : '🔒'}</span>
      <span>${theme.name}</span>
    </button>`;
}

export function renderHomeStudio() {
  const state = loadSave();
  const activeId = getThemeId();
  return `
    <div class="card home-studio">
      <h3>🎨 Ton ambiance</h3>
      <p>Choisis le décor de ton cahier. Les thèmes avec un cadenas se débloquent dans la boutique.</p>
      <div class="studio-themes">${THEMES.map((t) => themeChip(t, activeId, state)).join('')}</div>
      <h3>⚙️ Tes réglages</h3>
      <div class="studio-toggles">
        ${TOGGLES.map((id) => `<button type="button" class="btn-ghost btn-sm" data-studio-toggle="${id}"></button>`).join('')}
      </div>
    </div>`;
}

export function bindHomeStudio(container) {
  const toggles = [...container.querySelectorAll('[data-studio-toggle]')];
  const sync = () => toggles.forEach((btn) => {
    const source = document.getElementById(btn.dataset.studioToggle);
    if (!source) return;
    btn.textContent = source.textContent.trim();
    btn.title = source.title;
    btn.setAttribute('aria-pressed', source.getAttribute('aria-pressed') || 'false');
  });
  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.studioToggle)?.click();
      sync();
      setTimeout(sync, 150);
    });
  });
  // Les libellés du pied de page sont posés au démarrage, parfois après l'accueil.
  sync();
  setTimeout(sync, 0);

  container.querySelectorAll('[data-studio-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.studioTheme;
      const toast = (detail) => window.dispatchEvent(new CustomEvent('app-toast', { detail }));
      if (!isThemeUnlocked(id)) {
        toast('Ce thème se débloque dans la boutique 🛍');
        return;
      }
      const theme = applyTheme(id);
      container.querySelectorAll('[data-studio-theme]').forEach((other) => {
        const active = other.dataset.studioTheme === theme.id;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      toast(`Thème « ${theme.name} » appliqué !`);
    });
  });
}
