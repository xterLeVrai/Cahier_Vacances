/** Réglages d'accessibilité : mode calme, lecture « dys » et navigation au clavier. */
import { isCalm, isDys, setCalm, setDys } from './accessState.js';
import { stopMusic, startMusic, isMusicEnabled } from './soundManager.js';

let keyboard = false;
export const usesKeyboard = () => keyboard;

/** Zones activables qui ne sont pas de vrais boutons (import de sauvegarde). */
function initFileLabel() {
  const label = document.querySelector('.file-label');
  if (!label) return;
  label.tabIndex = 0;
  label.setAttribute('role', 'button');
  label.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    label.querySelector('input')?.click();
  });
}

/** Dans les fenêtres : le focus reste à l'intérieur et « Échap » ferme. */
function initModals() {
  const root = document.getElementById('modal-root');
  const focusables = () => [...root.querySelectorAll('button, input, select, a[href], [tabindex="0"]')]
    .filter((el) => !el.disabled && el.offsetParent !== null);
  let opener = null;
  let open = false;
  // Dernier élément utilisé hors fenêtre : le focus y revient à la fermeture
  document.addEventListener('focusin', (e) => { if (!root.contains(e.target)) opener = e.target; });
  new MutationObserver(() => {
    const visible = !root.classList.contains('hidden');
    if (visible && !root.contains(document.activeElement)) focusables()[0]?.focus();
    if (!visible && open) opener?.focus?.();
    open = visible;
  }).observe(root, { attributes: true, childList: true, subtree: true });

  document.addEventListener('keydown', (e) => {
    if (root.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      root.querySelector('[id*="close"], [id*="cancel"], [data-close]')?.click();
      return;
    }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
      e.preventDefault();
      first.focus();
    }
  });
}

export function initAccess(showToast) {
  addEventListener('keydown', (e) => { if (['Tab', 'Enter', ' '].includes(e.key) || e.key.startsWith('Arrow')) keyboard = true; }, true);
  addEventListener('pointerdown', () => { keyboard = false; }, true);

  const calmButton = document.getElementById('btn-calm');
  const dysButton = document.getElementById('btn-dys');
  const soundButtons = ['btn-sound', 'btn-music'].map((id) => document.getElementById(id));

  const refresh = () => {
    calmButton.setAttribute('aria-pressed', String(isCalm()));
    calmButton.textContent = isCalm() ? '🧘 Mode calme : activé' : '🧘 Mode calme';
    dysButton.setAttribute('aria-pressed', String(isDys()));
    dysButton.textContent = isDys() ? '🔤 Lecture dys : activée' : '🔤 Lecture dys';
    soundButtons.forEach((b) => { b.disabled = isCalm(); });
  };

  calmButton.addEventListener('click', () => {
    setCalm(!isCalm());
    if (isCalm()) stopMusic();
    else if (isMusicEnabled()) startMusic();
    refresh();
    showToast(isCalm() ? 'Mode calme : sans animations, sans musique ni bruitages.' : 'Mode calme désactivé.');
  });
  dysButton.addEventListener('click', () => {
    setDys(!isDys());
    refresh();
  });

  document.querySelector('.skip-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('main-content').focus();
  });
  initFileLabel();
  initModals();
  refresh();
}
