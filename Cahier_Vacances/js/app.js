import { requireParent } from './ui/modalParent.js';
import { openShare } from './ui/partage.js';
import { hasTransfer, receiveTransfer, transferWelcome } from './ui/demenagement.js';

document.addEventListener('click', event => {
  if (event.target.closest?.('#share-footer, .note-share')) openShare();
});
import { loadSave, exportSaveAsJson, importSaveFromFile } from './storage/saveManager.js';
import { initDriveBackup, postponeReminder, keepData } from './storage/driveBackup.js';
import { openBackupModal } from './ui/modalBackup.js';
import { getLevelInfo } from './engine/levelEngine.js';
import { renderMascotSvg, getMascotForGrade } from './ui/mascotRenderer.js';
import { renderHomeScreen } from './ui/screenHome.js';
import { mountBanners } from './ui/banners.js';
import { initBreakTimer, checkBreak } from './ui/breakTimer.js';
import { getSpendablePoints } from './engine/shopEngine.js';
import { openParentModal } from './ui/modalParent.js';
import { initTheme, openThemeModal } from './ui/themeManager.js';
import { isSoundEnabled, setSoundEnabled, playCorrectSound, isMusicEnabled, setMusicEnabled, initAudioUnlock } from './ui/soundManager.js';
import { initAccess } from './ui/access.js';
import { initFx } from './ui/fx.js';
import { reduceMotion } from './ui/accessState.js';
import { escapeHtml } from './ui/notebookDecor.js';
import { count } from './stats.js';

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
  // Sur la page de la classe, la carte de tête affiche déjà ces informations
  if (currentRoute.screen === 'home' || currentRoute.screen === 'hub') {
    headerEl.classList.add('hidden');
    return;
  }
  const state = loadSave();
  const activeGrade = currentRoute.params?.grade || state.activeGrade || 'cm2';
  const species = getMascotForGrade(state, activeGrade);
  const levelInfo = getLevelInfo(state.points || 0);
  headerEl.classList.remove('hidden');
  headerEl.innerHTML = `
    <div class="header-brand" id="header-brand" role="button" tabindex="0" title="Retour à l’accueil">
      <span class="header-logo">${renderMascotSvg(state.mascot.equipped, 46, species)}</span>
      <div class="header-brand-text">
        <strong>Cap sur la Rentrée !</strong>
        <small>${escapeHtml(state.playerName)} • ${activeGrade.toUpperCase().replace('6E', '6e')}</small>
      </div>
    </div>
    <div class="header-stats">
      ${state.parentUnlockedAll ? '<span class="pill pill-test">🧪 Mode Test</span>' : ''}
      <div class="header-level" title="Niveau ${levelInfo.level} — ${escapeHtml(levelInfo.title)}">
        <span class="header-level-icon">${levelInfo.icon}</span>
        <div class="header-level-body">
          <div class="header-level-text">
            <strong>Niv. ${levelInfo.level}</strong>
            <small>${escapeHtml(levelInfo.title)}</small>
          </div>
          <div class="header-level-bar"><span style="width:${levelInfo.progressPct}%"></span></div>
        </div>
      </div>
      <span class="pill pill-points" title="Points disponibles pour la boutique">🪙 ${getSpendablePoints(state)} pts</span>
      <span class="pill pill-gold">⭐ ${state.stars || 0}</span>
    </div>
  `;
  const openHome = () => navigate('home');
  headerEl.querySelector('#header-brand').addEventListener('click', openHome);
  headerEl.querySelector('#header-brand').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openHome();
    }
  });
}

// Historique : « Retour » du navigateur ou du téléphone revient à l'écran précédent
const routes = [];
let position = 0;
const routeKey = (r) => [r.screen, r.params?.grade || '', r.params?.subjectId || '', r.params?.lab || ''].join('|');
// Écrans auxquels on ne revient pas : la série se reprend par son bandeau
const TRANSIENT = ['game', 'summary'];

export function navigate(screen, params = {}) {
  const route = { screen, params };
  if (!routes.length) {
    routes.push(route);
    history.replaceState({ i: 0 }, '');
  } else if (position && routeKey(routes[position - 1]) === routeKey(route)) {
    // La destination est l'écran précédent : on recule vraiment
    routes[position - 1] = route;
    history.back();
    return Promise.resolve();
  } else if (TRANSIENT.includes(routes[position].screen) || routeKey(routes[position]) === routeKey(route)) {
    routes[position] = route;
    history.replaceState({ i: position }, '');
  } else {
    position++;
    routes.length = position;
    routes.push(route);
    history.pushState({ i: position }, '');
  }
  return show(screen, params);
}

