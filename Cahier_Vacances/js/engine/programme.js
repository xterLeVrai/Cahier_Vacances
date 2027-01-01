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

// Programmes appliqués à la rentrée 2026 (français et maths : textes 2024 et 2025 ; histoire-géographie du CM1 : texte 2026)
// CM1 : ni attribut, ni préposition, ni complément du nom, ni accord avec « avoir »
const CM1_FRENCH = /attribut|prépositions?(?!\p{L})|complément du nom|quel groupe complète le nom|proposition|subordonnée|métaphore|complément de (?:temps|lieu|manière)|que j.ai (?:…|\.\.\.)|que Léa a/iu;
// CM2 et avant : la relative et la complétive ne sont pas nommées
const AFTER_CM2_FRENCH = /relative(?!\p{L}|ment)|complétive/iu;
const AFTER_6E_FRENCH = /voix passive|subjonctif|bien qu.il|complétive|pronom adverbial/iu;
// Seuls les critères de divisibilité par 2, 5 et 10 sont au programme, du CM1 à la 6e
const DIVISIBLE = /divisible[^|]*par (?:\d+ et (?:par )?)?(?:3|9)(?!\d)|critère/i;
const AVERAGE = /(?<!\p{L})moyennes?(?!\p{L})/iu;
const VOLUME = /volume|m³|\d cubes|cubes de 1 cm|combien de cubes|(?:cm|dm|m) de haut/i;
const TRIANGLE_AREA = /triangle[^|]*(?:base|hauteur) [^|]*aire|aire[^|]*triangle|triangle[^|]*aire|base × hauteur/i;
const DEGREES = /\d\s?°(?!\s?C)/;
// CM1 : aires par comptage de carreaux, en cm² seulement ; une seule part d'une quantité
const CM1_MATHS = [/(?<!c)m²/, /\d,\d{3}(?!\d)/, /\/\s?1\s?000/, /(?:les|vaut|vaut :) [2-9]\/\d+ de \d/i, /km\/h/, /cordes? possible|plus longue corde/i, /quelles longueurs peut-on construire/i, /\d ?: ?\d[^|]*\d,\d/];
const AREA = /(?<!\p{L})aires?(?!\p{L})/iu;
// Histoire-géographie du CM1 : du Moyen Âge (XIe siècle) à 1789, puis se nourrir, se déplacer, communiquer
const CM1_HISTORY = /gaul|vercing|alésia|(?<!\p{L})romaine?s?(?!\p{L})|pont du gard|aqueduc|thermes|clovis|charlemagne|capet|capétien|bouvines|saint louis|louis ix|jeanne d.arc|cent ans|croisade|nîmes|(?<!\d)(?:800|987|1214|1429|1453)(?!\d)/iu;
const CM1_GEOGRAPHY = /fleuve|rivière|affluent|garonne|(?<!\p{L})rh(?:ône|in)(?!\p{L})|la seine|moselle|mont blanc|massif|les alpes|pyrénées|les vosges|préfecture|préfet|régions?(?! du monde)|départements?(?!\p{L})|périurb|pendulaire|agglomération|station d.épuration|cycle de l.eau|eaux usées|climat|palais-bourbon|désert chaud|capitale de|la réunion|usines/iu;

