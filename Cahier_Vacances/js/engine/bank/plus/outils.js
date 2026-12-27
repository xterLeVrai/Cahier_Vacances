/**
 * Fabrique des lignes de la banque complémentaire à partir de nombres et de tableaux.
 * Le tirage est reproductible : mêmes questions à chaque visite.
 */
export function tirage(seed) {
  let s = seed;
  const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  return { int, pick };
}

export const fr = (v) => (Math.round(v * 1000) / 1000).toLocaleString('fr-FR');

/** Une ligne « question|bonne|f1|f2|f3|explication » ; rien s’il manque une mauvaise réponse distincte. */
export function ligne(question, good, wrong, explanation) {
  const others = [...new Set(wrong.map(String))].filter((w) => w !== String(good)).slice(0, 3);
  return others.length === 3 ? [question, good, ...others, explanation].join('|') : '';
}

/** Répète un modèle jusqu’à obtenir « count » questions différentes. */
export function serie(seed, count, maker) {
  const t = tirage(seed);
  const seen = new Set();
  const out = [];
  for (let i = 0; out.length < count && i < count * 40; i++) {
    const line = maker(t, i);
    const key = line.split('|').slice(0, 2).join('|');
    if (line && !seen.has(key)) {
      seen.add(key);
      out.push(line);
    }
  }
  return out.join('\n');
}

export const rubrique = (subject, difficulty, ...blocks) => `@${subject} ${difficulty}\n${blocks.join('\n')}\n`;

/* ---------- Conjugaison ---------- */
const PERSONS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];

/** tables : { infinitif: 'six formes séparées par une virgule' } */
export function conjugaison(seed, count, tense, tables) {
  const verbs = Object.entries(tables).map(([v, f]) => [v, f.split(',')]);
  return serie(seed, count, (t, i) => {
    const [verb, forms] = verbs[i % verbs.length];
    const p = t.int(0, 5);
    const good = forms[p];
    const pronoun = p === 0 && /^[aeéiouhê]/i.test(good) ? 'j’' : PERSONS[p];
    const other = verbs[(i + 3) % verbs.length][1][p];
    const wrong = [forms[(p + 1) % 6], forms[(p + 2) % 6], forms[(p + 4) % 6], other];
    return ligne(`Conjugue « ${verb} » ${tense} avec « ${pronoun === 'il' ? 'il / elle' : pronoun === 'ils' ? 'ils / elles' : pronoun} ».`, good, wrong, `${pronoun === 'j’' ? 'J’' : `${pronoun[0].toUpperCase()}${pronoun.slice(1)} `}${good}.`);
  });
}

/* ---------- Proportionnalité ---------- */
export const ARTICLES = [['cahiers', 'Combien coûtent'], ['billes', 'Combien coûtent'], ['stylos', 'Combien coûtent'], ['places de cinéma', 'Combien coûtent'], ['croissants', 'Combien coûtent'], ['timbres', 'Combien coûtent'], ['balles de tennis', 'Combien coûtent'], ['roses', 'Combien coûtent']];

/** « multiple » : on passe par le double, le triple… ; « unite » : on cherche d’abord le prix d’un seul. */
export function proportion(seed, count, mode) {
  return serie(seed, count, (t, i) => {
    const [thing, ask] = ARTICLES[i % ARTICLES.length];
    const unit = t.int(2, 6);
    const n = t.int(2, 6);
    const m = mode === 'multiple' ? n * t.int(2, 5) : t.int(3, 12);
    if (m === n) return '';
    const price = n * unit;
    const good = m * unit;
    const why = mode === 'multiple'
      ? `${m}, c’est ${m / n} fois ${n} : on calcule ${price} × ${m / n} = ${good} €.`
      : `Un seul coûte ${price} : ${n} = ${unit} €, donc ${m} coûtent ${m} × ${unit} = ${good} €.`;
    return ligne(`${n} ${thing} coûtent ${price} €. ${ask} ${m} ${thing} au même prix ?`, `${good} €`, [`${price + (m - n)} €`, `${good + unit} €`, `${price * m} €`, `${good - unit} €`, `${good + 2} €`], why);
  });
}

export function recette(seed, count) {
  const items = [['de farine', 'g', 50], ['de sucre', 'g', 25], ['de lait', 'mL', 100], ['de beurre', 'g', 20], ['de riz', 'g', 60], ['de chocolat', 'g', 40]];
  return serie(seed, count, (t, i) => {
    const [what, unit, step] = items[i % items.length];
    const people = t.pick([2, 4, 6]);
    const each = step * t.int(1, 3);
    const want = people * t.int(2, 4);
    const have = people * each;
    const good = want * each;
    return ligne(`Pour ${people} personnes, une recette demande ${have} ${unit} ${what}. Quelle quantité faut-il pour ${want} personnes ?`, `${good} ${unit}`, [`${have + want - people} ${unit}`, `${good + have} ${unit}`, `${good - step} ${unit}`, `${have * 2 + step} ${unit}`, `${good + step} ${unit}`], `${want} personnes, c’est ${want / people} fois plus : ${have} × ${want / people} = ${good} ${unit}.`);
  });
}
