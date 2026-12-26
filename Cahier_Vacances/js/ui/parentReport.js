/** Bilan pour les parents : réussite par matière, erreurs fréquentes, quoi retravailler. */
import { loadSave } from '../storage/saveManager.js';
import { escapeHtml as esc } from './notebookDecor.js';

const SUBJECTS = {
  francais: '📖 Français', maths: '🔢 Mathématiques', sciences_hg: '🔬 Sciences', histoire_geo: '🗺️ Histoire-Géographie', anglais: '🇬🇧 Anglais', emc: '🤝 Éducation civique',
  geometrie: '📐 Géométrie', logique: '🧩 Logique et codage', musique: '🎵 Musique', arts: '🎨 Arts', sante: '🍎 Santé et sport', nature: '🌻 Nature et jardin'
};
const MIN_ANSWERS = 5; // en dessous, trop peu de réponses pour juger

export function renderReport(root, { back, close }, studentId) {
  const state = loadSave();
  const id = studentId || state.activeStudentId;
  const student = state.students.find((s) => s.id === id) || state.students[0];
  const stats = (id === state.activeStudentId ? state.stats : student.stats) || {};
  const rows = Object.entries(stats.bySubject || {})
    .filter(([, v]) => v.total)
    .map(([subject, v]) => ({ subject, ...v, pct: Math.round((v.ok / v.total) * 100) }))
    .sort((a, b) => a.pct - b.pct);
  const judged = rows.filter((r) => r.total >= MIN_ANSWERS);
  const weak = judged.filter((r) => r.pct < 70);
  const strong = judged.filter((r) => r.pct >= 80);
  const mistakes = [...(stats.mistakes || [])].sort((a, b) => b.count - a.count).slice(0, 8);
  const untouched = Object.keys(SUBJECTS).filter((s) => !rows.some((r) => r.subject === s));
  const names = (list) => list.map((r) => esc(SUBJECTS[r.subject] || r.subject)).join(', ');

  root.innerHTML = `
    <div class="modal-card report-card">
      <h3>📊 Bilan de ${esc(student.name)}</h3>
      ${state.students.length > 1 ? `<label>Élève : <select id="report-student">${state.students.map((s) => `<option value="${esc(s.id)}" ${s.id === student.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>` : ''}
      ${rows.length ? `
        <p><strong>À retravailler :</strong> ${weak.length ? names(weak) : judged.length ? 'rien d’urgent, toutes les matières évaluées sont à 70 % ou plus.' : 'pas encore assez de réponses pour le dire.'}</p>
        ${strong.length ? `<p><strong>Points forts :</strong> ${names(strong)}</p>` : ''}
        <div>${rows.map((r) => `
          <div class="report-row">
            <span>${esc(SUBJECTS[r.subject] || r.subject)}</span>
            <div class="report-bar ${r.pct < 50 ? 'is-low' : r.pct < 70 ? 'is-mid' : ''}"><span style="width:${r.pct}%"></span></div>
            <small>${r.ok}/${r.total} (${r.pct} %)</small>
          </div>`).join('')}</div>
        <h4>Erreurs fréquentes</h4>
        ${mistakes.length
    ? `<ul class="report-errors">${mistakes.map((m) => `<li>${m.count > 1 ? `<strong>${m.count} fois</strong> · ` : ''}${esc(m.question)}<small>${esc(SUBJECTS[m.subjectId] || m.subjectId)} (${esc(m.grade.toUpperCase().replace('6E', '6e'))}) — ${esc(m.explanation)}</small></li>`).join('')}</ul>`
    : '<p>Aucune erreur en attente.</p>'}
      ` : '<p>Aucune réponse enregistrée pour le moment. Le bilan se remplit à partir de maintenant, au fil des exercices.</p>'}
      ${rows.length && untouched.length ? `<p><small>Pas encore essayé : ${untouched.map((s) => esc(SUBJECTS[s])).join(', ')}.</small></p>` : ''}
      <p><small>Sons d’instruments : FluidR3_GM (CC BY 3.0). Mots anglais : voix de synthèse.</small></p>
      <div style="display:flex; justify-content:space-between; gap:10px;">
        <button type="button" class="btn-ghost" id="report-back">← Retour</button>
        <button type="button" class="btn-primary" id="report-close">Fermer</button>
      </div>
    </div>`;

  root.querySelector('#report-student')?.addEventListener('change', (e) => renderReport(root, { back, close }, e.target.value));
  root.querySelector('#report-back').addEventListener('click', back);
  root.querySelector('#report-close').addEventListener('click', close);
}