// Classés en sciences par erreur : art médiéval, préhistoire, rois, société, géographie
const MISPLACED_CM1 = /roman(?!\p{L}|t)|gothique|paléolithique|néolithique|préhisto|lascaux|clovis|jules césar|philippe auguste|gibraltar|puy de dôme|mont blanc|clergé|noblesse|tiers état|seigneur|colbert|vauban|molière|humanis|mont-saint|abbaye|cathédrale|versailles|renaissance|moyen âge/iu;
// Sciences du CM1 (texte 2026) : ces notions sont désormais abordées au CM2. La dilatation et la fusion restent, en découverte.
const CM1_SCIENCE = /circuit électrique|court-circuit|interrupteur|ampoule|(?<!\p{L})pile(?!\p{L})|conducteur|isolant|électricité|artère|veine|intestin|œsophage|suc gastrique|digestion|digestif|globule|circulation du sang|solstice|équinoxe|inclin|saisons?(?!\p{L})|tourne (?:autour|sur elle)|année bissextile|fossile|ammonite|dinosaure|séisme|volcan|tsunami|sismographe|énergies? (?:fossile|renouvelable|électrique|solaire|éolienne|hydraulique|non)|éolienne|barrage hydro|panneau solaire|réchauffement|effet de serre|climat/iu;
// Sciences du CM2 (texte 2023) : ce qui est réservé à la 6e
const CM2_SCIENCE = /78\s?%|21\s?%|diazote|gaz à effet de serre|plasma|globule|photosynthèse|inclin|pollinis|300\s?000|(?<!\p{L})volts?(?!\p{L})|ovule|spermatozoïde|cellule|bactéries? (?:du|lactique)|ferment|miscible|(?<!\p{L})vitesse|km\/h|saturé|masse volumique/iu;
const MISPLACED_CM2 = /schengen|assemblée nationale|marseillaise|lisbonne|berlin|capitale|exode rural|guadeloupe|martinique|pendulaire|premier pouvoir|1er pouvoir|quel siècle|préfet|sénat/iu;
// Anglais du primaire (A1) : prétérit, comparatif et superlatif relèvent du A2, donc de la 6e
const PAST = '(?:went|saw|made|ate|bought|came|drank|took|wrote|did you|didn.t|was|were|wasn.t|weren.t|had|played|watched|visited|finished)';
const AFTER_A1 = new RegExp('(?<![\\p{L}])' + PAST + '(?![\\p{L}])|prétérit|au passé|passé de|comparati|superlati|present perfect|past simple|(?:er|more \\p{L}+) than(?!\\p{L})|(?<!\\p{L})(?:biggest|tallest|smallest|oldest|the best|worst|the most)(?!\\p{L})|(?<!\\p{L})(?:would(?! (?:you )?like)|used to|have been|has been|going to|will)(?!\\p{L})', 'iu');
const CM1_ENGLISH = new RegExp('(?<!\\p{L})(?:bigger|taller|smaller|older|better|worse|should)(?!\\p{L})', 'iu');

