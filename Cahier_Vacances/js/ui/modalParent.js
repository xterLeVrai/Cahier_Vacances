import {
  loadSave,
  setParentUnlockAll,
  resetGradeProgress,
  resetAllProgress
} from '../storage/saveManager.js';

export function openParentModal(onStateChanged, showToast) {
  const modalRoot = document.getElementById('modal-root');
  const a = Math.floor(Math.random() * 4) + 6; // 6..9
  const b = Math.floor(Math.random() * 6) + 4; // 4..9
  const expected = a * b;

  const renderChallenge = () => {
    modalRoot.innerHTML = `
      <div class="modal-card">
        <h3>🔒 Mode Parent</h3>
        <p style="color:var(--text-secondary);">
          Pour vérifier que tu es un adulte, résous cette petite multiplication :
        </p>
        <div style="font-size:1.5rem; font-weight:800; text-align:center; padding:10px; background:var(--bg-muted); border-radius:var(--radius-md);">
          ${a} × ${b} = ?
        </div>
        <input id="parent-answer" class="input-field" type="number" inputmode="numeric" placeholder="Réponse..." />
        <p id="parent-error" style="color:var(--danger); font-size:0.9rem; display:none;">
          Oups, ce n’est pas le bon résultat. Réessaie !
        </p>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn-secondary" id="parent-close">Annuler</button>
          <button type="button" class="btn-primary" id="parent-verify">Valider</button>
        </div>
      </div>
    `;

    const input = modalRoot.querySelector('#parent-answer');
    const err = modalRoot.querySelector('#parent-error');
    const verify = () => {
      if (Number(input.value) === expected) {
        renderControls();
      } else {
        err.style.display = 'block';
      }
    };

    modalRoot.querySelector('#parent-close').addEventListener('click', close);
    modalRoot.querySelector('#parent-verify').addEventListener('click', verify);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') verify();
    });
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

        <div style="display:flex; flex-direction:column; gap:8px;">
          <strong>Réinitialiser une classe :</strong>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="ce2">RAZ CE2</button>
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="cm1">RAZ CM1</button>
            <button type="button" class="btn-secondary btn-sm" data-reset-grade="cm2">RAZ CM2</button>
          </div>
        </div>

        <button type="button" class="btn-ghost" id="btn-reset-all" style="color:var(--danger);">
          Tout réinitialiser (progression + trophées)
        </button>

        <div style="display:flex; justify-content:flex-end;">
          <button type="button" class="btn-primary" id="parent-done">Fermer</button>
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
        if (confirm(`Réinitialiser toute la progression en ${g.toUpperCase()} ?`)) {
          resetGradeProgress(g);
          showToast(`Progression ${g.toUpperCase()} réinitialisée.`);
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

    modalRoot.querySelector('#parent-done').addEventListener('click', close);
  };

  const close = () => {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  };

  modalRoot.classList.remove('hidden');
  renderChallenge();
}
