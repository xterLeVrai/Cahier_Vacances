/** Organisation et gestion de données (CE2 à CM2) et probabilités (CM1 et CM2). */
const LEVELS = ['facile', 'moyen', 'difficile'];

const SURVEYS = [
  { title: 'Fruits préférés de la classe', unit: 'choix', items: ['pomme', 'banane', 'fraise', 'poire'], ask: (x) => `Combien d’élèves ont choisi « ${x} » ?` },
  { title: 'Livres empruntés à la bibliothèque', unit: 'livres empruntés', items: ['lundi', 'mardi', 'jeudi', 'vendredi'], ask: (x) => `Combien de livres ont été empruntés le ${x} ?` },
  { title: 'Animaux observés au parc', unit: 'animaux', items: ['canard', 'pigeon', 'écureuil', 'cygne'], ask: (x) => `Combien de fois voit-on un ${x} dans ce relevé ?` },
  { title: 'Sport choisi au centre de loisirs', unit: 'enfants', items: ['vélo', 'natation', 'football', 'danse'], ask: (x) => `Combien d’enfants ont choisi « ${x} » ?` }
];

function question(grade, difficulty, n, text, good, wrong, explanation, hint) {
  const choices = [String(good), ...wrong.map(String)];
  const turn = n % choices.length;
  const rotated = [...choices.slice(turn), ...choices.slice(0, turn)];
  return {
    id: `don-${grade}-${difficulty}-${n}`, subject: 'maths', difficulty, type: 'qcm',
    question: text, choices: rotated, answerIndex: rotated.indexOf(String(good)),
    explanation, hint, illustration: '📊'
  };
}

function near(good) {
  return [2, -1, 5, -3, 10, 1].map((d) => good + d).filter((v) => v >= 0).slice(0, 3);
}

function tables(grade, d) {
  const scale = { ce2: 1, cm1: 4, cm2: 13 }[grade];
  return SURVEYS.flatMap((survey, s) => {
    // Quatre effectifs différents, pour qu'il n'y ait qu'un maximum et un minimum
    const values = [0, 1, 2, 3].map((i) => [7, 12, 4, 9][(i + s + d) % 4] * scale + d * 3 + s);
    const table = `${survey.title} — ${survey.items.map((x, i) => `${x} : ${values[i]}`).join(' ; ')}.`;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const i = (s + d) % 4;
    const j = (i + 1 + (d % 2)) % 4;
    const total = values.reduce((a, b) => a + b, 0);
    const best = survey.items[values.indexOf(max)];
    const read = [survey.ask(survey.items[i]), values[i], values.filter((v) => v !== values[i]), `On lit ${values[i]} en face de « ${survey.items[i]} ».`];
    const top = ['Qu’est-ce qui arrive en tête ?', best, survey.items.filter((x) => x !== best), `Le plus grand nombre est ${max}.`];
    const sum = [`Quel est le total de « ${survey.items[i]} » et « ${survey.items[j]} » ?`, values[i] + values[j], near(values[i] + values[j]), `${values[i]} + ${values[j]} = ${values[i] + values[j]}.`];
    const gap = ['Quel est l’écart entre le plus grand et le plus petit nombre ?', max - min, near(max - min), `${max} − ${min} = ${max - min}.`];
    const all = [`Combien y a-t-il ${/^[aeiouéè]/i.test(survey.unit) ? 'd’' : 'de '}${survey.unit} en tout ?`, total, near(total), `${values.join(' + ')} = ${total}.`];
    const chosen = [[read, top], [sum, gap], [gap, all]][d];
    return chosen.map(([q, good, wrong, why]) => [`${table} ${q}`, good, wrong.slice(0, 3), why]);
  });
}