/** Ce que l'élève doit savoir : la question et la bonne réponse, sans les mauvaises réponses. */
function expectedText(exo) {
  return exo.choices ? visibleText({ ...exo, choices: [exo.choices[exo.answerIndex]] }) : visibleText(exo);
}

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
  const text = visibleText(exo);
  const numeric = exo.subject === 'maths' || exo.subject === 'logique';
  const maths = numeric || exo.subject === 'geometrie';
  if (maths && grade !== 'ce1' && (DIVISIBLE.test(text) || (numeric && AVERAGE.test(text)))) return false;
  // La 6e a ses propres exercices : aucun autre filtre du primaire
  if (grade === '6e') {
    if (exo.subject === 'francais' && AFTER_6E_FRENCH.test(text)) return false;
    return !(maths && (TRIANGLE_AREA.test(text) || /(?<!c)m³/.test(text) || /cm³[^|]* L(?!\p{L})|combien de litres[^|]*(?:pavé|cube|aquarium|cuve)/iu.test(text)));
  }
  if (AFTER_CM.test(text)) return false;
  if (grade === 'cm1' || grade === 'cm2') {
    const expected = expectedText(exo);
    if (exo.subject === 'sciences_hg') {
      if (grade === 'cm1' && (CM1_HISTORY.test(expected) || MISPLACED_CM1.test(expected) || (CM1_SCIENCE.test(expected) && !/dilat|(?<!\p{L})fond(?!\p{L})|fusion/iu.test(expected)))) return false;
      if (grade === 'cm2' && (CM2_SCIENCE.test(expected) || MISPLACED_CM2.test(expected))) return false;
    }
    if (exo.subject === 'anglais' && (AFTER_A1.test(expected) || (grade === 'cm1' && CM1_ENGLISH.test(expected)))) return false;
  }
  if ((numeric || exo.subject === 'francais') && AFTER_CM_MATHS.test(text)) return false;
  if (grade === 'cm2' || grade === 'cm1') {
    if (maths && (VOLUME.test(text) || TRIANGLE_AREA.test(text) || DEGREES.test(text.replace(/(?<!\d)90\s?°/g, '')))) return false;
    if (exo.subject === 'francais' && AFTER_CM2_FRENCH.test(text)) return false;
    // Au CM2, on distingue le temps, le lieu et la cause
    if (exo.subject === 'francais' && /de manière/i.test(exo.choices?.[exo.answerIndex] || '')) return false;
  }
  if (grade === 'cm2') return !(maths && /vitesse|km\/h/i.test(text));
  if (CM2_ONLY.test(text)) return false;
  if (numeric) {
    const biggest = Math.max(0, ...(text.match(/\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+/g) || []).map((n) => Number(n.replace(/\s/g, ''))));
    if (biggest > (grade === 'ce1' ? 1000 : grade === 'ce2' ? 10000 : 999999)) return false;
    if (AFTER_CM1.test(text)) return false;
  }
  if (grade === 'cm1') {
    if (maths && (CM1_MATHS.some((r) => r.test(text)) || DEGREES.test(text))) return false;
    if (maths && AREA.test(text) && /\d\s?c?m(?![\p{L}²])|\d\s?cm²/u.test(text) && !/carreau|quadrillage/i.test(text)) return false;
    if (exo.subject === 'francais' && CM1_FRENCH.test(text)) return false;
    if (exo.subject === 'histoire_geo' && (CM1_HISTORY.test(text) || CM1_GEOGRAPHY.test(text))) return false;
    return true;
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

// Au CM1, les compléments circonstanciels ne sont pas encore distingués entre eux
const plainCircumstance = (v) => (typeof v === 'string' ? v.replace(/(complément circonstanciel) (?:de|d.)\s?(?:lieu|temps|manière|cause|but)/gi, '$1') : v);
function mergeCircumstances(exo) {
  const choices = [...new Set(exo.choices.map(plainCircumstance))];
  if (choices.every((c, i) => c === exo.choices[i]) && choices.length === exo.choices.length) return exo;
  const good = plainCircumstance(exo.choices[exo.answerIndex]);
  for (const other of ['sujet', 'complément d’objet direct', 'verbe']) {
    if (choices.length < 3 && !choices.some((c) => c.toLowerCase().includes(other))) choices.push(other);
  }
  return { ...exo, choices, answerIndex: choices.indexOf(good), explanation: plainCircumstance(exo.explanation) };
}

// Retire les paires hors programme d'une association, et les intrus absurdes d'un QCM
function prune(exo, grade) {
  if (grade === 'cm1' && exo.subject === 'francais' && exo.type === 'qcm') exo = mergeCircumstances(exo);
  if (exo.pairs) return { ...exo, pairs: exo.pairs.filter((p) => fitsGrade({ subject: exo.subject, pairs: [p] }, grade)) };
  if (exo.type === 'qcm') {
    const strict = ['francais', 'histoire_geo'].includes(exo.subject);
    const choices = exo.choices.filter((c, i) => i === exo.answerIndex
      || (!/prétérit de be/i.test(c) && (!strict || fitsGrade({ subject: exo.subject, choices: [c] }, grade))));
    if (grade === 'cm1' && exo.subject === 'histoire_geo' && /^À quoi correspond/.test(exo.question || '')) {
      for (const other of ['explore le Canada (1534)', 'atteint l\'Amérique en 1492', 'invente l\'imprimerie vers 1450']) {
        if (choices.length < 4 && !choices.includes(other)) choices.push(other);
      }
    }
    if (choices.length >= 3) return { ...exo, choices, answerIndex: choices.indexOf(exo.choices[exo.answerIndex]) };
  }
  return exo;
}

export function applyProgramme(exercises, grade) {
  return exercises
    .map((exo) => prune(exo, grade))
    .filter((exo) => fitsGrade(exo, grade))
    .map((exo) => (grade === '6e' ? exo : tidy(exo)))
    .filter((exo) => !exo.pairs || exo.pairs.length >= 3);
}
