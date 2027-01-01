/** Robot à programmer, lumières, piano, mélange de couleurs et coloriage. */
import { sfx } from './soundManager.js';
import { burst } from './fx.js';
import { playNotes } from './music.js';

const text = (t) => `<p class="exercise-instructions">${t}</p>`;
const center = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
function button(zone, label, onClick) {
  zone.innerHTML = `<button type="button" class="btn-primary" data-go>${label}</button>`;
  zone.firstElementChild.addEventListener('click', () => onClick(zone.firstElementChild));
}

const MOVES = { U: [-1, 0, '⬆️'], D: [1, 0, '⬇️'], L: [0, -1, '⬅️'], R: [0, 1, '➡️'] };

function program({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const n = exo.size;
  const has = (list, r, c) => list.some((p) => p[0] === r && p[1] === c);
  let blocks = [];
  let running = false;
  let tries = 3;
  zone.innerHTML = `${text(`Ajoute des flèches, puis lance le programme.${exo.repeat ? ` Tu as ${exo.maxBlocks} cases : « Répéter » multiplie la dernière flèche.` : ''} <strong data-tries>3 essais</strong>`)}
    <div class="robot-grid" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => {
      const r = Math.floor(i / n);
      const c = i % n;
      return `<span class="tile" data-cell="${r},${c}">${has(exo.walls, r, c) ? '🌳' : has(exo.stars, r, c) ? '⭐' : r === exo.goal[0] && c === exo.goal[1] ? '🏠' : ''}</span>`;
    }).join('')}<span class="robot-hero">🤖</span></div>
    <div class="program" aria-live="polite"></div>
    <div class="program-pad">${Object.entries(MOVES).map(([k, v]) => `<button type="button" class="btn-secondary" data-move="${k}" aria-label="Flèche ${k}">${v[2]}</button>`).join('')}
      ${exo.repeat ? '<button type="button" class="btn-secondary" data-repeat>🔁 Répéter</button>' : ''}
      <button type="button" class="btn-secondary" data-undo>⌫ Effacer</button></div>`;
  const hero = zone.querySelector('.robot-hero');
  const place = ([r, c]) => { hero.style.transform = `translate(${c * 100}%, ${r * 100}%)`; };
  const draw = (active = -1) => {
    zone.querySelector('.program').innerHTML = blocks.length
      ? blocks.map((b, i) => `<span class="${i === active ? 'is-active' : ''}">${MOVES[b.k][2]}${b.times > 1 ? `×${b.times}` : ''}</span>`).join('')
      : '<em>Ton programme apparaît ici</em>';
  };
  const edit = (fn) => () => {
    if (running || isAnswered()) return;
    fn();
    sfx('step');
    draw();
  };
  place(exo.start);
  draw();
  zone.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', edit(() => {
    if (blocks.length < exo.maxBlocks) blocks.push({ k: b.dataset.move, times: 1 });
  })));
  zone.querySelector('[data-repeat]')?.addEventListener('click', edit(() => {
    const last = blocks.at(-1);
    if (last) last.times = last.times >= 4 ? 1 : last.times + 1;
  }));
  zone.querySelector('[data-undo]').addEventListener('click', edit(() => blocks.pop()));
  button(actionZone, '▶ Lancer le programme', (btn) => {
    if (!blocks.length || running) return;
    running = true;
    btn.disabled = true;
    hero.classList.remove('is-bump');
    let [r, c] = exo.start;
    const stars = new Set(exo.stars.map(String));
    const steps = blocks.flatMap((b, i) => Array(b.times).fill([b.k, i]));
    let i = 0;
    const fail = () => {
      tries--;
      zone.querySelector('[data-tries]').textContent = `${tries} essai${tries > 1 ? 's' : ''}`;
      sfx('wrong');
      const over = !tries;
      if (over) showFeedback(false);
      setTimeout(() => {
        if (!over) {
          running = false;
          btn.disabled = false;
        }
        hero.classList.remove('is-bump');
        place(exo.start);
        zone.querySelectorAll('.tile').forEach((t) => { if (has(exo.stars, ...t.dataset.cell.split(',').map(Number))) t.textContent = '⭐'; });
        draw();
      }, 900);
    };
    const next = () => {
      if (!hero.isConnected) return;
      if (!stars.size && r === exo.goal[0] && c === exo.goal[1]) {
        burst(...center(hero), { count: 40, power: 9 });
        return showFeedback(true);
      }
      if (i >= steps.length) return fail();
      const [k, block] = steps[i++];
      draw(block);
      const nr = r + MOVES[k][0];
      const nc = c + MOVES[k][1];
      if (nr < 0 || nc < 0 || nr >= n || nc >= n || has(exo.walls, nr, nc)) {
        hero.classList.add('is-bump');
        return fail();
      }
      [r, c] = [nr, nc];
      place([r, c]);
      sfx('step');
      if (stars.delete(`${r},${c}`)) {
        zone.querySelector(`[data-cell="${r},${c}"]`).textContent = '';
        sfx('coin');
      }
      setTimeout(next, 360);
    };
    next();
  });
}

