/** Pavé de chiffres pour les réponses numériques. */
const NUMERIC = /^\s*[-−]?\d[\d\s]*([.,]\d+)?\s*$/;

export const isNumericAnswer = (answers) => Array.isArray(answers) && answers.length > 0 && answers.every((a) => NUMERIC.test(String(a)));

export function attachKeypad(input, after) {
  // Sur écran tactile, le clavier du système resterait par-dessus le pavé
  input.inputMode = matchMedia('(pointer: coarse)').matches ? 'none' : 'decimal';
  const pad = document.createElement('div');
  pad.className = 'keypad';
  pad.setAttribute('role', 'group');
  pad.setAttribute('aria-label', 'Pavé de chiffres');
  pad.innerHTML = ['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫', '−']
    .map((k) => `<button type="button" data-key="${k}" aria-label="${k === '⌫' ? 'Effacer' : k === ',' ? 'Virgule' : k === '−' ? 'Signe moins' : k}">${k}</button>`)
    .join('');
  // Le champ garde le curseur quand on touche le pavé
  pad.addEventListener('pointerdown', (e) => e.preventDefault());
  pad.addEventListener('click', (e) => {
    const key = e.target.closest('[data-key]')?.dataset.key;
    if (!key || input.disabled) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    if (key === '⌫') input.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
    else input.setRangeText(key === '−' ? '-' : key, start, end, 'end');
    input.focus({ preventScroll: true });
  });
  after.after(pad);
}
