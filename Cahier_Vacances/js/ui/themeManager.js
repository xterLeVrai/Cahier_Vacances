import { PAID_THEMES } from '../engine/catalog.js';
import { loadSave } from '../storage/saveManager.js';
import { setWorld } from './worlds.js';
import { initSeason } from './season.js';

/**
 * Ambiances gratuites et thèmes spéciaux à débloquer dans la boutique.
 * Le choix est enregistré sur l'appareil (localStorage) et s'applique à tout le cahier.
 */

const STORAGE_KEY = 'cap_rentree_theme';

export const THEMES = [
  { id: 'miel', name: 'Miel', desc: 'La douceur du cahier', bg: '#fff8ee', accent: '#ff8a3d' },
  { id: 'noel', name: 'Noël', desc: 'Sapins, neige et guirlandes', bg: '#e3f6ed', accent: '#b52639', icon: '🎄' },
  { id: 'nouvelan', name: 'Nouvel An', desc: 'Minuit et feux d’artifice', bg: '#272353', accent: '#ffd477', icon: '🎆' },
  { id: 'galette', name: 'Galette des rois', desc: 'Couronnes et fève cachée', bg: '#fff4d6', accent: '#b8740f', icon: '👑' },
  { id: 'corail', name: 'Corail', desc: 'Chaleureux et joyeux', bg: '#fff0eb', accent: '#ff6b6b' },
  { id: 'soleil', name: 'Soleil', desc: 'Éclatant comme l’été', bg: '#fffae0', accent: '#f5b700' },
  { id: 'menthe', name: 'Menthe', desc: 'Frais et reposant', bg: '#ecfaf1', accent: '#22a06b' },
  { id: 'ocean', name: 'Océan', desc: 'Brise marine', bg: '#e6f8f8', accent: '#06b6d4' },
  { id: 'ciel', name: 'Ciel', desc: 'Lumineux et léger', bg: '#edf5ff', accent: '#3b82f6' },
  { id: 'lavande', name: 'Lavande', desc: 'Doux rêve violet', bg: '#f4f0ff', accent: '#8b5cf6' },
  { id: 'rose', name: 'Rose', desc: 'Tendre et gourmand', bg: '#fff0f6', accent: '#ec4899' },
  { id: 'espace', name: 'Espace', desc: 'Planètes et fusées', bg: '#1b1f45', accent: '#7c6cff', icon: '🚀' },
  { id: 'jungle', name: 'Jungle', desc: 'Lianes et perroquets', bg: '#e8f8e4', accent: '#2f9e44', icon: '🦜' },
  { id: 'banquise', name: 'Banquise', desc: 'Pingouins et flocons', bg: '#eaf7ff', accent: '#0ea5e9', icon: '🐧' },
  { id: 'dinos', name: 'Dinosaures', desc: 'Volcans et fougères', bg: '#fdf1dc', accent: '#d9730d', icon: '🦕' },
  ...PAID_THEMES.map((t) => ({ ...t, special: true }))
];

// Thème de départ, pour ceux qui n'en ont pas choisi : Nouvel An jusqu'au 31 janvier 2027, puis Miel
const defaultTheme = () => (new Date() < new Date(2027, 1, 1) ? 'nouvelan' : 'miel');

export function isThemeUnlocked(themeId, state = loadSave()) {
  const theme = THEMES.find((t) => t.id === themeId);
  if (!theme) return false;
  if (!theme.special || state?.parentUnlockedAll) return true;
  return Boolean(state?.purchases?.includes(`theme_${theme.id}`));
}

export function getThemeId() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && THEMES.some((t) => t.id === stored)) return stored;
  } catch {
    // localStorage indisponible : on garde le thème par défaut
  }
  return defaultTheme();
}

export function getThemeInfo(id = getThemeId()) {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}

export function applyTheme(id, { persist = true } = {}) {
  const theme = THEMES.find((t) => t.id === id) || THEMES[0];
  document.documentElement.dataset.theme = theme.id;
  setWorld(theme.id);
  initSeason(theme.id);
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme.id);
    } catch {
      // Stockage indisponible : le thème reste actif pour la session
    }
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme.accent);
  return theme;
}