function lights({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const toggle = (board, i) => [i, i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].forEach((j) => { if (j >= 0 && j < 9) board[j] = !board[j]; });
  const initial = Array(9).fill(false);
  exo.presses.forEach((i) => toggle(initial, i));
  let board = [...initial];
  let moves = 0;
  zone.innerHTML = `${text(`Toucher une lampe change la lampe et ses voisines. Solution possible en ${exo.presses.length} coup${exo.presses.length > 1 ? 's' : ''}. <span data-moves></span>`)}
    <div class="lights">${board.map((_, i) => `<button type="button" data-lamp="${i}" aria-label="Lampe ${i + 1}">💡</button>`).join('')}</div>`;
  const lamps = [...zone.querySelectorAll('[data-lamp]')];
  const draw = () => {
    lamps.forEach((l, i) => l.classList.toggle('is-on', board[i]));
    zone.querySelector('[data-moves]').textContent = `Tes clics : ${moves}`;
  };
  lamps.forEach((l, i) => l.addEventListener('click', () => {
    if (isAnswered()) return;
    toggle(board, i);
    moves++;
    sfx('pick');
    draw();
    if (board.every((v) => !v)) {
      burst(...center(l), { count: 40, power: 9 });
      showFeedback(true);
    }
  }));
  actionZone.innerHTML = '<div class="exercise-actions"><button type="button" class="btn-secondary btn-sm" data-reset>↺ Recommencer</button><button type="button" class="btn-ghost btn-sm" data-give>Je passe</button></div>';
  actionZone.querySelector('[data-reset]').addEventListener('click', () => {
    board = [...initial];
    moves = 0;
    draw();
  });
  actionZone.querySelector('[data-give]').addEventListener('click', () => showFeedback(false));
  draw();
}

const NAMES = { C4: 'do', D4: 'ré', E4: 'mi', F4: 'fa', G4: 'sol', A4: 'la', B4: 'si', C5: 'do' };

function piano({ exo, zone, actionZone, showFeedback, isAnswered }) {
  let pos = 0;
  let tries = 3;
  let demo = false;
  zone.innerHTML = `${text('<span data-msg>Touche « Écouter », puis rejoue les notes.</span>')}
    <div class="piano">${exo.keys.map((k, i) => `<button type="button" data-note="${k}" style="--hue:${i * 40}">${NAMES[k]}</button>`).join('')}</div>`;
  const msg = (t) => { zone.querySelector('[data-msg]').textContent = t; };
  const flash = (k) => {
    const el = zone.querySelector(`[data-note="${k}"]`);
    el?.classList.add('is-down');
    setTimeout(() => el?.classList.remove('is-down'), 320);
  };
  zone.querySelectorAll('[data-note]').forEach((b) => b.addEventListener('click', () => {
    if (demo || isAnswered()) return;
    const k = b.dataset.note;
    playNotes([[k, 0, 0.4]], 'piano');
    flash(k);
    if (k !== exo.seq[pos]) {
      pos = 0;
      tries--;
      if (!tries) return showFeedback(false);
      return msg(`Pas tout à fait… réécoute. Encore ${tries} essai${tries > 1 ? 's' : ''}.`);
    }
    pos++;
    msg(`${'🎵'.repeat(pos)}${'▫️'.repeat(exo.seq.length - pos)}`);
    if (pos === exo.seq.length) {
      burst(...center(b), { count: 40, power: 9 });
      showFeedback(true);
    }
  }));
  button(actionZone, '🔊 Écouter', (btn) => {
    if (demo) return;
    demo = true;
    btn.disabled = true;
    pos = 0;
    playNotes(exo.seq.map((k, i) => [k, i * 0.6, 0.45]), 'piano');
    if (exo.light) exo.seq.forEach((k, i) => setTimeout(() => flash(k), 80 + i * 600));
    setTimeout(() => {
      demo = false;
      btn.disabled = false;
      msg('À toi de jouer.');
    }, exo.seq.length * 600 + 200);
  });
}

const POTS = { rouge: '#e5484d', jaune: '#f7d038', bleu: '#3b6fd4', blanc: '#ffffff', noir: '#222222' };

function mix({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const chosen = new Set();
  zone.innerHTML = `${text('Touche les pots à verser dans le bol (touche à nouveau pour en retirer un).')}
    <div class="mix-row"><div class="mix-target"><small>Modèle</small><span style="background:${exo.hex}"></span></div>
    <div class="mix-target"><small>Mon bol</small><span class="mix-bowl"></span></div></div>
    <div class="mix-pots">${Object.entries(POTS).map(([name, c]) => `<button type="button" data-pot="${name}" style="--pot:${c}"><i></i>${name}</button>`).join('')}</div>`;
  const bowl = zone.querySelector('.mix-bowl');
  const draw = () => {
    // Le bol montre les pots versés ; la couleur obtenue apparaît à la validation
    const colors = [...chosen].map((n) => POTS[n]);
    bowl.style.background = colors.length ? `conic-gradient(${colors.map((c, i) => `${c} ${(i * 100) / colors.length}% ${((i + 1) * 100) / colors.length}%`).join(',')})` : '';
    zone.querySelectorAll('[data-pot]').forEach((b) => b.classList.toggle('is-picked', chosen.has(b.dataset.pot)));
  };
  zone.querySelectorAll('[data-pot]').forEach((b) => b.addEventListener('click', () => {
    if (isAnswered()) return;
    const name = b.dataset.pot;
    if (!chosen.delete(name)) chosen.add(name);
    sfx('drop');
    draw();
  }));
  button(actionZone, '🥄 Mélanger', (btn) => {
    if (!chosen.size) return;
    btn.disabled = true;
    const ok = chosen.size === exo.mix.length && exo.mix.every((m) => chosen.has(m));
    bowl.classList.add('is-stirring');
    sfx('whoosh');
    setTimeout(() => {
      if (ok) bowl.style.background = exo.hex;
      showFeedback(ok);
    }, 900);
  });
}

function pixel({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const cells = Array(exo.n * exo.n).fill(0);
  let brush = 1;
  const grid = (values, cls) => `<div class="pixel-grid ${cls}" style="--n:${exo.n}">${values.map((v, i) => `<button type="button" data-i="${i}" style="background:${exo.palette[v]}" ${cls ? 'disabled' : ''} aria-label="Case ${i + 1}"></button>`).join('')}</div>`;
  zone.innerHTML = `${text('Choisis une couleur, puis touche (ou glisse) les cases.')}
    <div class="pixel-row">${grid(exo.model, 'is-model')}${grid(cells, '')}</div>
    <div class="pixel-palette">${exo.palette.map((c, i) => `<button type="button" data-brush="${i}" style="background:${c}" class="${i === brush ? 'is-picked' : ''}" aria-label="Couleur ${i + 1}"></button>`).join('')}</div>`;
  const board = zone.querySelector('.pixel-grid:not(.is-model)');
  const paint = (el) => {
    if (isAnswered() || !el?.dataset.i || el.parentElement !== board) return;
    const i = Number(el.dataset.i);
    if (cells[i] === brush) return;
    cells[i] = brush;
    el.style.background = exo.palette[brush];
    sfx('tick');
  };
  board.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.target.releasePointerCapture?.(e.pointerId);
    paint(e.target);
  });
  board.addEventListener('pointermove', (e) => { if (e.buttons) paint(document.elementFromPoint(e.clientX, e.clientY)); });
  board.addEventListener('click', (e) => paint(e.target));
  zone.querySelectorAll('[data-brush]').forEach((b) => b.addEventListener('click', () => {
    brush = Number(b.dataset.brush);
    zone.querySelectorAll('[data-brush]').forEach((x) => x.classList.toggle('is-picked', x === b));
  }));
  button(actionZone, 'Valider mon dessin', (btn) => {
    btn.disabled = true;
    showFeedback(cells.every((v, i) => v === exo.model[i]));
  });
}

export const NEW_GAMES = { program, lights, piano, mix, pixel };
export const NEW_GAME_LABELS = { program: '🤖 Programmation', lights: '💡 Énigme', piano: '🎹 Rejoue la mélodie', mix: '🎨 Mélange des couleurs', pixel: '🖌️ Coloriage à reproduire' };
