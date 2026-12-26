import { wordPath, puzzleCorrect } from '../engine/puzzleModes.js';
import { escapeHtml as esc } from './notebookDecor.js';

function mark(buttons, selected) {
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(selected.includes(i))));
}

function letters({ board, zone, update }) {
  const { size, letters, word, diagonal, path } = board;
  const directions = diagonal ? 'à droite, en bas ou en diagonale vers le bas à droite' : 'à droite ou en bas';
  zone.innerHTML = `
    <p class="exercise-instructions">Trouve le mot de ${word.length} lettres. Choisis sa première lettre puis sa dernière, en allant ${directions}.</p>
    <div class="puzzle-letters" style="--cells:${size}" role="group" aria-label="Grille de lettres. Utilise les flèches pour te déplacer et la touche Entrée pour choisir.">
      ${letters.map((l, i) => `<button type="button" tabindex="${i ? -1 : 0}" aria-pressed="false"
        aria-label="${esc(l)}, ligne ${Math.floor(i / size) + 1}, colonne ${i % size + 1}">${esc(l)}</button>`).join('')}
    </div>`;
  const cells = [...zone.querySelectorAll('button')];
  let selected = [];
  let active = 0;
  const move = (i) => {
    cells[active].tabIndex = -1;
    active = i;
    cells[active].tabIndex = 0;
    cells[active].focus({ preventScroll: true });
    cells[active].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  cells.forEach((cell, i) => {
    cell.addEventListener('keydown', (event) => {
      const x = i % size;
      const step = {
        ArrowLeft: x ? -1 : 0, ArrowRight: x < size - 1 ? 1 : 0,
        ArrowUp: i >= size ? -size : 0, ArrowDown: i < size * (size - 1) ? size : 0
      }[event.key];
      if (step === undefined) return;
      event.preventDefault();
      move(i + step);
    });
    cell.addEventListener('click', () => {
      move(i);
      const choosingEnd = selected.length === 1 && selected[0] !== i;
      if (choosingEnd) selected = wordPath(board, selected[0], i);
      else if (selected.length === 1) selected = [];
      else selected = [i];
      mark(cells, selected);
      cells.forEach((button, j) => {
        button.classList.toggle('possible-end', selected.length === 1 && wordPath(board, selected[0], j).length > 0);
      });
      const text = selected.map((j) => letters[j]).join('');
      if (selected.length === word.length) update(selected, `Ton mot : ${text}. Vérifie-le ou choisis un nouveau départ.`);
      else if (choosingEnd) update(null, `Il faut ${word.length} lettres en ligne droite. Choisis un nouveau départ.`);
      else update(null, text ? `Départ : ${text}. Choisis la dernière lettre.` : 'Choisis la première lettre.');
    });
  });
  update(null, 'Choisis la première lettre. Au clavier : flèches puis Entrée.');
  return (ok) => {
    if (!ok) mark(cells, path);
    return `Mot caché : ${word}.`;
  };
}

function bridge({ board, zone, update }) {
  const { stones, count, target, solution } = board;
  zone.innerHTML = `
    <p class="exercise-instructions">Calcule la réponse, puis choisis ${count} planches dont la somme donne ce résultat. Touche à nouveau une planche pour la retirer.</p>
    <div class="puzzle-bridge" aria-hidden="true">
      ${Array.from({ length: count }, () => '<span>?</span>').join('')}
    </div>
    <div class="puzzle-stock">${stones.map((n) => `<button type="button" aria-pressed="false">${n}</button>`).join('')}</div>`;
  const buttons = [...zone.querySelectorAll('button')];
  const slots = zone.querySelectorAll('.puzzle-bridge span');
  const display = (values) => slots.forEach((el, i) => {
    el.textContent = values[i] ?? '?';
    el.classList.toggle('placed', i < values.length);
  });
  const selected = [];
  update(null, `0 planche sur ${count}`);
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    if (selected.includes(i)) selected.splice(selected.indexOf(i), 1);
    else if (selected.length < count) selected.push(i);
    else {
      update(selected, 'Le pont est complet. Retire une planche pour en changer.');
      return;
    }
    mark(buttons, selected);
    const values = selected.map((j) => stones[j]);
    display(values);
    const sum = values.reduce((acc, n) => acc + n, 0);
    update(selected.length === count ? selected : null, values.length ? `${values.join(' + ')} = ${sum}` : `0 planche sur ${count}`);
  }));
  return (ok) => {
    // Plusieurs combinaisons peuvent fonctionner. Garder celle de l'élève si elle est juste.
    const values = ok ? selected.map((j) => stones[j]) : solution;
    if (!ok) {
      display(values);
      mark(buttons, stones.map((_, i) => i).filter((i) => values.includes(stones[i])));
    }
    return `Un pont possible : ${values.join(' + ')} = ${target}.`;
  };
}

function oddOnes({ board, zone, update }) {
  const { rows, solution } = board;
  zone.innerHTML = `
    <p class="exercise-instructions">Une étiquette de chaque groupe s’est glissée dans l’autre. Choisis les deux intrus à échanger.</p>
    ${rows.map((row) => `<fieldset class="puzzle-row">
      <legend>${esc(row.label)}</legend>
      <div>${row.cards.map((c) => `<button type="button" aria-pressed="false">${esc(c.label)}</button>`).join('')}</div>
    </fieldset>`).join('')}`;
  const groups = [...zone.querySelectorAll('fieldset')].map((group) => [...group.querySelectorAll('button')]);
  const selected = [-1, -1];
  update(null, 'Choisis un intrus par groupe.');
  groups.forEach((buttons, row) => buttons.forEach((button, i) => button.addEventListener('click', () => {
    selected[row] = selected[row] === i ? -1 : i;
    mark(buttons, [selected[row]]);
    const missing = selected.indexOf(-1);
    const names = selected.map((j, r) => rows[r].cards[j]?.label);
    update(missing < 0 ? selected : null, missing < 0 ? `À échanger : ${names.join(' et ')}.` : `Choisis un intrus dans « ${rows[missing].label} ».`);
  })));
  return () => {
    const names = rows.map((r, i) => r.cards[solution[i]].label);
    groups.forEach((buttons, row) => {
      mark(buttons, [solution[row]]);
      buttons[solution[row]].textContent = names[1 - row];
    });
    return `Classement corrigé : ${names[1]} dans « ${rows[0].label} », ${names[0]} dans « ${rows[1].label} ».`;
  };
}

export function renderPuzzle({ mode, board, zone, actionZone, showFeedback }) {
  const games = { piste: letters, pont: bridge, intrus: oddOnes };
  const labels = { piste: 'Vérifier le mot', pont: 'Tester le pont', intrus: 'Échanger' };
  actionZone.innerHTML = `<button type="button" class="btn-primary" disabled>${labels[mode]}</button>`;
  const submit = actionZone.querySelector('button');
  const status = document.createElement('p');
  status.className = 'puzzle-status';
  status.setAttribute('role', 'status');
  let selection = null;
  const update = (indices, message) => {
    selection = indices;
    submit.disabled = !selection;
    status.textContent = message;
  };
  zone.classList.add('puzzle');
  const reveal = games[mode]({ board, zone, update });
  zone.append(status);
  submit.addEventListener('click', () => {
    if (submit.disabled || !selection) return;
    submit.disabled = true;
    const ok = puzzleCorrect(mode, board, selection);
    const correction = reveal(ok);
    zone.querySelectorAll('button').forEach((button) => { button.disabled = true; });
    status.textContent = correction;
    showFeedback(ok);
  });
}
