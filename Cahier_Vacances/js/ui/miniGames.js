import { isCalm } from './accessState.js';
/** Jeux à la souris et au doigt. Chaque jeu appelle showFeedback(juste ?). */
import { escapeHtml as esc } from './notebookDecor.js';
import { sfx } from './soundManager.js';
import { burst } from './fx.js';
import { MANIP_GAMES, MANIP_LABELS } from './manipGames.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const centerOf = (el) => {
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
};
const euro = (c) => (c >= 100 ? `${(c / 100).toLocaleString('fr-FR', { minimumFractionDigits: c % 100 ? 2 : 0 })} €` : `${c} c`);

function validateButton(actionZone, label, onClick) {
  actionZone.innerHTML = `<button type="button" class="btn-primary" data-validate>${label}</button>`;
  const btn = actionZone.querySelector('[data-validate]');
  btn.addEventListener('click', () => onClick(btn));
  return btn;
}

const instructions = (t) => `<p class="exercise-instructions">${esc(t)}</p>`;

/* ---------- Bulles, ballons et poissons ---------- */
function bubbles({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const skin = exo.skin || 'bubble';
  const items = shuffle(exo.items);
  const goods = items.filter((i) => i.ok).length;
  const verb = skin === 'balloon' ? 'Fais éclater' : skin === 'fish' ? 'Pêche' : 'Éclate';
  const thing = skin === 'balloon' ? 'ballon' : skin === 'fish' ? 'poisson' : 'bulle';
  const feminine = thing === 'bulle';
  zone.innerHTML = `
    ${instructions(goods > 1 ? `${verb} ${feminine ? 'toutes les' : 'tous les'} ${goods} ${feminine ? 'bonnes' : 'bons'} ${thing}s !` : `${verb} ${feminine ? 'la bonne' : 'le bon'} ${thing} !`)}
    <div class="arena arena-${skin} no-fx"></div>`;
  actionZone.innerHTML = '';
  const arena = zone.querySelector('.arena');
  const W = arena.clientWidth || 600;
  // Arène étroite (téléphone) : colonnes selon la largeur, et rien ne bouge pour éviter les chevauchements
  const narrow = W < 480;
  const cols = Math.min(Math.ceil(Math.sqrt(items.length * 1.7)), Math.max(2, Math.floor(W / 100)));
  const rows = Math.ceil(items.length / cols);
  if (narrow) arena.style.height = `${Math.max(arena.clientHeight, rows * 100)}px`;
  const H = arena.clientHeight || 320;
  const still = narrow || isCalm();
  const balls = items.map((item, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `floater floater-${skin}`;
    el.style.setProperty('--hue', `${(i * 67 + 10) % 360}`);
    el.innerHTML = `<span>${esc(item.t)}</span>`;
    arena.appendChild(el);
    const size = Math.max(el.offsetWidth, el.offsetHeight);
    return { el, item, size, x: ((i % cols) + 0.5) * ((W - (narrow && skin === 'fish' ? 16 : 0)) / cols) - size / 2, y: (Math.floor(i / cols) + 0.5) * (H / rows) - size / 2, vx: still ? 0 : rnd(-0.5, 0.5), vy: still ? 0 : rnd(-0.4, 0.4), dead: false };
  });
  let found = 0;
  let done = false;
  const tick = () => {
    if (!arena.isConnected) return;
    const w = arena.clientWidth;
    const h = arena.clientHeight;
    for (const b of balls) {
      if (b.dead) continue;
      if (!done) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0 || b.x > w - b.el.offsetWidth) { b.vx *= -1; b.x = Math.max(0, Math.min(b.x, w - b.el.offsetWidth)); }
        if (b.y < 0 || b.y > h - b.el.offsetHeight) { b.vy *= -1; b.y = Math.max(0, Math.min(b.y, h - b.el.offsetHeight)); }
      }
      if (skin === 'fish') b.el.classList.toggle('is-back', b.vx > 0);
      b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
    }
    requestAnimationFrame(tick);
  };
  const finish = (ok) => {
    done = true;
    balls.forEach((b) => {
      b.el.disabled = true;
      if (b.item.ok && !b.dead) b.el.classList.add('is-correct');
    });
    showFeedback(ok);
  };
  balls.forEach((b) => {
    b.el.addEventListener('pointerdown', (e) => e.preventDefault());
    b.el.addEventListener('click', () => {
      if (done || isAnswered()) return;
      const [x, y] = centerOf(b.el);
      if (b.item.ok) {
        sfx('pop');
        burst(x, y, { shape: 'dot', count: 22, power: 6 });
        b.dead = true;
        b.el.classList.add('is-popped');
        if (++found === goods) finish(true);
      } else {
        b.el.classList.add('is-wrong');
        finish(false);
      }
    });
  });
  tick();
}

