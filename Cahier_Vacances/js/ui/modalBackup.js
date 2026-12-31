import { requireParent, hasParentCode } from './modalParent.js';
import * as backup from '../storage/driveBackup.js';
import * as drive from '../storage/googleDrive.js';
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

  // Google n'est contacté qu'après l'ouverture de cette fenêtre
  let busy = false;
  const useDrive = async (action) => {
    if (busy) return;
    const status = (text) => {
      const line = modalRoot.querySelector('#gd-status');
      if (line) line.textContent = text;
    };
    try {
      status('Connexion à Google…');
      const token = await drive.signIn();
      if (busy) return;
      busy = true;
      status('Échange avec Google Drive…');
      status(await action(token) || '');
    } catch (err) {
      status(err.message || 'L’opération a échoué.');
      showToast(err.message || 'L’opération a échoué.');
    } finally {
      busy = false;
    }
  };
  const when = (date) => date.toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' });

  const driveSend = async (token) => {
    const copy = await drive.findCopy(token);
    if (copy && !confirm(`Votre Drive contient déjà une progression du ${when(copy.date)}.\n\nLa remplacer par celle de cet appareil ?`)) return 'Rien n’a été modifié.';
    await drive.sendCopy(token, copy);
    backup.postponeReminder();
    showToast('Progression enregistrée dans votre Drive.');
    return '✅ C’est enregistré. Sur l’autre appareil, ouvrez cette même fenêtre et appuyez sur « Récupérer ma progression ».';
  };

  const driveGet = async (token) => {
    const copy = await drive.findCopy(token);
    if (!copy) return 'Aucune progression trouvée dans ce compte Google. Enregistrez-la d’abord depuis l’ancien appareil, avec le même compte.';
    const text = await drive.readCopy(token, copy);
    if (backup.hasProgress() && !confirm(`Remplacer la progression de cet appareil par celle du ${when(copy.date)} ?\n\nLes deux ne sont pas mélangées.`)) return 'Rien n’a été modifié.';
    try { await drive.applyCopy(text); } catch { throw new Error('Cette sauvegarde est illisible.'); }
    showToast('Progression retrouvée.');
    close();
    onRestored();
    return '';
  };

  const driveDelete = async (token) => {
    const copy = await drive.findCopy(token);
    if (!copy) return 'Aucune progression dans ce compte Google.';
    if (!confirm(`Supprimer de votre Drive la progression du ${when(copy.date)} ?\n\nCelle de cet appareil est conservée.`)) return 'Rien n’a été modifié.';
    await drive.deleteCopy(token, copy);
    return 'La copie a été supprimée de votre Drive.';
  };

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
        ? `<p>Appuyez ci-dessous puis choisissez « Drive » dans la liste. Pour retrouver la progression, utilisez « Reprendre une copie » en bas de page et ouvrez le fichier depuis Drive.</p>
           ${button('bk-share', 'btn-teal', 'Envoyer vers Google Drive')}`
        : `<p>Ce navigateur ne permet pas la copie directe. Utilisez « Enregistrer une copie » en bas de page, puis ajoutez le fichier à votre Google Drive.</p>`;
    }
    modalRoot.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="bk-title">
        <h3 id="bk-title">🔄 Changer d’appareil avec Google Drive</h3>
        <p style="color:var(--text-secondary);"><small>Pour les parents. La sauvegarde contient les prénoms saisis et la progression.</small></p>
        ${drive.isAvailable() ? `
        <div class="backup-stack">
          <p>Connectez-vous à Google seulement quand vous en avez besoin, avec le même compte sur les deux appareils.</p>
          <p><strong>1. Sur l’ancien appareil</strong></p>
          ${button('gd-send', 'btn-teal', 'Enregistrer dans mon Drive')}
          <p><strong>2. Sur le nouvel appareil</strong></p>
          ${button('gd-get', 'btn-primary', 'Récupérer ma progression')}
          <p id="gd-status" role="status"></p>
          <p><small>L’application n’a accès à aucun autre fichier de votre Drive. ${button('gd-delete', 'backup-link', 'Supprimer la copie de mon Drive')}</small></p>
        </div>
        <details class="backup-other"${connected ? ' open' : ''}><summary>${backup.canPickFolder() ? 'Copie automatique dans un dossier (ordinateur)' : 'Sans connexion à Google'}</summary>
          <div class="backup-stack">${body}</div>
        </details>` : `<div class="backup-stack">${body}</div>`}
        <div style="display:flex; justify-content:flex-end; margin-top:12px;">${button('bk-close', 'btn-primary', 'Fermer')}</div>
      </div>`;

    const on = (id, fn) => modalRoot.querySelector(`#${id}`)?.addEventListener('click', fn);
    on('bk-close', close);
    on('gd-send', () => {
      if (!backup.hasProgress()) {
        modalRoot.querySelector('#gd-status').textContent = 'Il n’y a pas encore de progression à enregistrer sur cet appareil.';
        return;
      }
      useDrive(driveSend);
    });
    on('gd-get', () => requireParent(() => {
      // La saisie du code a remplacé cette fenêtre : on la réaffiche sans attendre
      if (!modalRoot.querySelector('#gd-status')) render();
      useDrive(driveGet);
    }, showToast));
    on('gd-delete', () => requireParent(() => {
      if (!modalRoot.querySelector('#gd-status')) render();
      useDrive(driveDelete);
    }, showToast));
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
  if (drive.isAvailable()) drive.loadLibrary().catch((err) => showToast(err.message));
  modalRoot.classList.remove('hidden');
  render();
}
