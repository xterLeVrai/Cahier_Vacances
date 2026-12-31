/** Copie de la progression dans un fichier : deux fenêtres guidées, sans vocabulaire technique. */
import { loadSave, saveState, exportSaveAsJson, importSaveFromFile, readBackup } from '../storage/saveManager.js';
import * as backup from '../storage/driveBackup.js';
import { requireParent } from './modalParent.js';
import { escapeHtml } from './notebookDecor.js';

const root = () => document.getElementById('modal-root');
const button = (id, cls, label) => `<button type="button" class="${cls}" id="${id}">${label}</button>`;
const on = (id, fn) => root().querySelector(`#${id}`)?.addEventListener('click', fn);

function close() {
  root().classList.add('hidden');
  root().innerHTML = '';
}

function show(title, body, closeLabel = 'Fermer') {
  root().innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="fc-title">
      <h3 id="fc-title">${title}</h3>
      <div class="backup-stack">${body}</div>
      <div class="file-actions">${button('fc-close', 'btn-ghost', closeLabel)}</div>
    </div>`;
  root().classList.remove('hidden');
  on('fc-close', close);
  root().querySelector('button')?.focus();
}

const gradeName = (grade) => (grade === '6e' ? '6e' : String(grade || '').toUpperCase());

function studentList(state) {
  const rows = (state.students || []).map((s) => {
    const points = Number(s.points) || 0;
    return `<li><strong>${escapeHtml(s.name)}</strong> : ${escapeHtml(gradeName(s.grade))}, ${points} point${points > 1 ? 's' : ''}</li>`;
  });
  return `<ul class="file-students">${rows.join('')}</ul>`;
}

/** « Enregistrer une copie » */
export function openSaveCopy(onSaved = () => {}) {
  const state = loadSave();
  if (!backup.hasProgress()) {
    show('💾 Enregistrer une copie', `
      <p>Il n’y a pas encore de progression à copier. Faites d’abord un exercice, puis revenez ici.</p>
      <p>Vous cherchez à retrouver une progression faite ailleurs ? Fermez cette fenêtre et choisissez « 📂 Reprendre une copie ».</p>`);
    return;
  }

  const done = (sent, name) => {
    backup.postponeReminder();
    backup.keepData();
    onSaved();
    show(sent ? '✅ Copie transmise' : '📥 Votre copie est prête', `
      ${sent
        ? '<p>Vérifiez que le fichier est bien arrivé là où vous l’avez envoyé.</p>'
        : `<p>Le fichier se trouve en général dans le dossier <strong>Téléchargements</strong> de cet appareil. Si le navigateur vous pose une question, acceptez l’enregistrement.</p>
           <p>Son nom : <span class="file-name">${escapeHtml(name)}</span></p>`}
      <p><strong>Pour l’utiliser sur un autre appareil</strong></p>
      <ol class="file-steps">
        ${sent ? '' : '<li>Envoyez-vous ce fichier par e-mail, ou copiez-le sur une clé USB.</li>'}
        <li>Sur l’autre appareil, enregistrez le fichier reçu.</li>
        <li>Ouvrez le cahier, descendez en bas de la page et appuyez sur « 📂 Reprendre une copie ».</li>
      </ol>
      <p><small>Inutile d’ouvrir le fichier : seul le cahier sait le lire.</small></p>`);
  };

  show('💾 Enregistrer une copie', `
    <p>La progression s’enregistre déjà toute seule sur cet appareil. Une copie sert à la retrouver en cas de panne, ou à l’emporter sur un autre appareil.</p>
    <p><strong>Cette copie contiendra :</strong></p>
    ${studentList(state)}
    ${button('fc-save', 'btn-teal', 'Enregistrer sur cet appareil')}
    ${backup.canShare() ? button('fc-share', 'btn-secondary', 'Envoyer par e-mail ou message') : ''}
    <p id="fc-status" role="status"></p>
    <p><small>Pour les parents : le fichier contient les prénoms saisis. Ne l’envoyez qu’à vous-même ou à un proche. Vous avez un compte Google ? « 🔄 Changer d’appareil » évite de manipuler un fichier.</small></p>`);

  on('fc-save', () => done(false, exportSaveAsJson()));
  on('fc-share', async () => {
    try {
      saveState(state);
      await navigator.share({ files: [backup.shareableFile()], title: 'Sauvegarde Cap sur la Rentrée' });
      done(true);
    } catch (err) {
      const line = root().querySelector('#fc-status');
      if (err.name !== 'AbortError' && line) line.textContent = 'L’envoi n’a pas fonctionné. Choisissez plutôt « Enregistrer sur cet appareil ».';
    }
  });
}

/** « Reprendre une copie » : rien n'est remplacé avant l'aperçu et la confirmation. */
export function openRestoreCopy(onRestored, showToast) {
  const choose = (error = '') => {
    show('📂 Reprendre une copie', `
      <p>Retrouvez ici une progression enregistrée auparavant avec « 💾 Enregistrer une copie ».</p>
      <ol class="file-steps">
        <li>Appuyez sur le bouton ci-dessous.</li>
        <li>Cherchez le fichier, souvent dans <strong>Téléchargements</strong>. Son nom commence par <span class="file-name">cap-sur-la-rentree-sauvegarde</span></li>
        <li>Vérifiez les prénoms affichés, puis confirmez.</li>
      </ol>
      ${error ? `<p class="file-error" role="alert">${error}</p>` : ''}
      ${button('fc-pick', 'btn-teal', 'Choisir le fichier')}
      <input id="fc-file" type="file" accept="application/json,.json,.txt,text/plain" hidden />
      <p><small>Rien ne sera modifié avant votre confirmation.</small></p>`, 'Annuler');
    const input = root().querySelector('#fc-file');
    on('fc-pick', () => input.click());
    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        preview(file, await readBackup(file));
      } catch {
        choose('Ce fichier n’est pas une copie du cahier, ou il est abîmé. Votre progression actuelle n’a pas changé. Essayez un autre fichier.');
      }
    });
  };

  const preview = (file, copy) => {
    const replaces = backup.hasProgress();
    show('📂 Est-ce la bonne copie ?', `
      <p><strong>Dans cette copie :</strong></p>
      ${studentList(copy)}
      ${replaces ? `
        <div class="file-warning">
          <p><strong>⚠️ Elle remplacera ce qui est sur cet appareil :</strong></p>
          ${studentList(loadSave())}
          <p>Les deux progressions ne seront pas additionnées.</p>
        </div>` : ''}
      ${button('fc-restore', 'btn-teal', replaces ? 'Oui, remplacer par cette copie' : 'Oui, reprendre cette copie')}
      ${button('fc-other', 'btn-secondary', 'Choisir un autre fichier')}`, 'Annuler');
    on('fc-other', () => choose());
    on('fc-restore', () => requireParent(async () => {
      try {
        await importSaveFromFile(file);
      } catch {
        return choose('La copie n’a pas pu être reprise. Votre progression actuelle n’a pas changé.');
      }
      close();
      showToast('✅ Progression retrouvée !');
      onRestored();
    }, showToast));
  };

  choose();
}