/* ---------- Memory ---------- */
function memory({ exo, zone, actionZone, showFeedback }) {
  const cards = shuffle(exo.pairs.flatMap((p, i) => [{ pair: i, t: p.left }, { pair: i, t: p.right }]));
  zone.innerHTML = `${instructions('Retourne les cartes deux par deux pour retrouver les paires.')}
    <div class="memory-grid">${cards.map((c, i) => `
      <button type="button" class="memory-card" data-i="${i}" aria-label="Carte cachée">
        <span class="memory-inner"><span class="memory-back">🦊</span><span class="memory-front">${esc(c.t)}</span></span>
      </button>`).join('')}</div>
    <p class="memory-count" aria-live="polite"></p>`;
  actionZone.innerHTML = '';
  const els = [...zone.querySelectorAll('.memory-card')];
  let open = [];
  let found = 0;
  let tries = 0;
  els.forEach((el, i) => el.addEventListener('click', () => {
    if (open.length === 2 || el.classList.contains('is-open')) return;
    el.classList.add('is-open');
    el.setAttribute('aria-label', cards[i].t);
    sfx('flip');
    open.push(i);
    if (open.length < 2) return;
    tries++;
    zone.querySelector('.memory-count').textContent = `Essais : ${tries}`;
    const [a, b] = open;
    if (cards[a].pair === cards[b].pair) {
      found++;
      setTimeout(() => {
        sfx('star', found % 4);
        [a, b].forEach((k) => { els[k].classList.add('is-found'); burst(...centerOf(els[k]), { count: 12, power: 5 }); });
        open = [];
        if (found === exo.pairs.length) showFeedback(true);
      }, 320);
    } else {
      setTimeout(() => {
        [a, b].forEach((k) => { els[k].classList.remove('is-open'); els[k].setAttribute('aria-label', 'Carte cachée'); });
        open = [];
      }, 1100);
    }
  }));
}

