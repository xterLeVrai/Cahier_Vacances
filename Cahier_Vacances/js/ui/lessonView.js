/** Affichage des leçons, commun aux cahiers et aux ateliers. */
import { escapeHtml } from './notebookDecor.js';
import { FIGURES } from './lessonFigures.js';
import { speakText } from './speech.js';

export function lessonItem(l, { extra = '', listen = true, subject = '' } = {}) {
  return `<details class="lesson"${subject ? ` data-subject="${subject}"` : ''}>
      <summary>${escapeHtml(l.title)}</summary>
      <ul>${l.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      ${FIGURES[l.title] || ''}
      ${extra}
      <p class="lesson-example"><strong>Exemple :</strong> ${escapeHtml(l.example)}</p>
      <p class="lesson-tip"><strong>💡 Astuce :</strong> ${escapeHtml(l.tip)}</p>
      <details class="lesson-check"><summary>🤔 ${escapeHtml(l.question)}</summary><p>✅ ${escapeHtml(l.answer)}</p></details>
      ${listen && window.speechSynthesis ? '<button type="button" class="btn-ghost btn-sm lesson-read">🔊 Écouter</button>' : ''}
    </details>`;
}

export function bindLessonAudio(container) {
  container.querySelectorAll('.lesson-read').forEach((btn) => btn.addEventListener('click', () => {
    // La question de vérification n'est pas lue : la réponse reste à trouver
    const parts = btn.closest('.lesson').querySelectorAll(':scope > summary, :scope > ul li, :scope > p');
    const text = [...parts].map((el) => el.textContent.replace('💡 ', '').trim().replace(/[.]$/, '')).join('. ');
    speakText(text, { subject: btn.closest('[data-subject]')?.dataset.subject });
  }));
}