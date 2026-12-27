/** Brouillon : une ardoise pour poser ses calculs au doigt ou à la souris. */
export function attachSlate(row) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn-secondary btn-sm';
  button.textContent = '✏️ Brouillon';
  button.setAttribute('aria-expanded', 'false');

  const panel = document.createElement('div');
  panel.className = 'slate';
  panel.hidden = true;
  panel.innerHTML = `
    <canvas width="900" height="420" aria-label="Ardoise de brouillon : dessine avec le doigt ou la souris"></canvas>
    <div class="slate-actions">
      <button type="button" class="btn-ghost btn-sm" data-clear>🧽 Effacer</button>
      <button type="button" class="btn-ghost btn-sm" data-shut>Fermer</button>
    </div>`;

  const canvas = panel.querySelector('canvas');
  const ink = canvas.getContext('2d');
  let last = null;
  const point = (e) => {
    const box = canvas.getBoundingClientRect();
    return [((e.clientX - box.left) * canvas.width) / box.width, ((e.clientY - box.top) * canvas.height) / box.height];
  };
  const draw = (to) => {
    ink.lineWidth = 4;
    ink.lineCap = 'round';
    ink.strokeStyle = '#23304a';
    ink.beginPath();
    ink.moveTo(...last);
    ink.lineTo(...to);
    ink.stroke();
    last = to;
  };
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    last = point(e);
    draw([last[0] + 0.1, last[1]]);
  });
  canvas.addEventListener('pointermove', (e) => { if (last) draw(point(e)); });
  ['pointerup', 'pointercancel'].forEach((name) => canvas.addEventListener(name, () => { last = null; }));

  const toggle = (open) => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open) panel.scrollIntoView({ block: 'nearest' });
  };
  button.addEventListener('click', () => toggle(panel.hidden));
  panel.querySelector('[data-shut]').addEventListener('click', () => toggle(false));
  panel.querySelector('[data-clear]').addEventListener('click', () => ink.clearRect(0, 0, canvas.width, canvas.height));

  row.querySelector('#btn-hint').after(button);
  row.after(panel);
}
