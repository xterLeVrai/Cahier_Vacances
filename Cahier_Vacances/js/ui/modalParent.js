import {
  loadSave,
  setParentUnlockAll,
  resetGradeProgress,
  resetAllProgress
} from '../storage/saveManager.js';
import { breakSettings, setBreakSettings } from './breakTimer.js';

// Code choisi par le parent, gardé à part pour survivre aux remises à zéro
const CODE_KEY = 'cap_rentree_parent_code';
const LOCK_KEY = 'cap_rentree_parent_lock';
const RESET_KEY = 'cap_rentree_parent_reset';
const RESET_DELAY = 24 * 60 * 60 * 1000;
const digest = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
let misses = 0;

/** Code oublié : efface le code une fois le délai passé. Renvoie les heures restantes. */
export function pendingCodeReset() {
  const at = Number(localStorage.getItem(RESET_KEY) || 0);
  if (!at) return 0;
  if (Date.now() < at) return Math.ceil((at - Date.now()) / 3600000);
  [CODE_KEY, LOCK_KEY, RESET_KEY].forEach((key) => localStorage.removeItem(key));
  return 0;
}

export const hasParentCode = () => {
  pendingCodeReset();
  return Boolean(localStorage.getItem(CODE_KEY));
};

/** Lance l'action après saisie du code, s'il en existe un. */
export function requireParent(action, showToast) {
  if (!hasParentCode()) return action();
  return openParentModal(() => {}, showToast, action);
}

