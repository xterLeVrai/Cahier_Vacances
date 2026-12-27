/** Bilan pour les parents : activité, réussite, erreurs fréquentes, questions signalées. */
import { loadSave } from '../storage/saveManager.js';
import { listFlags, removeFlag } from '../engine/flags.js';
import { escapeHtml as esc } from './notebookDecor.js';

const SUBJECTS = {
  francais: '📖 Français', maths: '🔢 Mathématiques', sciences_hg: '🔬 Sciences', histoire_geo: '🗺️ Histoire-Géographie', anglais: '🇬🇧 Anglais', emc: '🤝 Éducation civique',
  geometrie: '📐 Géométrie', logique: '🧩 Logique et codage', musique: '🎵 Musique', arts: '🎨 Arts', sante: '🍎 Santé et sport', nature: '🌻 Nature et jardin'
};
const GRADES = { ce1: 'CE1', ce2: 'CE2', cm1: 'CM1', cm2: 'CM2', '6e': '6e' };
const MIN_ANSWERS = 5; // en dessous, trop peu de réponses pour juger

const dayKey = (back) => {
  const d = new Date();
  d.setDate(d.getDate() - back);
  return d.toLocaleDateString('fr-CA');
};
const sum = (list, field) => list.reduce((total, v) => total + (v?.[field] || 0), 0);
const pct = (ok, n) => (n ? Math.round((ok / n) * 100) : 0);
const duration = (seconds) => (seconds < 3600 ? `${Math.round(seconds / 60)} min` : `${Math.floor(seconds / 3600)} h ${String(Math.round((seconds % 3600) / 60)).padStart(2, '0')}`);

function activityHtml(days = {}) {
  const last = Array.from({ length: 14 }, (_, i) => dayKey(13 - i)).map((date) => ({ date, n: Number(days[date]?.n) || 0, ok: Number(days[date]?.ok) || 0, s: Number(days[date]?.s) || 0 }));
  const week = last.slice(7);
  const before = last.slice(0, 7);
  const max = Math.max(1, ...last.map((d) => d.n));
  const weekPct = pct(sum(week, 'ok'), sum(week, 'n'));
  const beforePct = pct(sum(before, 'ok'), sum(before, 'n'));
  let trend = '';
  if (sum(week, 'n') >= MIN_ANSWERS && sum(before, 'n') >= MIN_ANSWERS) {
    trend = ` La semaine d’avant : ${sum(before, 'n')} réponses, ${beforePct} % de réussite.`;
  }
  const label = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'numeric' });
  return `
    <h4>Les 14 derniers jours</h4>
    <div class="report-days" role="img" aria-label="Nombre de réponses par jour sur 14 jours">
      ${last.map((d) => `<div title="${label(d.date)} : ${d.n} réponses, ${d.ok} justes"><span style="height:${Math.round((d.n / max) * 100)}%"></span><small>${label(d.date)}</small></div>`).join('')}
    </div>
    <p>Ces 7 derniers jours : <strong>${sum(week, 'n')} réponses</strong>${sum(week, 'n') ? `, ${weekPct} % de réussite, environ ${duration(sum(week, 's'))} sur les questions` : ''}.${trend}</p>`;
}

function starsHtml(progress = {}) {
  const lines = Object.entries(GRADES).map(([grade, label]) => {
    const parts = Object.entries(progress[grade] || {}).map(([subject, levels]) => {
      const stars = Object.values(levels || {}).reduce((total, l) => total + (l.bestStars || 0), 0);
      return stars ? `${esc(SUBJECTS[subject] || subject)} ${stars}/9` : '';
    }).filter(Boolean);
    return parts.length ? `<li><strong>${label}</strong> : ${parts.join(' · ')}</li>` : '';
  }).join('');
  return lines ? `<h4>Étoiles des cahiers</h4><ul class="report-errors">${lines}</ul>` : '';
}

// Un texte à trous sans sa phrase ne dit rien : on la reprend
function fullQuestion(m) {
  try {
    const d = JSON.parse(m.data);
    if (d.promptBefore || d.promptAfter) return `${m.question} ${d.promptBefore || ''} … ${d.promptAfter || ''}`;
  } catch { /* ancienne erreur sans détail */ }
  return m.question;
}

function flagsHtml() {
  const flags = listFlags();
  if (!flags.length) return '';
  return `
    <h4>Questions signalées (${flags.length})</h4>
    <ul class="report-errors">${flags.map((f, i) => `<li>${esc(f.question)}<small>${esc(GRADES[f.grade] || f.grade)} · ${esc(SUBJECTS[f.subject] || f.subject)}${f.answer ? ` · réponse attendue : ${esc(f.answer)}` : ''} · signalée le ${esc(f.date)}${f.explanation ? ` — ${esc(f.explanation)}` : ''}</small>
      <button type="button" class="btn-ghost btn-sm no-print" data-unflag="${i}">Retirer</button></li>`).join('')}</ul>
    <button type="button" class="btn-secondary btn-sm no-print" data-copy-flags>📋 Copier la liste</button>`;
}

