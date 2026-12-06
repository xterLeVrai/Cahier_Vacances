import { loadSave, exportSaveAsJson, importSaveFromFile } from './storage/saveManager.js';
import { renderMascotSvg, getMascotForGrade } from './ui/mascotRenderer.js';
import { renderHomeScreen } from './ui/screenHome.js';
import { renderHubScreen } from './ui/screenHub.js';
import { renderLevelsScreen } from './ui/screenLevels.js';
import { renderGameScreen } from './ui/screenGame.js';
import { renderSummaryScreen } from './ui/screenSummary.js';
import { renderTrophiesScreen } from './ui/screenTrophies.js';
import { openParentModal } from './ui/modalParent.js';

const headerEl = document.getElementById('app-header');
const mainEl = document.getElementById('main-content');
const toastRoot = document.getElementById('toast-root');

let currentRoute = { screen: 'home', params: {} };

export function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastRoot.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function renderHeader() {
  if (currentRoute.screen === 'home') {
    headerEl.classList.add('hidden');
    return;
  }
  const state = loadSave();
  const activeGrade = currentRoute.params?.grade || state.activeGrade || 'cm2';
  const species = getMascotForGrade(state, activeGrade);
  headerEl.classList.remove('hidden');
  headerEl.innerHTML = `
    <div style="display:flex; align-items:center; gap:10px; cursor:pointer;" id="header-brand">
      ${renderMascotSvg(state.mascot.equipped, 42, species)}
      <div>
        <strong style="display:block; line-height:1.1;">Cap sur la Rentrée !</strong>
        <small style="color:var(--text-secondary);">Explorateur : ${state.playerName}</small>
      </div>
    </div>
    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
      ${state.parentUnlockedAll ? '<span class="pill" style="background:#fdecec; color:#b91c1c;">Mode Test</span>' : ''}
      <span class="pill pill-gold">⭐ ${state.stars} étoiles</span>
    </div>
  `;
  headerEl.querySelector('#header-brand').addEventListener('click', () => navigate('home'));
}

export async function navigate(screen, params = {}) {
  currentRoute = { screen, params };
  renderHeader();

  try {
    switch (screen) {
      case 'home':
        renderHomeScreen(mainEl, navigate);
        break;
      case 'hub':
        await renderHubScreen(mainEl, params, navigate);
        break;
      case 'levels':
        await renderLevelsScreen(mainEl, params, navigate);
        break;
      case 'game':
        await renderGameScreen(mainEl, params, navigate);
        break;
      case 'summary':
        renderSummaryScreen(mainEl, params, navigate);
        break;
      case 'trophies':
        renderTrophiesScreen(mainEl, params, navigate, renderHeader);
        break;
      default:
        renderHomeScreen(mainEl, navigate);
    }
  } catch (err) {
    console.error(err);
    mainEl.innerHTML = `
      <div class="card">
        <h2>Oups, un petit souci technique !</h2>
        <p style="color:var(--text-secondary); margin: 8px 0 16px;">${err.message}</p>
        <button type="button" class="btn-primary" id="btn-recover">Retour à l’accueil</button>
      </div>
    `;
    mainEl.querySelector('#btn-recover').addEventListener('click', () => navigate('home'));
  }

  mainEl.focus();
}

// Actions pied de page
document.getElementById('btn-export-save').addEventListener('click', () => {
  exportSaveAsJson();
  showToast('Sauvegarde exportée !');
});

document.getElementById('input-import-save').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    await importSaveFromFile(file);
    showToast('Sauvegarde importée avec succès !');
    navigate(currentRoute.screen, currentRoute.params);
  } catch (err) {
    showToast(err.message || 'Erreur lors de l’import.');
  } finally {
    e.target.value = '';
  }
});

document.getElementById('btn-parent-mode').addEventListener('click', () => {
  openParentModal(() => navigate(currentRoute.screen, currentRoute.params), showToast);
});

// Enregistrement du Service Worker pour le mode hors-ligne
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Démarrage
navigate('home');
