/** Outils communs aux séries CE1. Le tirage est reproductible : mêmes questions et mêmes identifiants à chaque visite. */
function seeded(seed) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

export function toolbox(seed) {
  const rnd = seeded(seed);
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  return { int, pick, shuffle };
}

export const qcm = (t, question, good, wrong, explanation, hint = 'Lis bien toutes les réponses.') => {
  const others = t.shuffle([...new Set(wrong.map(String))].filter((w) => w !== String(good))).slice(0, 3);
  const choices = t.shuffle([String(good), ...others]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(String(good)), explanation, hint, illustration: '✨' };
};

export const write = (question, promptBefore, answers, explanation, hint = 'Écris ta réponse avec soin.') => (
  { type: 'fill_blank', question, promptBefore, promptAfter: '', acceptedAnswers: [].concat(answers).map(String), caseSensitive: false, explanation, hint, illustration: '✏️' }
);

export const matching = (question, pairs, hint = 'Commence par ceux dont tu es sûr.') => (
  { type: 'matching', question, instructions: 'Clique sur un élément à gauche, puis sur sa correspondance à droite.', pairs: pairs.map(([left, right], i) => ({ id: `p${i + 1}`, left, right })), explanation: pairs.map(([l, r]) => `${l} → ${r}`).join(' ; '), hint, illustration: '🔗' }
);

export const sorting = (question, groups, hint = 'Place d’abord les plus faciles.') => (
  {
    type: 'sorting', question, instructions: 'Place chaque étiquette dans la bonne catégorie.',
    categories: groups.map(([label], i) => ({ id: `c${i + 1}`, label })),
    items: groups.flatMap(([, labels], i) => labels.map((label) => ({ label, category: `c${i + 1}` }))).map((item, k) => ({ id: `s${k + 1}`, ...item })),
    explanation: groups.map(([name, labels]) => `${name} : ${labels.join(', ')}`).join('. '), hint, illustration: '🗂️'
  }
);

export const ordering = (question, items, hint = 'Cherche d’abord le premier.') => (
  { type: 'ordering', question, items, instructions: 'Fais glisser (ou touche) les étiquettes dans le bon ordre.', explanation: `Le bon ordre : ${items.join(' → ')}.`, hint, illustration: '🔢' }
);

/** « a:b|c:d » → [['a','b'],['c','d']] */
export const rows = (text) => text.split('|').map((r) => r.split(':'));

/**
 * Questions tirées d’un tableau [sujet, réponse] : dans un sens (ask) puis dans l’autre (back).
 * Au retour, aucun mauvais choix ne partage la même réponse que le bon.
 */
export function facts(t, table, { ask, back, explain, askLevel = 'facile', backLevel = 'moyen', hint }) {
  const out = [];
  const values = [...new Set(table.map((r) => r[1]))];
  for (const [key, value] of table) {
    const why = explain ? explain(key, value) : `${key[0].toUpperCase()}${key.slice(1)} → ${value}.`;
    if (ask) out.push({ ...qcm(t, ask(key), value, values, why, hint), difficulty: askLevel });
    if (back) out.push({ ...qcm(t, back(value), key, table.filter((r) => r[1] !== value).map((r) => r[0]), why, hint), difficulty: backLevel });
  }
  return out;
}

/** Associations et tris construits en piochant dans un tableau, avec des réponses toutes différentes. */
export function links(t, table, question, count, difficulty = 'difficile') {
  return Array.from({ length: count }, () => {
    const seen = new Set();
    const pairs = t.shuffle(table).filter((r) => !seen.has(r[1]) && seen.add(r[1])).slice(0, 4);
    return { ...matching(question, pairs), difficulty };
  });
}

export function sorts(t, question, groups, count, difficulty = 'moyen', size = 3) {
  return Array.from({ length: count }, () => ({ ...sorting(question, groups.map(([name, labels]) => [name, t.shuffle(labels).slice(0, size)])), difficulty }));
}

/** Tirages répétés de plusieurs modèles jusqu’à obtenir « count » questions différentes. */
export function draw(t, makers, count, difficulty) {
  const seen = new Set();
  const out = [];
  for (let i = 0; out.length < count && i < count * 25; i++) {
    const exo = makers[i % makers.length](t);
    const key = keyOf(exo);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ...exo, difficulty });
  }
  return out;
}

export const keyOf = (e) => [
  e.type, e.question, e.promptBefore || '',
  e.type === 'qcm' ? String(e.choices[e.answerIndex]) : '',
  e.type === 'matching' ? e.pairs.map((p) => p.left).sort().join() : '',
  e.type === 'sorting' ? e.items.map((i) => i.label).sort().join() : '',
  e.type === 'ordering' ? [...e.items].sort().join() : ''
].join('|').toLowerCase();