export function initTheme() {
  return applyTheme(getThemeId(), { persist: false });
}

function closeModal(modalRoot, onKeyDown) {
  modalRoot.classList.add('hidden');
  modalRoot.innerHTML = '';
  modalRoot.removeEventListener('keydown', onKeyDown);
}

export function openThemeModal(showToast) {
  const modalRoot = document.getElementById('modal-root');

  const onKeyDown = (e) => {
    if (e.key === 'Escape') closeModal(modalRoot, onKeyDown);
  };

  const render = () => {
    const activeId = getThemeId();
    const state = loadSave();
    modalRoot.innerHTML = `
      <div class="modal-card theme-modal" role="document">
        <div class="student-modal-head">
          <div>
            <small>Ambiance du cahier</small>
            <h3>🎨 Choisis ton fond</h3>
          </div>
          <button type="button" class="btn-ghost btn-sm" id="theme-close" aria-label="Fermer">✕</button>
        </div>
        <div class="theme-grid" role="radiogroup" aria-label="Couleurs de fond">
          ${THEMES.map((t) => {
            const unlocked = isThemeUnlocked(t.id, state);
            return `
              <button
                type="button"
                class="theme-option${t.id === activeId ? ' is-active' : ''}${unlocked ? '' : ' is-locked'}${t.special ? ' is-special' : ''}"
                data-theme-id="${t.id}"
                role="radio"
                aria-checked="${t.id === activeId}"
                aria-disabled="${unlocked ? 'false' : 'true'}"
                style="--swatch-bg:${t.bg}; --swatch-accent:${t.accent};"
              >
                <span class="theme-swatch" aria-hidden="true"></span>
                <span class="theme-name">${unlocked ? '' : '🔒 '}${t.icon ? `${t.icon} ` : ''}${t.name}</span>
                <span class="theme-desc">${t.desc}</span>
                ${t.special ? `<span class="theme-price">${unlocked ? '✨ Débloqué' : `🛍 ${t.price} 🪙`}</span>` : ''}
                <span class="theme-check" aria-hidden="true">✓</span>
              </button>`;
          }).join('')}
        </div>
        <p class="theme-hint">
          Le thème s’applique à tout le cahier et reste enregistré sur cet appareil.
          Les thèmes spéciaux se débloquent dans 🎯 Quêtes & Boutique.
        </p>
        <div class="student-modal-foot">
          <span class="theme-current">Thème actuel : <strong id="theme-current-name">${getThemeInfo(activeId).name}</strong></span>
          <div class="student-modal-actions">
            <button type="button" class="btn-primary btn-sm" id="theme-done">C’est parti !</button>
          </div>
        </div>
      </div>
    `;

    modalRoot.querySelector('#theme-close').addEventListener('click', () =>
      closeModal(modalRoot, onKeyDown)
    );
    modalRoot.querySelector('#theme-done').addEventListener('click', () =>
      closeModal(modalRoot, onKeyDown)
    );

    modalRoot.querySelectorAll('[data-theme-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const themeId = btn.dataset.themeId;
        if (!isThemeUnlocked(themeId, loadSave())) {
          const theme = THEMES.find((t) => t.id === themeId);
          if (showToast) {
            showToast(`Le thème « ${theme?.name || ''} » se débloque dans la boutique 🛍`);
          }
          return;
        }
        const theme = applyTheme(themeId);
        modalRoot.querySelectorAll('[data-theme-id]').forEach((other) => {
          const isActive = other.dataset.themeId === theme.id;
          other.classList.toggle('is-active', isActive);
          other.setAttribute('aria-checked', String(isActive));
        });
        modalRoot.querySelector('#theme-current-name').textContent = theme.name;
        if (showToast) showToast(`Thème « ${theme.name} » appliqué !`);
      });
    });
  };

  modalRoot.classList.remove('hidden');
  modalRoot.addEventListener('keydown', onKeyDown);
  render();
}