/* ---------- Horloge à régler ---------- */
function clock({ exo, zone, actionZone, showFeedback, isAnswered }) {
  let h = exo.h === 9 ? 3 : 9;
  let m = 0;
  const numbers = Array.from({ length: 12 }, (_, i) => {
    const a = ((i + 1) * Math.PI) / 6;
    return `<text x="${120 + Math.sin(a) * 84}" y="${120 - Math.cos(a) * 84 + 7}">${i + 1}</text>`;
  }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => `<line x1="120" y1="14" x2="120" y2="${i % 5 ? 19 : 24}" transform="rotate(${i * 6} 120 120)"/>`).join('');
  zone.innerHTML = `${instructions('Fais tourner les aiguilles : la petite (rouge) pour les heures, la grande (bleue) pour les minutes.')}
    <div class="clock-wrap no-fx"><svg class="clock" viewBox="0 0 240 240" tabindex="0" role="group" aria-label="Horloge à régler : flèches gauche et droite pour les minutes, haut et bas pour les heures">
      <circle cx="120" cy="120" r="112" class="clock-face"/><g class="clock-ticks">${ticks}</g><g class="clock-numbers">${numbers}</g>
      <g class="hand hand-h" data-hand="h"><line x1="120" y1="132" x2="120" y2="68"/><circle cx="120" cy="68" r="11"/></g>
      <g class="hand hand-m" data-hand="m"><line x1="120" y1="136" x2="120" y2="32"/><circle cx="120" cy="32" r="11"/></g>
      <circle cx="120" cy="120" r="8" class="clock-pin"/>
    </svg></div>`;
  const svg = zone.querySelector('svg');
  const draw = () => {
    svg.querySelector('.hand-h').setAttribute('transform', `rotate(${(h % 12) * 30 + m * 0.5} 120 120)`);
    svg.querySelector('.hand-m').setAttribute('transform', `rotate(${m * 6} 120 120)`);
  };
  let drag = null;
  const move = (e) => {
    if (!drag || isAnswered()) return;
    const r = svg.getBoundingClientRect();
    const a = (Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180) / Math.PI;
    const deg = (a + 360) % 360;
    const before = `${h}:${m}`;
    if (drag === 'm') m = (Math.round(deg / 30) * 5) % 60;
    else h = Math.round((deg - m * 0.5) / 30 + 12) % 12 || 12;
    if (before !== `${h}:${m}`) sfx('tick');
    draw();
  };
  svg.addEventListener('pointerdown', (e) => {
    const hand = e.target.closest('[data-hand]');
    if (hand) drag = hand.dataset.hand;
    else {
      const r = svg.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / (r.width / 2);
      drag = dist < 0.6 ? 'h' : 'm';
    }
    svg.setPointerCapture(e.pointerId);
    move(e);
  });
  svg.addEventListener('pointermove', move);
  svg.addEventListener('pointerup', () => { drag = null; });
  svg.addEventListener('keydown', (e) => {
    const change = { ArrowRight: [0, 5], ArrowLeft: [0, -5], ArrowUp: [1, 0], ArrowDown: [-1, 0] }[e.key];
    if (!change || isAnswered()) return;
    e.preventDefault();
    h = ((h + change[0] + 11) % 12) + 1;
    m = (m + change[1] + 60) % 60;
    sfx('tick');
    draw();
    svg.setAttribute('aria-label', `Horloge réglée sur ${h} heures ${m} minutes`);
  });
  draw();
  validateButton(actionZone, 'Valider l’heure', (btn) => {
    btn.disabled = true;
    const ok = h % 12 === exo.h % 12 && m === exo.m;
    if (!ok) {
      const ghost = (deg, length) => `<line class="hand-answer" x1="120" y1="120" x2="120" y2="${120 - length}" transform="rotate(${deg} 120 120)"/>`;
      svg.insertAdjacentHTML('beforeend', ghost((exo.h % 12) * 30 + exo.m * 0.5, 52) + ghost(exo.m * 6, 88));
    }
    showFeedback(ok, ok ? '' : `Tu avais réglé ${h} h ${String(m).padStart(2, '0')}. Les pointillés verts montrent la bonne position.`);
  });
}

