import { requireParent, hasParentCode } from './modalParent.js';
import * as backup from '../storage/driveBackup.js';
import { escapeHtml } from './notebookDecor.js';

export function openBackupModal(onRestored, showToast) {
  const modalRoot = document.getElementById('modal-root');
  const close = () => {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  };

  const restore = () => requireParent(async () => {
    if (!confirm('Remplacer la progression de cet appareil par la dernière sauvegarde du dossier ?')) return;
    try {
      if (!await backup.restoreLatest()) return showToast('Aucune sauvegarde dans ce dossier.');
      showToast('Progression restaurée.');
      close();
      onRestored();
    } catch {
      showToast('Cette sauvegarde est illisible.');
    }
  }, showToast);

  const render = async () => {
    const connected = !!backup.folderName();
    const allowed = connected && await backup.hasPermission();
    const last = backup.lastBackup();
    const button = (id, cls, label) => `<button type="button" class="${cls}" id="${id}">${label}</button>`;
    let body = '';
    if (backup.canPickFolder()) {
      body = connected
        ? `<p>Dossier choisi : <strong>${escapeHtml(backup.folderName())}</strong><br>
             <small>${last ? `Dernière sauvegarde : ${new Date(last).toLocaleString('fr-FR')}` : 'Pas encore de sauvegarde.'}</small></p>
           ${allowed
             ? button('bk-now', 'btn-teal', 'Sauvegarder maintenant') + button('bk-restore', 'btn-secondary', 'Restaurer la dernière sauvegarde')
             : `<p role="alert">Le navigateur demande de confirmer l’accès au dossier.</p>${button('bk-allow', 'btn-teal', 'Autoriser l’accès')}`}
           ${button('bk-change', 'btn-secondary', 'Changer de dossier')}
           ${button('bk-off', 'btn-ghost', 'Arrêter la sauvegarde automatique')}`
        : `<p>Choisissez un dossier de votre Google Drive. La progression y sera ensuite copiée automatiquement, un fichier par jour.</p>
           <p><small>Il faut avoir installé <a href="https://www.google.com/drive/download/" target="_blank" rel="noopener">Google Drive pour ordinateur</a>. Sans lui, la copie reste sur cet ordinateur.</small></p>
           ${button('bk-change', 'btn-teal', 'Choisir le dossier')}`;
    } else {
      body = backup.canShare()
        ? `<p>Appuyez ci-dessous puis choisissez « Drive » dans la liste. Pour restaurer, utilisez « Importer sauvegarde » et ouvrez le fichier depuis Drive.</p>
           ${button('bk-share', 'btn-teal', 'Envoyer vers Google Drive')}`
        : `<p>Ce navigateur ne permet pas la copie directe. Utilisez « Exporter sauvegarde », puis ajoutez le fichier à votre Google Drive.</p>`;
    }
    modalRoot.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="bk-title">
        <h3 id="bk-title">☁️ Sauvegarde dans Google Drive</h3>
        <p style="color:var(--text-secondary);"><small>Pour les parents. La sauvegarde contient les prénoms saisis et la progression.</small></p>
        <div style="display:flex; flex-direction:column; gap:10px;">${body}</div>
        <div style="display:flex; justify-content:flex-end; margin-top:12px;">${button('bk-close', 'btn-primary', 'Fermer')}</div>
      </div>`;

    const on = (id, fn) => modalRoot.querySelector(`#${id}`)?.addEventListener('click', fn);
    on('bk-close', close);
    on('bk-change', async () => {
      try {
        await backup.connectFolder(await window.showDirectoryPicker({ mode: 'readwrite', id: 'cap-rentree' }));
        const found = await backup.latestBackup();
        if (found && confirm('Une sauvegarde existe déjà dans ce dossier. La restaurer sur cet appareil ?')) {
          await requireParent(async () => {
            await backup.restoreLatest();
            onRestored();
          }, showToast);
        }
        if (!(found && hasParentCode())) await backup.backupNow();
        showToast('Sauvegarde automatique activée.');
      } catch (err) {
        if (err.name !== 'AbortError') showToast('Impossible d’utiliser ce dossier.');
      }
      if (!modalRoot.querySelector('#parent-code')) render();
    });
    on('bk-now', async () => {
      const ok = await backup.backupNow().catch(() => false);
      showToast(ok ? 'Sauvegarde enregistrée.' : 'La sauvegarde a échoué.');
      render();
    });
    on('bk-allow', async () => { await backup.hasPermission(true); render(); });
    on('bk-restore', restore);
    on('bk-off', async () => { await backup.disconnectFolder(); render(); });
    on('bk-share', async () => {
      try {
        await navigator.share({ files: [backup.shareableFile()], title: 'Sauvegarde Cap sur la Rentrée' });
        backup.postponeReminder();
      } catch (err) {
        if (err.name !== 'AbortError') showToast('Partage impossible.');
      }
    });
    modalRoot.querySelector('button')?.focus();
  };

  backup.keepData();
  modalRoot.classList.remove('hidden');
  render();
}
