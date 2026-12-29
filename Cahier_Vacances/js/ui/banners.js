/** Bandeaux en haut de l'accueil et de la page de classe. */
import { loadSave, exportSaveAsJson } from '../storage/saveManager.js';
import * as backup from '../storage/driveBackup.js';
import { getResume, clearResume } from '../engine/resume.js';
import { escapeHtml } from './notebookDecor.js';
import { pendingCodeReset } from './modalParent.js';

export function mountBanners(container, navigate) {
  container.querySelectorAll(':scope > .app-banner').forEach((el) => el.remove());

  mountBackupBanners(container);

  const studentId = loadSave().activeStudentId;
  const run = getResume(studentId);
  if (run) {
    const box = document.createElement('div');
    box.className = 'app-banner';
    const done = run.results.length;
    box.innerHTML = `
      <p><strong>⏸️ Tu as une série en cours</strong><span>${escapeHtml(run.label || '')} : ${done} question${done > 1 ? 's' : ''} sur ${run.exercises.length}</span></p>
      <button type="button" class="btn-primary btn-sm" data-resume>Reprendre ta série</button>
      <button type="button" class="btn-ghost btn-sm" data-drop>Abandonner</button>`;
    box.querySelector('[data-resume]').addEventListener('click', () => navigate('game', { grade: run.grade, subjectId: run.subjectId, difficulty: run.difficulty, mode: run.mode, kind: run.kind, resume: true }));
    box.querySelector('[data-drop]').addEventListener('click', () => {
      clearResume(studentId);
      box.remove();
    });
    // Après les messages destinés à l’enfant (série à reprendre…)
  const others = container.querySelectorAll(':scope > .app-banner');
  if (others.length) others[others.length - 1].after(box);
  else container.prepend(box);
  }

  const left = pendingCodeReset();
  if (left) {
    const box = document.createElement('div');
    box.className = 'app-banner is-warning';
    box.setAttribute('role', 'status');
    box.innerHTML = `<p><strong>🔑 Réinitialisation du code parent demandée</strong><span>Le code sera effacé dans environ ${left} h. Pour annuler, ouvrez le Mode Parent et saisissez le code actuel.</span></p>`;
    // Après les messages destinés à l’enfant (série à reprendre…)
  const others = container.querySelectorAll(':scope > .app-banner');
  if (others.length) others[others.length - 1].after(box);
  else container.prepend(box);
  }
}

const IOS_KEY = 'cap_rentree_ios_tip';

function banner(container, title, text, buttons, warning = false) {
  const box = document.createElement('div');
  box.className = `app-banner is-backup${warning ? ' is-warning' : ''}`;
  box.setAttribute('role', 'status');
  box.innerHTML = `<p><strong>${title}</strong><span>${text}</span></p>`;
  buttons.forEach(([label, cls, action]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `${cls} btn-sm`;
    b.textContent = label;
    b.addEventListener('click', () => action(box));
    box.append(b);
  });
  // Après les messages destinés à l’enfant (série à reprendre…)
  const others = container.querySelectorAll(':scope > .app-banner');
  if (others.length) others[others.length - 1].after(box);
  else container.prepend(box);
}

// iPad récent : il se présente comme un Mac, mais il est tactile
const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installed = () => navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;

async function saveByHand() {
  backup.keepData();
  if (backup.canShare()) {
    await navigator.share({ files: [backup.shareableFile()], title: 'Sauvegarde Cap sur la Rentrée' });
  } else {
    exportSaveAsJson();
  }
  backup.postponeReminder();
}

/** Messages destinés aux parents : sauvegarde en panne, rappel, conseil pour iPhone et iPad. */
async function mountBackupBanners(container) {
  const problem = await backup.backupProblem();
  // La page a pu changer pendant l'attente
  if (!container.isConnected || container.querySelector(':scope > .is-backup')) return;

  if (problem === 'paused') {
    banner(container, '⚠️ Pour les parents : la sauvegarde automatique est en pause', 'Le navigateur a retiré l’accès au dossier.', [
      ['Réautoriser', 'btn-primary', async (box) => {
        if (!await backup.hasPermission(true)) return;
        if (backup.hasProgress()) await backup.backupNow().catch(() => false);
        box.remove();
      }]
    ], true);
  } else if (problem === 'failed') {
    banner(container, '⚠️ Pour les parents : la dernière sauvegarde a échoué', 'Vérifiez que le dossier choisi est toujours accessible.', [
      ['Réessayer', 'btn-primary', async (box) => {
        if (await backup.backupNow().catch(() => false)) box.remove();
      }]
    ], true);
  } else if (isIos() && !installed() && !(Number(localStorage.getItem(IOS_KEY)) > Date.now())) {
    const buttons = [['J’ai compris', 'btn-ghost', (box) => {
      localStorage.setItem(IOS_KEY, String(Date.now() + 30 * 24 * 3600 * 1000));
      box.remove();
    }]];
    if (backup.hasProgress()) buttons.unshift(['Exporter d’abord la progression', 'btn-primary', () => saveByHand().catch(() => {})]);
    banner(container, '📱 Pour les parents : ajoutez le cahier à l’écran d’accueil',
      'Dans Safari : Partager, puis « Sur l’écran d’accueil ». Sinon, la progression peut être effacée après 7 jours d’utilisation de Safari sans visite. Exportez-la d’abord, puis importez-la dans le cahier ajouté.', buttons);
  } else if (backup.reminderDue()) {
    banner(container, '💾 Pour les parents : pensez à sauvegarder', 'Une copie permet de retrouver la progression en cas de changement d’appareil.', [
      ['Sauvegarder', 'btn-primary', (box) => saveByHand().then(() => box.remove(), () => {})],
      ['Plus tard', 'btn-ghost', (box) => { backup.postponeReminder(); box.remove(); }]
    ]);
  }
}