/* ---------- Porte-monnaie ---------- */
function money({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const purse = [];
  zone.innerHTML = `${instructions('Fais glisser (ou touche) les pièces et les billets vers la tirelire. Touche une pièce dans la tirelire pour la reprendre.')}
    <div class="coin-shelf">${exo.coins.map((c) => `<button type="button" class="coin ${c >= 500 ? 'coin-note' : c >= 100 ? 'coin-gold' : 'coin-copper'}" data-coin="${c}">${euro(c)}</button>`).join('')}</div>
    <div class="purse" data-drop="purse"><span class="purse-icon">🐷</span><div class="purse-coins"></div><strong class="purse-total">0 €</strong></div>`;
  const box = zone.querySelector('.purse-coins');
  const draw = () => {
    box.innerHTML = purse.map((c, i) => `<button type="button" class="coin coin-small ${c >= 500 ? 'coin-note' : c >= 100 ? 'coin-gold' : 'coin-copper'}" data-out="${i}">${euro(c)}</button>`).join('');
    zone.querySelector('.purse-total').textContent = euro(purse.reduce((a, b) => a + b, 0) || 0).replace(/^0 c$/, '0 €');
    box.querySelectorAll('[data-out]').forEach((b) => b.addEventListener('click', () => {
      if (isAnswered()) return;
      purse.splice(Number(b.dataset.out), 1);
      sfx('drop');
      draw();
    }));
  };
  zone.querySelectorAll('[data-coin]').forEach((b) => b.addEventListener('click', () => {
    if (isAnswered() || purse.length >= 30) return;
    purse.push(Number(b.dataset.coin));
    sfx('coin');
    draw();
  }));
  validateButton(actionZone, 'Payer !', (btn) => {
    btn.disabled = true;
    showFeedback(purse.reduce((a, b) => a + b, 0) === exo.target);
  });
}

/* ---------- Pizza des fractions ---------- */
function pizza({ exo, zone, actionZone, showFeedback, isAnswered }) {
  // Quand la fraction demande une équivalence, la pizza est déjà coupée
  const canCut = exo.slices === exo.den;
  let n = canCut ? (exo.den === 5 ? 4 : 5) : exo.slices;
  const on = new Set();
  const point = (i, r) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [120 + Math.cos(a) * r, 120 + Math.sin(a) * r];
  };
  zone.innerHTML = `${instructions(canCut ? 'Choisis en combien de parts égales couper la pizza, puis touche les parts à garnir.' : 'Touche les parts pour les garnir (tu peux aussi glisser).')}
    ${canCut ? '<div class="pizza-cut"><button type="button" class="btn-secondary" data-cut="-1" aria-label="Une part de moins">−</button><strong></strong><button type="button" class="btn-secondary" data-cut="1" aria-label="Une part de plus">+</button></div>' : ''}
    <div class="pizza-wrap no-fx"><svg class="pizza" viewBox="0 0 240 240"></svg></div><p class="pizza-count" aria-live="polite"></p>`;
  const svg = zone.querySelector('.pizza');
  let painting = null;
  const stop = () => { painting = null; };
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
  svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') stop(); });
  const count = () => { zone.querySelector('.pizza-count').textContent = `${on.size} part${on.size > 1 ? 's' : ''} garnie${on.size > 1 ? 's' : ''} sur ${n}`; };
  const set = (g, value) => {
    const i = Number(g.dataset.slice);
    if (value === on.has(i) || isAnswered()) return;
    value ? on.add(i) : on.delete(i);
    g.classList.toggle('is-on', value);
    sfx(value ? 'pick' : 'drop');
    count();
  };
  const draw = () => {
    svg.innerHTML = '<circle cx="120" cy="120" r="114" class="pizza-plate"/>' + Array.from({ length: n }, (_, i) => `<g class="slice ${on.has(i) ? 'is-on' : ''}" data-slice="${i}" tabindex="0" role="button" aria-label="Part ${i + 1}">
      <path d="M120 120 L${point(i, 100).join(' ')} A100 100 0 0 1 ${point(i + 1, 100).join(' ')} Z"/>
      <circle class="topping" cx="${point(i + 0.5, 70)[0]}" cy="${point(i + 0.5, 70)[1]}" r="10"/>
      <circle class="topping topping-2" cx="${point(i + 0.5, 42)[0]}" cy="${point(i + 0.5, 42)[1]}" r="6"/></g>`).join('');
    svg.querySelectorAll('.slice').forEach((g) => {
      g.addEventListener('pointerdown', (e) => {
        painting = !on.has(Number(g.dataset.slice));
        set(g, painting);
        e.target.releasePointerCapture?.(e.pointerId);
      });
      g.addEventListener('mousedown', (e) => e.preventDefault());
      g.addEventListener('pointerenter', (e) => { if (painting !== null && e.buttons) set(g, painting); });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(g, !on.has(Number(g.dataset.slice))); }
      });
    });
    if (canCut) zone.querySelector('.pizza-cut strong').textContent = `${n} parts`;
    count();
  };
  zone.querySelectorAll('[data-cut]').forEach((btn) => btn.addEventListener('click', () => {
    if (isAnswered()) return;
    const next = Math.max(2, Math.min(12, n + Number(btn.dataset.cut)));
    if (next === n) return;
    n = next;
    on.clear();
    sfx('tick');
    draw();
  }));
  draw();
  validateButton(actionZone, 'Servir la pizza 🍕', (btn) => {
    btn.disabled = true;
    const ok = on.size * exo.den === exo.num * n;
    const note = ok ? '' : `Tu avais garni ${on.size} part${on.size > 1 ? 's' : ''} sur ${n}. La pizza montre maintenant la bonne réponse.`;
    zone.querySelectorAll('[data-cut]').forEach((b) => (b.disabled = true));
    showFeedback(ok, note);
    if (!ok) {
      n = exo.slices;
      on.clear();
      for (let i = 0; i < (exo.num * n) / exo.den; i++) on.add(i);
      draw();
    }
  });
}