// question | bonne réponse | 3 fausses | explication
const CHANCE = {
  cm1: [
    [
      'On lance un dé à six faces (1 à 6). Obtenir 7 est…|impossible|certain|possible|très probable|Aucune face ne porte le 7.',
      'On lance un dé à six faces (1 à 6). Obtenir un nombre plus petit que 7 est…|certain|impossible|peu probable|possible mais pas certain|Toutes les faces sont plus petites que 7.',
      'On lance une pièce. Obtenir « face », c’est…|une chance sur deux|une chance sur quatre|certain|impossible|Il y a deux côtés, et un seul est « face ».',
      'Un sac contient seulement des billes bleues. Tirer une bille bleue est…|certain|impossible|une chance sur deux|peu probable|Toutes les billes sont bleues.',
      'Un sac contient seulement des billes vertes. Tirer une bille rouge est…|impossible|certain|possible|très probable|Il n’y a aucune bille rouge.'
    ],
    [
      'Un sac contient 7 billes rouges et 2 billes bleues. Quelle couleur a-t-on le plus de chances de tirer ?|rouge|bleue|les deux autant|aucune des deux|Il y a plus de billes rouges.',
      'Un sac contient 4 billes rouges et 4 billes jaunes. Que peut-on dire ?|les deux couleurs ont autant de chances|le rouge a plus de chances|le jaune a plus de chances|le rouge est certain|Les deux couleurs sont en nombre égal.',
      'On lance un dé à six faces. Quel évènement a le plus de chances d’arriver ?|obtenir un nombre plus grand que 2|obtenir 6|obtenir 1|obtenir 1 ou 2|Quatre faces conviennent : 3, 4, 5 et 6.',
      'Une roue a 8 parts égales : 5 vertes et 3 orange. La flèche s’arrêtera plus probablement sur…|le vert|l’orange|les deux autant|aucune couleur|5 parts sur 8 sont vertes.',
      'Un sac contient 1 bille noire et 9 billes blanches. Tirer la noire est…|possible mais peu probable|impossible|certain|très probable|Une seule bille sur dix est noire.'
    ],
    [
      'Un sac contient 3 billes rouges et 5 billes bleues. Combien de chances a-t-on de tirer une rouge ?|3 chances sur 8|3 chances sur 5|5 chances sur 8|1 chance sur 3|Il y a 8 billes en tout, dont 3 rouges.',
      'On lance un dé à six faces. Combien de chances a-t-on d’obtenir un nombre pair ?|3 chances sur 6|2 chances sur 6|1 chance sur 6|4 chances sur 6|Les nombres pairs sont 2, 4 et 6.',
      'Dans quel sac a-t-on le plus de chances de tirer une bille rouge ?|2 rouges et 2 bleues|1 rouge et 3 bleues|1 rouge et 4 bleues|aucune rouge et 5 bleues|Dans ce sac, la moitié des billes est rouge.',
      'On tire une carte parmi 10 cartes numérotées de 1 à 10. Combien de chances a-t-on d’obtenir 10 ?|1 chance sur 10|10 chances sur 10|1 chance sur 2|1 chance sur 9|Une seule carte porte le 10.',
      'Une pièce est tombée 3 fois de suite sur « pile ». Au lancer suivant, « face » a…|une chance sur deux|plus de chances qu’avant|aucune chance|une chance sur quatre|La pièce ne se souvient pas des lancers précédents.'
    ]
  ],
  cm2: [
    [
      'On lance un dé à six faces. Combien de chances a-t-on d’obtenir 5 ou 6 ?|2 chances sur 6|1 chance sur 6|5 chances sur 6|2 chances sur 5|Deux faces conviennent sur six.',
      'Un sac contient 6 billes vertes et 4 jaunes. Combien de chances a-t-on de tirer une jaune ?|4 chances sur 10|4 chances sur 6|6 chances sur 10|1 chance sur 4|10 billes en tout, dont 4 jaunes.',
      'Une roue a 4 parts égales dont 1 bleue. Quelle est la chance de tomber sur le bleu ?|1 chance sur 4|1 chance sur 3|1 chance sur 2|3 chances sur 4|Une part sur quatre est bleue.',
      'Quel évènement est certain avec un dé à six faces ?|obtenir un nombre entre 1 et 6|obtenir un nombre pair|obtenir 6|obtenir 0|Toutes les faces sont entre 1 et 6.',
      'Quel évènement est impossible quand on lance deux pièces ?|obtenir trois « face »|obtenir deux « pile »|obtenir un « pile » et un « face »|obtenir deux « face »|Avec deux pièces, il y a au maximum deux « face ».'
    ],
    [
      'Sac A : 2 rouges et 3 bleues. Sac B : 3 rouges et 7 bleues. Où a-t-on le plus de chances de tirer une rouge ?|dans le sac A|dans le sac B|autant dans les deux|dans aucun|Dans A, 2 sur 5, soit 4 sur 10 : plus que 3 sur 10 dans B.',
      'Sac A : 1 rouge et 1 bleue. Sac B : 5 rouges et 5 bleues. Que peut-on dire pour le rouge ?|autant de chances dans les deux|plus de chances dans A|plus de chances dans B|le rouge est certain dans B|Dans les deux sacs, la moitié des billes est rouge.',
      'On lance un dé à six faces. Quel évènement a 1 chance sur 2 ?|obtenir un nombre impair|obtenir 2|obtenir plus de 4|obtenir moins de 6|Trois faces sur six sont impaires.',
      'Un sac contient 12 jetons dont 3 rouges. La chance de tirer un rouge est la même que…|1 chance sur 4|1 chance sur 3|3 chances sur 9|1 chance sur 2|3 sur 12, c’est 1 sur 4.',
      'Dans un sac de 20 billes, on a 1 chance sur 2 de tirer une verte. Combien y a-t-il de billes vertes ?|10|2|18|5|La moitié de 20 est 10.'
    ],
    [
      'On lance deux pièces. Combien de chances a-t-on d’obtenir deux « face » ?|1 chance sur 4|1 chance sur 2|1 chance sur 3|3 chances sur 4|Quatre résultats possibles : PP, PF, FP, FF.',
      'On lance deux pièces. Combien de chances a-t-on d’obtenir un « pile » et un « face » ?|2 chances sur 4|1 chance sur 4|1 chance sur 3|3 chances sur 4|PF et FP conviennent, sur quatre résultats.',
      'Une roue a 10 parts égales : 5 rouges, 3 bleues, 2 vertes. Quelle est la chance de ne pas tomber sur le rouge ?|5 chances sur 10|3 chances sur 10|2 chances sur 10|7 chances sur 10|3 bleues + 2 vertes = 5 parts.',
      'Un sac contient 4 billes rouges et 6 bleues. On veut 1 chance sur 2 de tirer une rouge. Que faire ?|ajouter 2 billes rouges|ajouter 2 billes bleues|enlever 1 rouge|ajouter 1 rouge|Il faut autant de rouges que de bleues : 6 et 6.',
      'On tire une carte parmi 8 cartes numérotées de 1 à 8. Combien de chances a-t-on d’obtenir un multiple de 3 ?|2 chances sur 8|3 chances sur 8|1 chance sur 8|4 chances sur 8|Seuls 3 et 6 conviennent.'
    ]
  ]
};

export function dataExercises(grade) {
  return LEVELS.flatMap((difficulty, d) => {
    let n = 0;
    const out = tables(grade, d).map(([q, good, wrong, why]) =>
      question(grade, difficulty, n++, q, good, wrong, why, 'Repère d’abord dans le tableau les nombres dont tu as besoin.'));
    for (const line of CHANCE[grade]?.[d] || []) {
      const [q, good, w1, w2, w3, why] = line.split('|');
      out.push(question(grade, difficulty, n++, q, good, [w1, w2, w3], why, 'Compte tous les résultats possibles, puis ceux qui conviennent.'));
    }
    return out;
  });
}
