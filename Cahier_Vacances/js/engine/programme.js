// Met les exercices en conformité avec la classe : retire ce qui relève d'une classe supérieure,
// les associations à deux réponses possibles, et soigne quelques intitulés.

const word = (source) => new RegExp(`(?<![\\p{L}])(?:${source})(?![\\p{L}])`, 'iu');

// Au-delà du CM2
const AFTER_CM = word('subjonctif|futur antérieur|passé antérieur|voix passive|gérondif|conditionnel|impératif|prétérit de be|nombres? premiers?|cueillies');
const AFTER_CM_MATHS = /pourcentage|\d\s?%/i;
// Introduit au CM2
const CM2_ONLY = word('passé simple|plus-que-parfait');
// Au CM1, les nombres vont jusqu'à 999 999 et la divisibilité porte sur 2, 5 et 10
const AFTER_CM1 = word('divisible par (?:3|9)|millions?');
// Au-delà du CE2
const AFTER_CE2 = word('2e groupe|deuxième groupe|1914|1939|1905|Maastricht|Schengen|Trente Glorieuses|Résistance|Jean Moulin|Ve République|Déclaration des droits de l.homme|Union européenne|DROM|Première Guerre|Seconde Guerre|cm²|m²|aire');
const AFTER_CE2_ENGLISH = word('past simple|past tense|Present or past|comparative|superlative|present perfect|Which tense|I played|She went|We were|has never been');
const SECOND_GROUP = word('(?:fin|chois|grand|rempl|réuss|obé|roug|applaud|bât|bond|guér|nourr)i(?:r|s|t|ssons|ssez|ssent|ssais|ssait|ssions|ssiez|ssaient|rai|ras|ra|rons|rez|ront)');
const CONJUGATION = /conjug|imparfait|futur|présent|passé composé|verbe|\(\p{L}+ir\)/iu;

/** Tout ce que l'élève lit ou doit répondre (pas l'indice ni l'explication). */
function visibleText(exo) {
  const parts = [exo.question, exo.promptBefore, exo.promptAfter, exo.context, exo.statement, ...(exo.acceptedAnswers || []), ...(exo.choices || [])];
  for (const p of exo.pairs || []) parts.push(p.left, p.right);
  for (const c of exo.categories || []) parts.push(c.label);
  for (const i of exo.items || []) parts.push(typeof i === 'object' ? i.label ?? i.t : i);
  for (const s of exo.steps || []) parts.push(s.prompt, ...(s.choices || []), ...(s.acceptedAnswers || []));
  return parts.filter((v) => v !== undefined && v !== null).join(' | ');
}

export function fitsGrade(exo, grade) {
  // La 6e a ses propres exercices : aucun filtre du primaire
  if (grade === '6e') return true;
  const text = visibleText(exo);
  const numeric = exo.subject === 'maths' || exo.subject === 'logique';
  if (AFTER_CM.test(text)) return false;
  if ((numeric || exo.subject === 'francais') && AFTER_CM_MATHS.test(text)) return false;
  if (grade === 'cm2') return true;
  if (CM2_ONLY.test(text)) return false;
  if (numeric) {
    const biggest = Math.max(0, ...(text.match(/\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+/g) || []).map((n) => Number(n.replace(/\s/g, ''))));
    if (biggest > (grade === 'ce1' ? 1000 : grade === 'ce2' ? 10000 : 999999)) return false;
    if (AFTER_CM1.test(text)) return false;
  }
  if (grade !== 'ce2' && grade !== 'ce1') return true;
  if (AFTER_CE2.test(text)) return false;
  // Au CE2, les décimaux ne servent qu'à la monnaie
  if (numeric && /\d,\d/.test(text) && !text.includes('€')) return false;
  if (numeric && /\d\s?°(?!C)/.test(text)) return false;
  if (exo.subject === 'anglais' && AFTER_CE2_ENGLISH.test(text)) return false;
  if (exo.subject === 'francais' && CONJUGATION.test(text) && SECOND_GROUP.test(text)) return false;
  return true;
}

const comparable = (value) => {
  const text = String(value).trim().toLowerCase().replace(/\.+$/, '');
  const number = Number(text.replace(/\s/g, '').replace(',', '.'));
  return text && Number.isFinite(number) ? `n:${number}` : text;
};

const FULL_NAMES = [
  [/(?<![\p{L}])CCL(?![\p{L}])/gu, 'complément circonstanciel de lieu'],
  [/(?<![\p{L}])CCT(?![\p{L}])/gu, 'complément circonstanciel de temps'],
  [/(?<![\p{L}])CCM(?![\p{L}])/gu, 'complément circonstanciel de manière'],
  [/(?<![\p{L}])COD(?![\p{L}])/gu, 'complément d’objet direct']
];
const spellOut = (value) => FULL_NAMES.reduce((t, [from, to]) => t.replace(from, to), value);

function tidy(exo) {
  const copy = { ...exo };
  if (copy.question) {
    copy.question = spellOut(copy.question)
      // Aucune mention de niveau ou de série dans la consigne montrée à l'élève
      .replace(/\s*\((?:(?:niveau\s+)?(?:CM[12]\s+)?(?:facile|moyen|difficile)(?:,\s*série \d+)?|série \d+)\)/i, '')
      .replace(/^(Associe .*?)\s+(?:du programme de|approfondie de|intermédiaire de|de) CM[12]/, '$1')
      .replace(/^(Associe .*?)\s+CM[12](?=\s*(?:[.(]|$))/, '$1')
      .replace(/^Associe chaque règle d.orthographe, grammaire ou lexique CM[12]/i, 'Associe chaque exemple à ce qu’il illustre');
  }
  if (copy.choices) copy.choices = copy.choices.map((c) => (typeof c === 'string' ? spellOut(c) : c));
  if (copy.pairs) {
    const lefts = new Set();
    const rights = new Set();
    copy.pairs = copy.pairs
      .map((p) => ({ ...p, left: spellOut(String(p.left)), right: spellOut(String(p.right)) }))
      .filter((p) => {
        const l = comparable(p.left);
        const r = comparable(p.right);
        if (lefts.has(l) || rights.has(r)) return false;
        lefts.add(l);
        rights.add(r);
        return true;
      });
  }
  return copy;
}

// Retire les paires hors programme d'une association, et les intrus absurdes d'un QCM
function prune(exo, grade) {
  if (exo.pairs) return { ...exo, pairs: exo.pairs.filter((p) => fitsGrade({ subject: exo.subject, pairs: [p] }, grade)) };
  if (exo.type === 'qcm') {
    const choices = exo.choices.filter((c, i) => i === exo.answerIndex || !/prétérit de be/i.test(c));
    if (choices.length >= 3) return { ...exo, choices, answerIndex: choices.indexOf(exo.choices[exo.answerIndex]) };
  }
  return exo;
}

export function applyProgramme(exercises, grade) {
  return exercises
    .map((exo) => prune(exo, grade))
    .filter((exo) => fitsGrade(exo, grade))
    .map(tidy)
    .filter((exo) => !exo.pairs || exo.pairs.length >= 3);
}