/* ---------- Droite graduée ---------- */
function numberline({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const { min, max, step, labelEvery, target } = exo;
  const count = Math.round((max - min) / step);
  const fmt = (v) => (Math.round(v * 1000) / 1000).toLocaleString('fr-FR');
  let pos = 0;
  zone.innerHTML = `${instructions('Fais glisser le renard jusqu’au bon endroit sur la droite.')}
    <div class="line-wrap no-fx"><div class="numline" tabindex="0" role="slider" aria-label="Position du renard">
      ${Array.from({ length: count + 1 }, (_, i) => `<i class="line-tick ${i % labelEvery ? '' : 'is-major'}" style="left:${(i / count) * 100}%">${i % labelEvery ? '' : `<em>${fmt(min + i * step)}</em>`}</i>`).join('')}
      <span class="line-fox">🦊</span></div></div>
    <div class="line-nudge"><button type="button" class="btn-secondary" data-nudge="-1">◀ un trait</button><button type="button" class="btn-secondary" data-nudge="1">un trait ▶</button></div>`;
  const line = zone.querySelector('.numline');
  const fox = zone.querySelector('.line-fox');
  const set = (p) => {
    const v = Math.max(0, Math.min(count, p));
    if (v !== pos) sfx('tick');
    pos = v;
    fox.style.left = `${(pos / count) * 100}%`;
  };
  const move = (e) => {
    if (isAnswered()) return;
    const r = line.getBoundingClientRect();
    set(Math.round(((e.clientX - r.left) / r.width) * count));
  };
  line.addEventListener('pointerdown', (e) => { line.setPointerCapture(e.pointerId); move(e); });
  line.addEventListener('pointermove', (e) => { if (line.hasPointerCapture(e.pointerId)) move(e); });
  line.addEventListener('keydown', (e) => {
    if (isAnswered()) return;
    if (e.key === 'ArrowRight') set(pos + 1);
    if (e.key === 'ArrowLeft') set(pos - 1);
  });
  set(0);
  zone.querySelectorAll('[data-nudge]').forEach((b) => b.addEventListener('click', () => { if (!isAnswered()) set(pos + Number(b.dataset.nudge)); }));
  validateButton(actionZone, 'Valider la position', (btn) => {
    btn.disabled = true;
    const ok = Math.abs(min + pos * step - target) < step / 2;
    if (!ok) line.insertAdjacentHTML('beforeend', `<span class="line-answer" style="left:${((target - min) / (max - min)) * 100}%">📍</span>`);
    showFeedback(ok, ok ? '' : `Tu avais placé le renard sur ${fmt(min + pos * step)}. Le repère 📍 montre la bonne place.`);
  });
}

/* ---------- Symétrie (dessin miroir) ---------- */
function mirror({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const n = exo.size;
  const given = new Set(exo.cells.map(([r, c]) => `${r},${c}`));
  const drawn = new Set();
  zone.innerHTML = `${instructions('Colorie la partie droite pour obtenir le reflet de la partie gauche. Glisse pour dessiner plusieurs cases.')}
    <div class="mirror-grid no-fx" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => {
      const r = Math.floor(i / n);
      const c = i % n;
      const left = c < n / 2;
      return `<button type="button" class="cell ${left ? 'is-model' : ''} ${given.has(`${r},${c}`) ? 'is-on' : ''} ${c === n / 2 ? 'is-axis' : ''}" data-cell="${r},${c}" ${left ? 'tabindex="-1"' : ''} aria-label="Ligne ${r + 1}, colonne ${c + 1}"></button>`;
    }).join('')}</div>`;
  let painting = null;
  const set = (el, value) => {
    const k = el.dataset.cell;
    if (el.classList.contains('is-model') || isAnswered() || value === drawn.has(k)) return;
    value ? drawn.add(k) : drawn.delete(k);
    el.classList.toggle('is-on', value);
    sfx(value ? 'pick' : 'drop');
  };
  const grid = zone.querySelector('.mirror-grid');
  grid.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.cell');
    if (!el || el.classList.contains('is-model')) return;
    e.preventDefault();
    el.releasePointerCapture?.(e.pointerId);
    painting = !drawn.has(el.dataset.cell);
    set(el, painting);
  });
  grid.addEventListener('pointermove', (e) => {
    if (painting === null || !e.buttons) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.cell');
    if (el) set(el, painting);
  });
  grid.addEventListener('click', (e) => {
    // Activation au clavier (detail = 0)
    const el = e.target.closest('.cell');
    if (el && e.detail === 0) set(el, !drawn.has(el.dataset.cell));
  });
  validateButton(actionZone, 'Vérifier mon reflet', (btn) => {
    btn.disabled = true;
    const expected = exo.cells.map(([r, c]) => `${r},${n - 1 - c}`);
    const ok = expected.length === drawn.size && expected.every((k) => drawn.has(k));
    if (!ok) expected.forEach((k) => grid.querySelector(`[data-cell="${k}"]`)?.classList.add('is-hint'));
    showFeedback(ok);
  });
}