addEventListener('popstate', (event) => {
  if (typeof event.state?.i !== 'number') return;
  const modal = document.getElementById('modal-root');
  if (!modal.classList.contains('hidden')) {
    // Une fenêtre est ouverte : « Retour » la ferme sans changer d'écran
    modal.classList.add('hidden');
    modal.innerHTML = '';
    history.pushState({ i: position }, '');
    return;
  }
  position = event.state.i;
  let route = routes[position] || { screen: 'home', params: {} };
  if (TRANSIENT.includes(route.screen)) route = { screen: 'hub', params: { grade: route.params.grade } };
  routes[position] = route;
  show(route.screen, route.params);
});

// Titre de l'onglet et compteur d'usage selon l'écran (aucun prénom, aucune réponse)
const HOME_TITLE = document.title;
const SCREEN_NAMES = { home: 'Accueil', hub: 'Ma classe', levels: 'Choix du niveau', game: 'Exercices', summary: 'Série terminée', maps: 'Cartes', poetry: 'Poésie', lab: 'Ateliers', garden: 'Jardin', quests: 'Défis', trophies: 'Récompenses' };
let lastCounted = '';
function track(screen, params) {
  const detail = [params.grade, params.subjectId, params.lab].filter((v) => typeof v === 'string');
  const name = SCREEN_NAMES[screen] || screen;
  document.title = screen === 'home' ? HOME_TITLE : `${name}${params.grade ? ` ${params.grade.toUpperCase().replace('6E', '6e')}` : ''} — Cap sur la Rentrée`;
  const path = ['', screen, ...detail].join('/');
  if (path === lastCounted) return;
  lastCounted = path;
  if (screen === 'summary') count(['serie-terminee', ...detail].join('/'), 'Série terminée', true);
  else count(path, name);
}

async function show(screen, params) {
  currentRoute = { screen, params };
  document.documentElement.dataset.screen = screen;
  track(screen, params);
  window.speechSynthesis?.cancel();
  renderHeader();

  // Un mot d'attente si l'écran met du temps à arriver (réseau lent)
  const waiting = setTimeout(() => {
    const note = document.createElement('p');
    note.className = 'loading-note';
    note.setAttribute('role', 'status');
    note.textContent = 'Chargement…';
    document.body.appendChild(note);
  }, 250);

  try {
    switch (screen) {
      case 'maps':
        (await import('./ui/screenMaps.js')).renderMapsScreen(mainEl, params, navigate);
        break;
      case 'poetry':
        (await import('./ui/screenPoetry.js')).renderPoetryScreen(mainEl, params, navigate);
        break;
      case 'lab':
        (await import('./ui/screenLab.js')).renderLabScreen(mainEl, params, navigate);
        break;
      case 'home':
        renderHomeScreen(mainEl, navigate);
        break;
      case 'hub':
        await (await import('./ui/screenHub.js')).renderHubScreen(mainEl, params, navigate);
        mountBanners(mainEl, navigate);
        break;
      case 'levels':
        await (await import('./ui/screenLevels.js')).renderLevelsScreen(mainEl, params, navigate);
        break;
      case 'game':
        await (await import('./ui/screenGame.js')).renderGameScreen(mainEl, params, navigate);
        break;
      case 'summary':
        (await import('./ui/screenSummary.js')).renderSummaryScreen(mainEl, params, navigate);
        break;
      case 'trophies':
        (await import('./ui/screenTrophies.js')).renderTrophiesScreen(mainEl, params, navigate, renderHeader);
        break;
      case 'garden':
        (await import('./ui/screenGarden.js')).renderGardenScreen(mainEl, params, navigate);
        break;
      case 'quests':
        (await import('./ui/screenQuests.js')).renderQuestsScreen(mainEl, params, navigate, renderHeader);
        break;
      default:
        renderHomeScreen(mainEl, navigate);
    }
  } catch (err) {
    console.error(err);
    mainEl.innerHTML = `
      <div class="card">
        <h2>Oups, un petit souci technique !</h2>
        <p style="color:var(--text-secondary); margin: 8px 0 16px;">${escapeHtml(err.message)}</p>
        <button type="button" class="btn-primary" id="btn-recover">Retour à l’accueil</button>
      </div>
    `;
    mainEl.querySelector('#btn-recover').addEventListener('click', () => navigate('home'));
  } finally {
    clearTimeout(waiting);
    // Transition douce entre les écrans
    if (!reduceMotion()) mainEl.animate?.([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 280, easing: 'ease-out' });
    document.querySelectorAll('.loading-note').forEach((n) => n.remove());
  }

  window.scrollTo(0, 0);
  mainEl.focus({ preventScroll: true });
  // Depuis une fin de série : aller directement à la liste des cahiers, une seule fois
  if (params?.toBooks) {
    delete params.toBooks;
    const grid = mainEl.querySelector('.subject-grid');
    grid?.querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
    // offsetTop ignore l’animation d’entrée, qui fausserait la position
    let top = -12;
    for (let el = grid; el; el = el.offsetParent) top += el.offsetTop;
    if (grid) window.scrollTo(0, top);
  }
  if (screen !== 'game') checkBreak();
}