export function openParentModal(onStateChanged, showToast, onVerified) {
  const modalRoot = document.getElementById('modal-root');
  const field = (id, label) => `<input id="${id}" class="input-field" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="${label}" aria-label="${label}" />`;

  pendingCodeReset();

  const renderChallenge = (creating = !localStorage.getItem(CODE_KEY)) => {
    modalRoot.innerHTML = `
      <div class="modal-card">
        <h3>🔒 Mode Parent</h3>
        <p style="color:var(--text-secondary);">
          ${creating ? 'Parents, choisissez votre code secret (4 à 8 chiffres). Ne le montrez pas aux enfants.' : 'Saisissez votre code secret.'}
        </p>
        ${field('parent-code', 'Code secret')}
        ${creating ? field('parent-confirm', 'Répétez le code') : ''}
        <p id="parent-error" role="alert" style="color:var(--danger); font-size:0.9rem; display:none;"></p>
        <div style="display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap;">
          ${creating ? '' : '<button type="button" class="btn-ghost" id="parent-forgot" style="margin-right:auto;">Code oublié ?</button>'}
          <button type="button" class="btn-secondary" id="parent-close">Annuler</button>
          <button type="button" class="btn-primary" id="parent-verify">Valider</button>
        </div>
      </div>
    `;

    const input = modalRoot.querySelector('#parent-code');
    const confirmInput = modalRoot.querySelector('#parent-confirm');
    const err = modalRoot.querySelector('#parent-error');
    const fail = (message) => {
      err.textContent = message;
      err.style.display = 'block';
    };
    const verify = () => {
      const code = input.value.trim();
      if (creating) {
        if (!/^\d{4,8}$/.test(code)) return fail('Le code doit contenir de 4 à 8 chiffres.');
        if (code !== confirmInput.value.trim()) return fail('Les deux codes sont différents.');
        localStorage.setItem(CODE_KEY, digest(code));
        localStorage.removeItem(RESET_KEY);
        showToast('Code parent enregistré.');
        return renderControls();
      }
      const wait = Math.ceil((Number(localStorage.getItem(LOCK_KEY) || 0) - Date.now()) / 1000);
      if (wait > 0) return fail(`Trop d’essais. Patientez ${wait} secondes.`);
      if (digest(code) === localStorage.getItem(CODE_KEY)) {
        misses = 0;
        localStorage.removeItem(RESET_KEY);
        if (!onVerified) return renderControls();
        close();
        return onVerified();
      }
      input.value = '';
      if (++misses >= 3) {
        misses = 0;
        localStorage.setItem(LOCK_KEY, String(Date.now() + 60000));
        return fail('Trois erreurs : patientez 60 secondes.');
      }
      return fail('Code incorrect.');
    };

    modalRoot.querySelector('#parent-close').addEventListener('click', close);
    modalRoot.querySelector('#parent-forgot')?.addEventListener('click', () => {
      const left = pendingCodeReset();
      if (left) return fail(`Demande déjà enregistrée : le code sera effacé dans environ ${left} h.`);
      if (!confirm('Le code sera effacé dans 24 heures. La progression est conservée. Continuer ?')) return;
      localStorage.setItem(RESET_KEY, String(Date.now() + RESET_DELAY));
      showToast('Demande enregistrée : revenez dans 24 heures.');
      close();
      onStateChanged();
    });
    modalRoot.querySelector('#parent-verify').addEventListener('click', verify);
    modalRoot.querySelectorAll('input').forEach((el) => el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') verify();
    }));
    input.focus();
  };

  const renderControls = () => {
    const state = loadSave();
    modalRoot.innerHTML = `
      <div class="modal-card">
        <h3>⚙️ Outils Parents & Tests</h3>
        <label style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px; background:var(--bg-muted); border-radius:var(--radius-md); cursor:pointer;">
          <span><strong>Tout débloquer (Mode test)</strong><br><small>Ouvre tous les niveaux et accessoires</small></span>
          <input id="toggle-unlock-all" type="checkbox" style="width:22px; height:22px;" ${state.parentUnlockedAll ? 'checked' : ''} />
        </label>

        <button type="button" class="btn-teal" id="parent-report">📊 Bilan de l’enfant</button>

        <div style="display:flex; flex-direction:column; gap:8px;">
          <strong>Minuteur de pause :</strong>
          <div class="field-row">
            <label>Pause après
              <select id="break-limit">${[0, 15, 20, 30, 45].map((n) => `<option value="${n}" ${breakSettings().limit === n ? 'selected' : ''}>${n ? `${n} minutes` : 'jamais'}</option>`).join('')}</select>
            </label>
            <label>Durée
              <select id="break-rest">${[5, 10, 15].map((n) => `<option value="${n}" ${breakSettings().rest === n ? 'selected' : ''}>${n} minutes</option>`).join('')}</select>
            </label>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:8px;">
          <strong>Réinitialiser une classe :</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="ce1">RAZ CE1</button>
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="ce2">RAZ CE2</button>
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="cm1">RAZ CM1</button>
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="cm2">RAZ CM2</button>
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="6e">RAZ 6e</button>
          </div>
        </div>

        <button type="button" class="btn-ghost" id="btn-reset-all" style="color:var(--danger);">
          Tout réinitialiser (progression + trophées)
        </button>

        <div style="display:flex; justify-content:space-between; gap:10px;">
          <button type="button" class="btn-ghost" id="parent-change">Changer le code</button>
          <button type="button" class="btn-primary" id="parent-done" data-close>Fermer</button>
        </div>
      </div>
    `;

    modalRoot.querySelector('#toggle-unlock-all').addEventListener('change', (e) => {
      setParentUnlockAll(e.target.checked);
      showToast(e.target.checked ? 'Mode test activé : tout est débloqué.' : 'Mode test désactivé.');
      onStateChanged();
    });

    modalRoot.querySelectorAll('[data-reset-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = btn.dataset.resetGrade;
        if (confirm(`Réinitialiser toute la progression en ${g.toUpperCase().replace('6E', '6e')} ?`)) {
          resetGradeProgress(g);
          showToast(`Progression ${g.toUpperCase().replace('6E', '6e')} réinitialisée.`);
          onStateChanged();
        }
      });
    });

    modalRoot.querySelector('#btn-reset-all').addEventListener('click', () => {
      if (confirm('Attention : tout effacer (étoiles, badges, classes) ?')) {
        resetAllProgress();
        showToast('Sauvegarde complètement réinitialisée.');
        close();
        onStateChanged();
      }
    });

    modalRoot.querySelector('#parent-report').addEventListener('click', async () => (await import('./parentReport.js')).renderReport(modalRoot, { back: renderControls, close }));
    modalRoot.querySelectorAll('#break-limit, #break-rest').forEach((select) => select.addEventListener('change', () => {
      setBreakSettings(Number(modalRoot.querySelector('#break-limit').value), Number(modalRoot.querySelector('#break-rest').value));
      showToast('Minuteur de pause enregistré.');
    }));
    modalRoot.querySelector('#parent-change').addEventListener('click', () => renderChallenge(true));
    modalRoot.querySelector('#parent-done').addEventListener('click', close);
  };

  const close = () => {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  };

  modalRoot.classList.remove('hidden');
  renderChallenge();
}