export function renderReport(root, { back, close }, studentId) {
  const state = loadSave();
  const id = studentId || state.activeStudentId;
  const student = state.students.find((s) => s.id === id) || state.students[0];
  const active = student.id === state.activeStudentId;
  const stats = (active ? state.stats : student.stats) || {};
  const progress = (active ? state.progress : student.progress) || {};
  const rows = Object.entries(stats.bySubject || {})
    .filter(([, v]) => v.total)
    .map(([subject, v]) => ({ subject, ...v, pct: pct(v.ok, v.total) }))
    .sort((a, b) => a.pct - b.pct);
  const judged = rows.filter((r) => r.total >= MIN_ANSWERS);
  const weak = judged.filter((r) => r.pct < 70);
  const strong = judged.filter((r) => r.pct >= 80);
  const mistakes = [...(stats.mistakes || [])].sort((a, b) => b.count - a.count).slice(0, 8);
  const dueNow = (stats.mistakes || []).filter((m) => !m.due || m.due <= dayKey(0)).length;
  const untouched = Object.keys(SUBJECTS).filter((s) => !rows.some((r) => r.subject === s));
  const names = (list) => list.map((r) => esc(SUBJECTS[r.subject] || r.subject)).join(', ');
  const total = rows.reduce((n, r) => n + r.total, 0);
  const good = rows.reduce((n, r) => n + r.ok, 0);

  root.innerHTML = `
    <div class="modal-card report-card">
      <h3>📊 Bilan de ${esc(student.name)}</h3>
      <p class="print-only">Cap sur la Rentrée ! · édité le ${new Date().toLocaleDateString('fr-FR')}</p>
      ${state.students.length > 1 ? `<label class="no-print">Élève : <select id="report-student">${state.students.map((s) => `<option value="${esc(s.id)}" ${s.id === student.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>` : ''}
      ${rows.length ? `
        <div class="report-totals">
          <div><strong>${total}</strong><small>réponses</small></div>
          <div><strong>${pct(good, total)} %</strong><small>de réussite</small></div>
          <div><strong>${(active ? state.stars : student.stars) || 0}</strong><small>étoiles</small></div>
          <div><strong>${dueNow}</strong><small>à revoir aujourd’hui</small></div>
        </div>
        ${activityHtml(stats.days)}
        <p><strong>À retravailler :</strong> ${weak.length ? names(weak) : judged.length ? 'rien d’urgent, toutes les matières évaluées sont à 70 % ou plus.' : 'pas encore assez de réponses pour le dire.'}</p>
        ${strong.length ? `<p><strong>Points forts :</strong> ${names(strong)}</p>` : ''}
        <div>${rows.map((r) => `
          <div class="report-row">
            <span>${esc(SUBJECTS[r.subject] || r.subject)}</span>
            <div class="report-bar ${r.pct < 50 ? 'is-low' : r.pct < 70 ? 'is-mid' : ''}"><span style="width:${r.pct}%"></span></div>
            <small>${r.ok}/${r.total} (${r.pct} %)</small>
          </div>`).join('')}</div>
        ${starsHtml(progress)}
        <h4>Erreurs fréquentes</h4>
        ${mistakes.length
    ? `<ul class="report-errors">${mistakes.map((m) => `<li>${m.count > 1 ? `<strong>${m.count} fois</strong> · ` : ''}${esc(fullQuestion(m))}<small>${esc(SUBJECTS[m.subjectId] || m.subjectId)} (${esc(GRADES[m.grade] || m.grade)}) — ${esc(m.explanation)}</small></li>`).join('')}</ul>`
    : '<p>Aucune erreur en attente.</p>'}
      ` : '<p>Aucune réponse enregistrée pour le moment. Le bilan se remplit au fil des exercices.</p>'}
      ${rows.length && untouched.length ? `<p><small>Pas encore essayé : ${untouched.map((s) => esc(SUBJECTS[s])).join(', ')}.</small></p>` : ''}
      ${flagsHtml()}
      <p><small>Sons d’instruments : FluidR3_GM (CC BY 3.0). Mots anglais : voix de synthèse.</small></p>
      <div class="report-actions no-print">
        <button type="button" class="btn-ghost" id="report-back">← Retour</button>
        <button type="button" class="btn-secondary" id="report-print">🖨️ Imprimer</button>
        <button type="button" class="btn-primary" id="report-close">Fermer</button>
      </div>
    </div>`;

  const redraw = (next = student.id) => renderReport(root, { back, close }, next);
  root.querySelector('#report-student')?.addEventListener('change', (e) => redraw(e.target.value));
  root.querySelectorAll('[data-unflag]').forEach((b) => b.addEventListener('click', () => {
    removeFlag(Number(b.dataset.unflag));
    redraw();
  }));
  root.querySelector('[data-copy-flags]')?.addEventListener('click', (e) => {
    const lines = listFlags().map((f) => `[${GRADES[f.grade] || f.grade} · ${f.subject}] ${f.question} → ${f.answer || f.explanation}`).join('\n');
    navigator.clipboard?.writeText(lines).then(() => { e.target.textContent = '✓ Copié'; }, () => { e.target.textContent = 'Copie impossible'; });
  });
  root.querySelector('#report-print').addEventListener('click', () => window.print());
  root.querySelector('#report-back').addEventListener('click', back);
  root.querySelector('#report-close').addEventListener('click', close);
}