// Actions pied de page
document.getElementById('btn-export-save').addEventListener('click', () => {
  exportSaveAsJson();
  postponeReminder();
  keepData();
  showToast('Sauvegarde exportée !');
});

document.getElementById('input-import-save').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  requireParent(async () => {
    try {
      await importSaveFromFile(file);
      showToast('Sauvegarde importée avec succès !');
      navigate(currentRoute.screen, currentRoute.params);
    } catch (err) {
      showToast(err.message || 'Erreur lors de l’import.');
    }
  }, showToast);
});

// Alerte visible si la progression ne peut pas être enregistrée
window.addEventListener('cap:storage-problem', (event) => {
  if (document.querySelector('.storage-warning')) return;
  const box = document.createElement('div');
  box.className = 'storage-warning';
  box.setAttribute('role', 'alert');
  const text = document.createElement('span');
  text.textContent = `⚠️ ${event.detail}`;
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.className = 'btn-secondary btn-sm';
  ok.textContent = 'Compris';
  ok.addEventListener('click', () => box.remove());
  box.append(text, ok);
  document.body.appendChild(box);
});

initDriveBackup();
document.getElementById('btn-drive-backup').addEventListener('click', () => {
  openBackupModal(() => navigate(currentRoute.screen, currentRoute.params), showToast);
});

document.getElementById('btn-theme').addEventListener('click', () => {
  openThemeModal(showToast);
});

const soundButton = document.getElementById('btn-sound');
function refreshSoundButton() {
  const enabled = isSoundEnabled();
  soundButton.textContent = enabled ? '🔊 Sons' : '🔇 Sons';
  soundButton.title = enabled ? 'Couper les sons' : 'Activer les sons';
  soundButton.setAttribute('aria-pressed', String(enabled));
}
soundButton.addEventListener('click', () => {
  const enabled = setSoundEnabled(!isSoundEnabled());
  refreshSoundButton();
  if (enabled) playCorrectSound();
  showToast(enabled ? 'Sons activés !' : 'Sons coupés.');
});
refreshSoundButton();

const musicButton = document.getElementById('btn-music');
function refreshMusicButton() {
  const enabled = isMusicEnabled();
  musicButton.textContent = enabled ? '🎵 Musique' : '🔕 Musique';
  musicButton.title = enabled ? 'Couper la musique' : 'Activer la musique';
  musicButton.setAttribute('aria-pressed', String(enabled));
}
musicButton.addEventListener('click', () => {
  setMusicEnabled(!isMusicEnabled());
  refreshMusicButton();
  showToast(isMusicEnabled() ? 'Musique activée !' : 'Musique coupée.');
});
refreshMusicButton();

document.getElementById('btn-parent-mode').addEventListener('click', () => {
  openParentModal(() => navigate(currentRoute.screen, currentRoute.params), showToast);
});

// Enregistrement du Service Worker pour le mode hors-ligne.
// L'application s'ouvre depuis la copie gardée ; une nouvelle version est proposée par un bandeau.
let updateAsked = false;
function offerUpdate(worker) {
  if (!navigator.serviceWorker.controller || document.querySelector('.update-bar')) return;
  const bar = document.createElement('div');
  bar.className = 'update-bar';
  bar.setAttribute('role', 'status');
  bar.innerHTML = '<span>Nouvelle version disponible</span><button type="button" class="btn-primary btn-sm">Recharger</button>';
  bar.querySelector('button').addEventListener('click', () => {
    updateAsked = true;
    worker.postMessage('activer');
  });
  document.body.appendChild(bar);
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!updateAsked) return;
    updateAsked = false;
    location.reload();
  });
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
      if (registration.waiting) offerUpdate(registration.waiting);
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => { if (worker.state === 'installed') offerUpdate(worker); });
      });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') registration.update().catch(() => {});
      });
    } catch { /* sans service worker, l'application fonctionne en ligne */ }
  });
}

window.addEventListener('app-toast', (e) => {
  if (e.detail) showToast(e.detail);
});

// Démarrage
initFx();
initAudioUnlock();
initTheme();
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
// Arrivée depuis l'ancienne adresse : la progression emportée est reprise avant l'accueil
if (hasTransfer()) receiveTransfer(showToast).then((reloading) => { if (!reloading) navigate('home'); });
else {
  navigate('home');
  transferWelcome(showToast);
}

initAccess(showToast);
initBreakTimer();

// La classe de l'élève est préparée pendant que l'accueil est affiché
setTimeout(async () => {
  try {
    await import('./ui/screenHub.js');
    await (await import('./engine/dataLoader.js')).loadGradeData(loadSave().activeGrade || 'cm2');
  } catch { /* le chargement se fera à l'ouverture de la classe */ }
}, 1500);

const versionTag = document.getElementById('app-version');
if (versionTag && self.APP_VERSION) versionTag.textContent = ` • Version ${self.APP_VERSION}`;
