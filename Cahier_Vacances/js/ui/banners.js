/** Bandeaux en haut de l'accueil et de la page de classe. */
import { loadSave } from '../storage/saveManager.js';
import { getResume, clearResume } from '../engine/resume.js';
import { escapeHtml } from './notebookDecor.js';
import { pendingCodeReset } from './modalParent.js';

export function mountBanners(container, navigate) {
  container.querySelectorAll(':scope > .app-banner').forEach((el) => el.remove());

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
    container.prepend(box);
  }

  const left = pendingCodeReset();
  if (left) {
    const box = document.createElement('div');
    box.className = 'app-banner is-warning';
    box.setAttribute('role', 'status');
    box.innerHTML = `<p><strong>🔑 Réinitialisation du code parent demandée</strong><span>Le code sera effacé dans environ ${left} h. Pour annuler, ouvrez le Mode Parent et saisissez le code actuel.</span></p>`;
    container.prepend(box);
  }
}