/* ---------- Robot renard à programmer ---------- */
const MOVES = { U: [-1, 0, '⬆️'], D: [1, 0, '⬇️'], L: [0, -1, '⬅️'], R: [0, 1, '➡️'] };

function robot({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const n = exo.size;
  const walls = new Set(exo.walls.map(([r, c]) => `${r},${c}`));
  let program = [];
  let running = false;
  zone.innerHTML = `${instructions('Programme Milo avec les flèches pour qu’il rejoigne le trésor en évitant les rochers, puis lance le programme.')}
    <div class="robot-grid" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => {
      const r = Math.floor(i / n);
      const c = i % n;
      return `<span class="tile">${walls.has(`${r},${c}`) ? '🪨' : r === exo.goal[0] && c === exo.goal[1] ? '🎁' : ''}</span>`;
    }).join('')}<span class="robot-hero">🦊</span></div>
    <div class="program" aria-live="polite"></div>
    <div class="program-pad">${Object.entries(MOVES).map(([k, v]) => `<button type="button" class="btn-secondary" data-move="${k}" aria-label="Ajouter ${k}">${v[2]}</button>`).join('')}
      <button type="button" class="btn-secondary" data-undo>⌫ Effacer</button></div>`;
  const hero = zone.querySelector('.robot-hero');
  const place = ([r, c]) => { hero.style.transform = `translate(${c * 100}%, ${r * 100}%)`; };
  const draw = (active = -1) => {
    zone.querySelector('.program').innerHTML = program.length
      ? program.map((k, i) => `<span class="${i === active ? 'is-active' : ''}">${MOVES[k][2]}</span>`).join('')
      : '<em>Ton programme apparaît ici</em>';
  };
  place(exo.start);
  draw();
  zone.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => {
    if (running || isAnswered() || program.length >= 16) return;
    program.push(b.dataset.move);
    sfx('step');
    draw();
  }));
  zone.querySelector('[data-undo]').addEventListener('click', () => {
    if (running || isAnswered()) return;
    program.pop();
    draw();
  });
  validateButton(actionZone, '▶ Lancer le programme', (btn) => {
    if (!program.length) return;
    btn.disabled = true;
    running = true;
    let [r, c] = exo.start;
    let i = 0;
    const next = () => {
      if (!hero.isConnected) return;
      const won = r === exo.goal[0] && c === exo.goal[1];
      if (won || i >= program.length) {
        if (won) burst(...centerOf(hero), { count: 40, power: 9 });
        showFeedback(won);
        return;
      }
      draw(i);
      const [dr, dc] = MOVES[program[i++]];
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= n || nc >= n || walls.has(`${nr},${nc}`)) {
        hero.classList.add('is-bump');
        showFeedback(false);
        return;
      }
      [r, c] = [nr, nc];
      place([r, c]);
      sfx('step');
      setTimeout(next, 380);
    };
    next();
  });
}

/* ---------- Mot mystère (lettres à remettre) ---------- */
function letters({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const word = exo.word.toUpperCase();
  let mixed = shuffle([...word]);
  for (let i = 0; i < 5 && mixed.join('') === word; i++) mixed = shuffle(mixed);
  const placed = [];
  zone.innerHTML = `${instructions('Touche les lettres dans l’ordre (ou fais-les glisser vers les cases).')}
    <div class="letter-slots" data-drop="slots"></div><div class="letter-pool"></div>`;
  const slots = zone.querySelector('.letter-slots');
  const pool = zone.querySelector('.letter-pool');
  const draw = () => {
    slots.innerHTML = [...word].map((_, i) => `<button type="button" class="letter slot ${placed[i] === undefined ? 'is-empty' : ''}" data-slot="${i}">${placed[i] === undefined ? '' : mixed[placed[i]]}</button>`).join('');
    pool.innerHTML = mixed.map((ch, i) => `<button type="button" class="letter ${placed.includes(i) ? 'is-used' : ''}" data-letter="${i}" style="--tilt:${((i * 37) % 11) - 5}deg">${ch}</button>`).join('');
    slots.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.slot);
      if (isAnswered() || placed[i] === undefined) return;
      placed.splice(i, 1);
      sfx('drop');
      draw();
    }));
    pool.querySelectorAll('[data-letter]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.letter);
      if (isAnswered() || placed.includes(i)) return;
      placed.push(i);
      sfx('pick');
      draw();
      if (placed.length === word.length) {
        const ok = placed.map((k) => mixed[k]).join('') === word;
        slots.classList.add(ok ? 'is-correct' : 'is-wrong');
        showFeedback(ok);
      }
    }));
  };
  draw();
  actionZone.innerHTML = '';
}

