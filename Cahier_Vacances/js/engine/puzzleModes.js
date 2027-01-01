// Les plateaux complètent les exercices de la banque sans modifier leur type,
// leur consigne ni leur clé : une erreur reste révisable dans sa forme initiale.
import { pickRandomSeries } from './dataLoader.js';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const shuffle = (list) => pickRandomSeries(list, list.length);
const answer = (exo) => String(exo.choices[exo.answerIndex]);
const total = (numbers) => numbers.reduce((sum, value) => sum + value, 0);
const SERIES = 5;

// On ne retire les choix que pour des questions compréhensibles sans eux.
const WORD_CLUE = /^(Que signifie|Que veut dire|Comment dit-on|Comment conjugue-t-on|Conjugue|Quelle est la (forme|nature|capitale|classe)|Quel est le (pluriel|féminin|contraire|synonyme)|Qui a (composé|créé)|Quelle couleur obtient-on|Quel (poète|compositeur|roi|prophète)|Quelle (ville|planète|déesse)|Quel était le nom|Dans quelle (ville|grotte)|Un angle mesure|Passé de)/i;
const MATH_CLUE = /^(Calcule|Quel est le|Quelle est la|Quel nombre remplace|Je pense à un nombre)|\bCombien\b/i;

function eligible(exo, mode) {
  if (exo.audio) return false;
  if (mode === 'intrus') {
    if (exo.type !== 'sorting' || new Set(exo.items.map((i) => i.label)).size !== exo.items.length) return false;
    return exo.categories.filter((c) => exo.items.filter((i) => i.category === c.id).length >= 2).length >= 2;
  }
  if (exo.type !== 'qcm') return false;
  const value = answer(exo);
  if (mode === 'pont') {
    return exo.subject === 'maths' && /^[1-9]\d{1,2}$/.test(value) && MATH_CLUE.test(exo.question);
  }
  return WORD_CLUE.test(exo.question) && /^[a-zàâäçéèêëîïôöùûüÿ]{4,6}$/i.test(value)
    && !exo.question.toLowerCase().includes(value.toLowerCase());
}

function wordBoard(exo, grade) {
  const word = answer(exo).toUpperCase();
  const size = Math.max(grade === 'ce1' || grade === 'ce2' ? 5 : 6, word.length);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letters = Array.from({ length: size * size }, () => pick(alphabet));
  const diagonal = grade === 'cm2' || grade === '6e';
  const directions = [[0, 1], [1, 0]];
  if (diagonal) directions.push([1, 1]);
  const [dy, dx] = pick(directions);
  const start = (step) => Math.floor(Math.random() * (size - step * (word.length - 1)));
  const first = start(dy) * size + start(dx);
  const path = Array.from(word, (letter, i) => {
    const index = first + i * (dy * size + dx);
    letters[index] = letter;
    return index;
  });
  return { size, letters, word, path, diagonal };
}

// Une sélection de deux extrémités équivaut à tracer un segment.
export function wordPath({ size, diagonal, word }, first, last) {
  if (![first, last].every((index) => Number.isInteger(index) && index >= 0 && index < size * size)) return [];
  const dx = last % size - first % size;
  const dy = Math.floor(last / size) - Math.floor(first / size);
  const span = word.length - 1;
  if (dx < 0 || dy < 0 || Math.max(dx, dy) !== span) return [];
  if (dx && dy && (!diagonal || dx !== dy)) return [];
  return Array.from(word, (_, i) => first + i * (Math.sign(dx) + size * Math.sign(dy)));
}

function bridgeBoard(exo, grade) {
  const target = Number(answer(exo));
  const count = ['ce1', 'ce2', 'cm1'].includes(grade) ? 2 : 3;
  // Des coupes distinctes dans [1, cible[ garantissent une décomposition positive.
  const pool = Array.from({ length: target - 1 }, (_, i) => i + 1);
  const cuts = [0, ...pickRandomSeries(pool, count - 1).sort((a, b) => a - b), target];
  const solution = cuts.slice(1).map((n, i) => n - cuts[i]);
  const decoys = pickRandomSeries(pool.filter((n) => !solution.includes(n)), grade === 'ce1' || grade === 'ce2' ? 2 : 3);
  return { target, count, solution, stones: shuffle([...solution, ...decoys]) };
}

function oddBoard(exo, grade) {
  const groups = exo.categories.map((c) => ({
    ...c, cards: pickRandomSeries(exo.items.filter((i) => i.category === c.id), grade === 'ce1' || grade === 'ce2' ? 2 : 3)
  })).filter((g) => g.cards.length >= 2);
  const [a, b] = pickRandomSeries(groups, 2);
  [a.cards[0], b.cards[0]] = [b.cards[0], a.cards[0]];
  const rows = [a, b].map((g) => ({ ...g, cards: shuffle(g.cards) }));
  const solution = rows.map((g) => g.cards.findIndex((c) => c.category !== g.id));
  return { rows, solution };
}

const boards = { piste: wordBoard, pont: bridgeBoard, intrus: oddBoard };

export function puzzleSeries(mode, data, grade, levelFor, order = shuffle, seen = new Map()) {
  const levels = new Map(data.subjects.map(({ id }) => [id, levelFor(grade, id)]));
  const pool = order(data.exercises.filter((e) => eligible(e, mode)));
  const chosen = [];
  const used = new Set();
  // Varier les matières et les énoncés, en privilégiant le niveau atteint.
  const ranks = ['facile', 'moyen', 'difficile'];
  // Une question nouvelle du niveau voisin passe avant une question déjà vue.
  for (const [distance, fresh] of [[0, true], [1, true], [0, false], [1, false], [2, true], [2, false]]) {
    const subjects = new Set();
    for (const differentSubject of [true, false]) {
      for (const exo of pool) {
        const gap = ranks.indexOf(exo.difficulty) - ranks.indexOf(levels.get(exo.subject));
        if (Math.abs(gap) !== distance || !seen.has(exo.id) !== fresh) continue;
        if (differentSubject && subjects.has(exo.subject)) continue;
        const key = mode === 'piste' ? answer(exo).toLowerCase()
          : mode === 'intrus' ? exo.items.map((i) => i.label).sort().join('|') : exo.question;
        if (used.has(key)) continue;
        used.add(key);
        subjects.add(exo.subject);
        chosen.push({ ...exo, puzzle: boards[mode](exo, grade) });
        if (chosen.length === SERIES) return chosen;
      }
    }
  }
  return chosen;
}

export function puzzleCorrect(mode, board, indices) {
  if (mode === 'pont') {
    return indices.length === board.count && new Set(indices).size === board.count
      && total(indices.map((i) => board.stones[i])) === board.target;
  }
  if (mode === 'intrus') return board.solution.every((i, row) => indices[row] === i);
  const path = wordPath(board, indices[0], indices.at(-1));
  return path.map((i) => board.letters[i]).join('') === board.word;
}