export const MINI_GAMES = { bubbles, memory, clock, money, pizza, numberline, mirror, robot, letters, ...MANIP_GAMES };

export const GAME_LABELS = {
  qcm: '✅ Quiz', fill_blank: '✏️ Texte à trous', matching: '🔗 Relier', problem: '🧠 Problème',
  ordering: '🔢 Remettre en ordre', sorting: '🗂️ Trier', bubbles: '🫧 Chasse aux réponses', memory: '🃏 Memory',
  clock: '🕰️ Horloge', money: '🐷 Tirelire', pizza: '🍕 Fractions', numberline: '📏 Droite graduée',
  mirror: '🪞 Miroir', robot: '🤖 Programmation', letters: '🔤 Mot mystère', ...MANIP_LABELS
};

/**
 * Glisser-déposer : un glissement rejoue les deux clics (source puis cible),
 * ce qui garde le jeu entièrement utilisable au toucher et au clavier.
 */
const DRAG = [
  ['[data-sort-item]', '[data-drop-category]', 'data-sort-item', true],
  ['[data-pool-idx]', '.ordering-slots', 'data-pool-idx', false],
  ['[data-left]', '[data-right]', 'data-left', true],
  ['[data-letter]', '[data-drop="slots"]', 'data-letter', false],
  ['[data-coin]', '[data-drop="purse"]', 'data-coin', false]
];

export function enableDragAndDrop(zone) {
  let drag = null;
  let swallow = false;
  zone.addEventListener('click', (e) => {
    if (swallow && e.isTrusted) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  zone.addEventListener('pointerdown', (e) => {
    swallow = false;
    const rule = DRAG.find(([src]) => e.target.closest(src));
    const el = rule && e.target.closest(rule[0]);
    if (!el || el.disabled) return;
    drag = { rule, el, x: e.clientX, y: e.clientY, ghost: null };
    const move = (ev) => {
      if (!drag.ghost) {
        if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 8) return;
        const r = drag.el.getBoundingClientRect();
        drag.ghost = drag.el.cloneNode(true);
        drag.ghost.classList.add('drag-ghost');
        drag.ghost.style.width = `${r.width}px`;
        document.body.appendChild(drag.ghost);
        sfx('pick');
      }
      drag.ghost.style.left = `${ev.clientX}px`;
      drag.ghost.style.top = `${ev.clientY}px`;
      zone.querySelectorAll('.is-over').forEach((n) => n.classList.remove('is-over'));
      document.elementFromPoint(ev.clientX, ev.clientY)?.closest(drag.rule[1])?.classList.add('is-over');
    };
    const up = (ev) => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      const { ghost, el: src, rule: [, targetSel, attr, selectFirst] } = drag;
      drag = null;
      if (!ghost) return;
      ghost.remove();
      swallow = true;
      zone.querySelectorAll('.is-over').forEach((n) => n.classList.remove('is-over'));
      const target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(targetSel);
      if (!target || ev.type === 'pointercancel') return;
      const keys = [...target.attributes].filter((a) => a.name.startsWith('data-'));
      const again = `[${attr}="${src.getAttribute(attr)}"]`;
      if (!selectFirst) {
        zone.querySelector(again)?.click();
      } else {
        const source = zone.querySelector(again);
        if (source && !source.classList.contains('is-selected')) source.click();
        const fresh = keys.length ? zone.querySelector(`[${keys[0].name}="${keys[0].value}"]`) : target;
        fresh?.click();
      }
      sfx('drop');
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  });
}
