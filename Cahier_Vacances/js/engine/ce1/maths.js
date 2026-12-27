/** CE1, programme de 2024 : nombres jusqu’à 1 000, quatre situations de calcul, fractions ≤ 1, monnaie, durées, longueurs, masses, données, géométrie. */
import { toolbox, qcm, write, matching, ordering, rows, facts, links, sorts, draw } from './tools.js';

const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
function under100(n) {
  if (n < 17) return UNITS[n];
  if (n < 20) return `dix-${UNITS[n - 10]}`;
  if (n < 70) { const u = n % 10; return TENS[Math.floor(n / 10)] + (u === 0 ? '' : u === 1 ? ' et un' : `-${UNITS[u]}`); }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${under100(n - 60)}`;
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${under100(n - 80)}`;
}
export function inWords(n) {
  if (n === 1000) return 'mille';
  if (n < 100) return under100(n);
  const c = Math.floor(n / 100);
  const r = n % 100;
  return `${c === 1 ? '' : `${UNITS[c]} `}cent${c > 1 && r === 0 ? 's' : ''}${r ? ` ${under100(r)}` : ''}`;
}

const near = (v, unit = '') => [v - 1, v + 1, v - 10, v + 10, v + 2, v - 2, v + 100].filter((x) => x >= 0).map((x) => `${x}${unit}`);
const number = (t, question, value, explanation, hint) => (t.int(0, 1)
  ? qcm(t, question, value, near(value), explanation, hint)
  : write(question, 'Réponse :', value, explanation, hint));
const clock = (h, m) => (m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`);
const euros = (c) => (c % 100 ? `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')} €` : `${c / 100} €`);

const NAMES = ['Lina', 'Noé', 'Jade', 'Adam', 'Zoé', 'Louis', 'Mila', 'Hugo', 'Emma', 'Tom', 'Sami', 'Nina', 'Léo', 'Inès'];
const THINGS = ['billes', 'images', 'perles', 'cartes', 'crayons', 'autocollants', 'coquillages', 'timbres', 'bonbons', 'cubes'];
const de = (word) => (/^[aeiouéh]/i.test(word) ? `d’${word}` : `de ${word}`);
const story = (t) => ({ who: t.pick(NAMES), what: t.pick(THINGS) });

const MAKERS = {
  facile: [
    (t) => { const n = t.int(17, 99); return qcm(t, `Quel nombre s’écrit « ${inWords(n)} » ?`, n, near(n), `« ${inWords(n)} » s’écrit ${n}.`); },
    (t) => { const n = t.int(101, 999); return qcm(t, `Dans ${n}, quel est le chiffre des dizaines ?`, Math.floor(n / 10) % 10, [n % 10, Math.floor(n / 100), (n % 10) + 1, (Math.floor(n / 10) % 10 + 1) % 10], `Dans ${n} : ${Math.floor(n / 100)} centaines, ${Math.floor(n / 10) % 10} dizaines et ${n % 10} unités.`, 'Les chiffres se lisent : centaines, dizaines, unités.'); },
    (t) => { const n = t.int(30, 998); return number(t, `Quel nombre vient juste après ${n} ?`, n + 1, `Après ${n} vient ${n + 1}.`, 'Ajoute 1.'); },
    (t) => { const n = t.int(30, 999); return number(t, `Quel nombre vient juste avant ${n} ?`, n - 1, `Avant ${n} vient ${n - 1}.`, 'Enlève 1.'); },
    (t) => { const a = t.int(2, 9); const b = t.int(2, 9); return number(t, `Combien font ${a} + ${b} ?`, a + b, `${a} + ${b} = ${a + b}.`, 'Pense à tes tables d’addition.'); },
    (t) => { const a = t.int(2, 9); const b = t.int(2, 9); return number(t, `Combien font ${a + b} − ${a} ?`, b, `${a + b} − ${a} = ${b}, car ${a} + ${b} = ${a + b}.`, 'Cherche ce qu’il faut ajouter.'); },
    (t) => { const a = t.pick([2, 3, 4, 5, 10]); const b = t.int(2, 10); return number(t, `Combien font ${a} × ${b} ?`, a * b, `${a} × ${b} = ${a * b}.`, `C’est la table de ${a}.`); },
    (t) => { const a = t.int(2, 9) * 10 + t.int(0, 9); return number(t, `Combien font ${a} + 10 ?`, a + 10, `${a} + 10 = ${a + 10}.`, 'Une dizaine de plus.'); },
    (t) => { const { who, what } = story(t); const a = t.int(5, 30); const b = t.int(2, 15); return number(t, `${who} a ${a} ${what} et en gagne ${b}. Combien en a ${who} maintenant ?`, a + b, `${a} + ${b} = ${a + b}.`, 'On gagne : on ajoute.'); },
    (t) => { const { who, what } = story(t); const a = t.int(10, 30); const b = t.int(2, 9); return number(t, `${who} a ${a} ${what} et en perd ${b}. Combien en reste-t-il ?`, a - b, `${a} − ${b} = ${a - b}.`, 'On perd : on enlève.'); },
    (t) => { const h = t.int(1, 11); return qcm(t, `Le matin, il est ${h} h. Quelle heure sera-t-il une heure plus tard ?`, `${h + 1} h`, [`${h} h`, `${h + 2} h`, `${h - 1 || 12} h`, `${h} h 30`], `${h} h + 1 h = ${h + 1} h.`); },
    (t) => { const d = t.pick([2, 3, 4, 5, 6, 8, 10]); return qcm(t, `Une tarte est coupée en ${d} parts égales. Tu en prends une. Quelle fraction de la tarte as-tu ?`, `1/${d}`, [2, 3, 4, 5, 6, 8, 10].filter((x) => x !== d).map((x) => `1/${x}`), `Une part sur ${d} : 1/${d}.`, 'Le nombre du bas compte toutes les parts.'); }
  ],
  moyen: [
    (t) => { const n = t.int(101, 999); return qcm(t, `Quel nombre s’écrit « ${inWords(n)} » ?`, n, [...near(n), n + 100, n - 100], `« ${inWords(n)} » s’écrit ${n}.`, 'Commence par les centaines.'); },
    (t) => { const n = t.int(101, 999); return qcm(t, `Comment écrit-on ${n} en lettres ?`, inWords(n), [n + 1, n + 10, n - 1, n - 10, n > 899 ? n - 100 : n + 100].map(inWords), `${n} s’écrit « ${inWords(n)} ».`); },
    (t) => { const c = t.int(1, 9); const d = t.int(0, 9); const u = t.int(0, 9); const n = c * 100 + d * 10 + u; return number(t, `Calcule : ${c * 100} + ${d * 10} + ${u}`, n, `${c} centaines, ${d} dizaines, ${u} unités : ${n}.`, 'Additionne centaines, dizaines et unités.'); },
    (t) => { const a = t.int(12, 79); const b = t.pick([9, 19]); return number(t, `Calcule de tête : ${a} + ${b}`, a + b, `${a} + ${b} = ${a} + ${b + 1} − 1 = ${a + b}.`, `Ajoute ${b + 1}, puis enlève 1.`); },
    (t) => { const a = t.int(20, 99); return number(t, `Calcule de tête : ${a} − 9`, a - 9, `${a} − 10 + 1 = ${a - 9}.`, 'Enlève 10, puis ajoute 1.'); },
    (t) => { const a = t.int(2, 8) * 100 + t.int(0, 99); const k = t.pick([20, 30, 40, 100, 200]); return number(t, `Calcule : ${a} + ${k}`, a + k, `${a} + ${k} = ${a + k}.`, 'Ajoute des dizaines ou des centaines entières.'); },
    (t) => { const a = t.int(123, 599); const b = t.int(114, 399); return write(`Pose et calcule : ${a} + ${b}`, '=', a + b, `${a} + ${b} = ${a + b}.`, 'Commence par les unités et n’oublie pas la retenue.'); },
    (t) => { const a = t.pick([2, 3, 4, 5, 6, 10]); const b = t.int(2, 10); return write(`Complète : ${a} × … = ${a * b}`, 'Le nombre qui manque :', b, `${a} × ${b} = ${a * b}.`, `Récite la table de ${a}.`); },
    (t) => { const a = t.int(12, 99); return number(t, `Combien font ${a} × 10 ?`, a * 10, `${a} dizaines, c’est ${a * 10}.`, 'Chaque unité devient une dizaine.'); },
    (t) => { const { who, what } = story(t); const other = t.pick(NAMES.filter((n) => n !== who)); const a = t.int(15, 60); const d = t.int(3, 12); return number(t, `${who} a ${a} ${what}. ${other} en a ${d} de plus. Combien en a ${other} ?`, a + d, `${a} + ${d} = ${a + d}.`, '« de plus » : on ajoute à ce qu’a le premier.'); },
    (t) => { const n = t.int(2, 6); const k = t.pick([2, 3, 4, 5, 10]); const what = t.pick(THINGS); return number(t, `Il y a ${n} sachets de ${k} ${what}. Combien cela fait-il en tout ?`, n * k, `${n} × ${k} = ${n * k}.`, `C’est ${n} fois ${k}.`); },
    (t) => { const h = t.int(1, 11); const m = t.pick([15, 30, 45]); const words = m === 15 ? `${h} heures et quart` : m === 30 ? `${h} heures et demie` : `${h + 1} heures moins le quart`; const say = words.replace(/^1 heures/, '1 heure'); return qcm(t, `Comment écrit-on « ${say} » (le matin) ?`, clock(h, m), [clock(h, 15), clock(h, 30), clock(h, 45), clock(h + 1, 45), clock(h + 1, 15)], `« ${say} » : ${clock(h, m)}.`, 'Un quart d’heure = 15 minutes, une demi-heure = 30 minutes.'); },
    (t) => { const h = t.int(13, 23); const part = h < 19 ? 'de l’après-midi' : 'du soir'; return qcm(t, `${h} h, c’est comme…`, `${h - 12} h ${part}`, [h - 11, h - 13 || 12, h - 10].map((x) => `${x} h ${part}`), `${h} − 12 = ${h - 12}.`, 'Après midi, enlève 12.'); },
    (t) => { const p = t.int(1, 9); const c = t.pick([10, 20, 50, 30]); return qcm(t, `Combien font ${p} € et ${c} centimes ?`, euros(p * 100 + c), [euros(p * 100 + c / 10), euros(c * 100 + p), euros((p + 1) * 100 + c), euros((p + c) * 100)], `${p} € et ${c} centimes s’écrit ${euros(p * 100 + c)}.`, 'La virgule sépare les euros des centimes.'); },
    (t) => { const d = t.pick([3, 4, 5, 6, 8, 10]); const k = t.int(2, d - 1); return qcm(t, `Un gâteau a ${d} parts égales. On en mange ${k}. Quelle fraction a été mangée ?`, `${k}/${d}`, [`${d - k}/${d}`, `1/${d}`, `${k}/${d + 2}`, `${d}/${d}`, `1/${k}`], `${k} parts sur ${d} : ${k}/${d}.`, 'En bas : toutes les parts. En haut : les parts mangées.'); },
    (t) => { const list = t.shuffle([t.int(100, 299), t.int(300, 499), t.int(500, 699), t.int(700, 999)]); return ordering(`Range du plus petit au plus grand : ${list.join(', ')}.`, [...list].sort((a, b) => a - b).map(String), 'Compare d’abord les centaines.'); }
  ],
  difficile: [
    (t) => { const a = t.int(300, 999); const b = t.int(105, a - 100); return write(`Pose et calcule : ${a} − ${b}`, '=', a - b, `${a} − ${b} = ${a - b}. Vérification : ${a - b} + ${b} = ${a}.`, 'Commence par les unités.'); },
    (t) => { const a = t.int(150, 690); const b = t.int(35, 299); return write(`Pose et calcule : ${a} + ${b}`, '=', a + b, `${a} + ${b} = ${a + b}.`, 'Aligne unités, dizaines et centaines.'); },
    (t) => { const a = t.int(11, 19); const k = t.int(2, 6); return number(t, `Calcule : ${a} × ${k}`, a * k, `${a} × ${k} = (10 × ${k}) + (${a - 10} × ${k}) = ${a * k}.`, `Coupe ${a} en 10 + ${a - 10}.`); },
    (t) => { const a = t.pick([6, 7, 8, 9]); const b = t.int(2, 9); return number(t, `Combien font ${a} × ${b} ?`, a * b, `${a} × ${b} = ${a * b}.`, `Pense à ${b} × ${a}.`); },
    (t) => { const { who, what } = story(t); const a = t.int(40, 90); const b = t.int(5, 25); const c = t.int(5, 25); return number(t, `${who} a ${a} ${what}. ${who} en donne ${b}, puis en reçoit ${c}. Combien en a ${who} à la fin ?`, a - b + c, `${a} − ${b} = ${a - b}, puis ${a - b} + ${c} = ${a - b + c}.`, 'Fais un calcul après l’autre.'); },
    (t) => { const n = t.int(2, 5); const k = t.int(3, 9); const e = t.int(2, 9); const what = t.pick(THINGS); return number(t, `On a ${n} boîtes de ${k} ${what} et ${e} ${what} en plus. Combien ${de(what)} en tout ?`, n * k + e, `${n} × ${k} = ${n * k}, puis ${n * k} + ${e} = ${n * k + e}.`, 'Compte d’abord les boîtes.'); },
    (t) => { const { who, what } = story(t); const other = t.pick(NAMES.filter((n) => n !== who)); const a = t.int(40, 99); const b = t.int(12, a - 8); return number(t, `${who} a ${a} ${what} et ${other} en a ${b}. Combien ${who} en a-t-${/^(Lina|Jade|Zoé|Mila|Emma|Nina|Inès)$/.test(who) ? 'elle' : 'il'} de plus que ${other} ?`, a - b, `${a} − ${b} = ${a - b}.`, 'Cherche l’écart entre les deux.'); },
    (t) => { const n = t.pick([2, 3, 4, 5, 6]); const each = t.int(3, 9); const what = t.pick(THINGS); return number(t, `On partage ${n * each} ${what} entre ${n} enfants, à parts égales. Combien chacun en reçoit-il ?`, each, `${n} × ${each} = ${n * each}.`, `Cherche dans la table de ${n}.`); },
    (t) => { const h = t.int(8, 17); const m = t.pick([0, 15, 30]); const d = t.pick([15, 30, 45, 60]); const end = h * 60 + m + d; return qcm(t, `Une activité commence à ${clock(h, m)} et dure ${d} minutes. À quelle heure finit-elle ?`, clock(Math.floor(end / 60), end % 60), [end + 15, end - 15, end + 60, end + 30].map((x) => clock(Math.floor(x / 60), x % 60)), `${clock(h, m)} + ${d} min = ${clock(Math.floor(end / 60), end % 60)}.`, '60 minutes font 1 heure.'); },
    (t) => { const paid = t.pick([5, 10, 20]); const a = t.int(1, paid - 3); const b = t.int(1, paid - a - 1); return number(t, `Tu achètes un livre à ${a} € et un jeu à ${b} €. Tu paies avec un billet de ${paid} €. Combien d’euros te rend-on ?`, paid - a - b, `${a} + ${b} = ${a + b} et ${paid} − ${a + b} = ${paid - a - b}.`, 'Additionne les deux prix d’abord.'); },
    (t) => { const d = t.pick([3, 4, 5, 6, 8, 10]); const [a, b] = t.shuffle(Array.from({ length: d - 1 }, (_, i) => i + 1)).slice(0, 2); const big = Math.max(a, b); return qcm(t, `Quelle fraction est la plus grande : ${a}/${d} ou ${b}/${d} ?`, `${big}/${d}`, [`${Math.min(a, b)}/${d}`, 'elles sont égales'], `Les parts ont la même taille : ${big} parts, c’est plus.`, 'Compare le nombre du haut.'); },
    (t) => { const [a, b] = t.shuffle([2, 3, 4, 5, 6, 8, 10]).slice(0, 2); return qcm(t, `Quelle part est la plus grande : 1/${a} ou 1/${b} d’une même pizza ?`, `1/${Math.min(a, b)}`, [`1/${Math.max(a, b)}`, 'elles sont égales'], 'Plus on coupe de parts, plus chaque part est petite.'); },
    (t) => { const days = ['lundi', 'mardi', 'jeudi', 'vendredi']; const v = t.shuffle([t.int(2, 5), t.int(6, 9), t.int(10, 13), t.int(14, 18)]); const table = days.map((d, i) => `${d} : ${v[i]}`).join(' ; '); const kind = t.int(0, 2); if (kind === 0) return qcm(t, `Livres prêtés à la bibliothèque. ${table}. Quel jour en a-t-on prêté le plus ?`, days[v.indexOf(Math.max(...v))], days, `Le plus grand nombre est ${Math.max(...v)}.`, 'Cherche le plus grand nombre.'); const [i, j] = v[0] > v[1] ? [0, 1] : [1, 0]; return kind === 1 ? number(t, `Livres prêtés. ${table}. Combien de livres ${days[i]} et ${days[j]} réunis ?`, v[0] + v[1], `${v[0]} + ${v[1]} = ${v[0] + v[1]}.`) : number(t, `Livres prêtés. ${table}. Combien de livres de plus ${days[i]} que ${days[j]} ?`, v[i] - v[j], `${v[i]} − ${v[j]} = ${v[i] - v[j]}.`); },
    (t) => { const n = t.int(2, 9) * 100 + t.int(1, 99); return write(`Quelle est la centaine entière juste avant ${n} ?`, 'La centaine :', Math.floor(n / 100) * 100, `${Math.floor(n / 100) * 100} < ${n} < ${Math.floor(n / 100) * 100 + 100}.`, 'Une centaine entière finit par 00.'); }
  ]
};

/* ---------- Géométrie et mesures ---------- */
const UNIT_LENGTH = rows('la distance entre deux villes:en kilomètres|la hauteur d’une porte:en mètres|la longueur d’une trousse:en centimètres|la longueur d’une gomme:en centimètres|la longueur d’une piscine:en mètres|le trajet d’un avion:en kilomètres|la largeur d’un cahier:en centimètres|la hauteur d’un immeuble:en mètres|la longueur d’une rivière:en kilomètres|la longueur d’une cour d’école:en mètres|la taille d’un doigt:en centimètres');
const HEAVY = rows('une pomme:environ 150 g|une plume:moins de 1 g|un paquet de farine:1 kg|un chat adulte:environ 4 kg|un enfant de 7 ans:environ 25 kg|une voiture:environ 1 000 kg|un œuf:environ 60 g|une tablette de chocolat:environ 100 g|un cartable rempli:environ 4 kg');
const WEIGH_UNIT = rows('une cerise:en grammes|un sac de pommes de terre:en kilogrammes|une lettre:en grammes|un gros chien:en kilogrammes|une gomme:en grammes|un adulte:en kilogrammes|un bonbon:en grammes|une valise pleine:en kilogrammes|un crayon:en grammes|une machine à laver:en kilogrammes');
const SHAPE_FACTS = rows('le carré:4 côtés égaux et 4 angles droits|le rectangle:4 angles droits, 2 grands côtés et 2 petits côtés|le cercle:tous ses points à la même distance du centre|le triangle rectangle:3 côtés et un angle droit|le pentagone:5 côtés|l’hexagone:6 côtés');
const SOLIDS = rows('le cube:6 faces carrées|la boule:aucune face plate|le cylindre:deux faces en forme de disque et peut rouler|le cône:un disque et une pointe|la pyramide:des faces triangulaires qui se rejoignent en un sommet|le pavé droit:6 faces rectangulaires');
const OBJECTS = rows('un dé:le cube|une orange:la boule|une boîte de conserve:le cylindre|un chapeau pointu de fête:le cône|une boîte de chaussures:le pavé droit|une pyramide d’Égypte:la pyramide|une bille:la boule|un tube de colle:le cylindre|une brique:le pavé droit|un morceau de sucre cubique:le cube|un ballon de foot:la boule|un rouleau d’essuie-tout:le cylindre|un cornet de glace:le cône|un livre fermé:le pavé droit');
const TOOLS = rows('la règle:tracer un trait droit|l’équerre:vérifier un angle droit|le compas:tracer un cercle|la toise:mesurer la taille d’une personne|la balance:mesurer une masse|l’horloge:lire l’heure|le calendrier:repérer les dates|le chronomètre:mesurer une durée|le papier calque:recopier une figure');
const SYM = { oui: ['A', 'H', 'M', 'O', 'T', 'V', 'X', 'U', 'E', 'D', 'W', 'Y'], non: ['F', 'G', 'J', 'L', 'P', 'R', 'S', 'N', 'Z', 'Q'] };

const GEO_DRAW = {
  facile: [
    (t) => { const good = t.pick(SYM.oui); return qcm(t, 'Quelle lettre majuscule a un axe de symétrie ?', good, t.shuffle(SYM.non).slice(0, 3), `On peut plier la lettre ${good} en deux moitiés qui se superposent.`, 'Imagine que tu plies la lettre.'); },
    (t) => { const prep = t.pick([['au-dessus', 'en dessous'], ['devant', 'derrière'], ['à gauche', 'à droite'], ['sur', 'sous'], ['près', 'loin'], ['dedans', 'dehors'], ['en haut', 'en bas']]); const i = t.int(0, 1); return qcm(t, `Pour se repérer : quel est le contraire de « ${prep[i]} » ?`, prep[1 - i], ['au-dessus', 'en dessous', 'devant', 'derrière', 'à gauche', 'à droite', 'sur', 'sous', 'près', 'loin', 'dedans', 'dehors', 'en haut', 'en bas'].filter((w) => w !== prep[i]), `Le contraire de « ${prep[i]} » est « ${prep[1 - i]} ».`); }
  ],
  moyen: [
    (t) => { const a = t.int(2, 15); const b = a + t.int(2, 12); return number(t, `Un trait mesure ${a} cm, un autre ${b} cm. De combien de centimètres le second est-il plus long ?`, b - a, `${b} − ${a} = ${b - a} cm.`, 'Cherche l’écart.'); },
    (t) => { const x = t.int(1, 4); const y = t.int(1, 4); const r = t.int(1, 4); const u = t.int(1, 3); return qcm(t, `Un robot est sur la case (colonne ${x}, ligne ${y}). Il avance de ${r} case${r > 1 ? 's' : ''} vers la droite puis de ${u} vers le haut. Où arrive-t-il ? (Les lignes se comptent de bas en haut.)`, `colonne ${x + r}, ligne ${y + u}`, [`colonne ${y + u}, ligne ${x + r}`, `colonne ${x + u}, ligne ${y + r + 1}`, `colonne ${x + r + 1}, ligne ${y + u}`, `colonne ${x + r}, ligne ${y + u + 1}`], `${x} + ${r} = ${x + r} et ${y} + ${u} = ${y + u}.`, 'La droite change la colonne, le haut change la ligne.'); },
    (t) => { const m = t.int(2, 9); return write(`Complète : ${m} m = … cm`, 'En cm :', m * 100, `1 m = 100 cm, donc ${m} m = ${m * 100} cm.`, 'Un mètre vaut 100 cm.'); },
    (t) => { const k = t.int(1, 9); return write(`Complète : ${k} kg = … g`, 'En g :', [k * 1000, `${k} 000`], `1 kg = 1 000 g.`, 'Un kilogramme vaut 1 000 grammes.'); }
  ],
  difficile: [
    (t) => { const m = t.int(1, 8); const c = t.int(1, 99); return number(t, `Combien de centimètres font ${m} m et ${c} cm ?`, m * 100 + c, `${m * 100} + ${c} = ${m * 100 + c} cm.`, '1 m = 100 cm.'); },
    (t) => { const g = t.int(1, 9) * 100; return number(t, `Un paquet pèse ${g} g. Combien de grammes faut-il ajouter pour faire 1 kg ?`, 1000 - g, `${g} + ${1000 - g} = 1 000 g.`, '1 kg = 1 000 g.'); },
    (t) => { const a = t.int(2, 9) * 10; const b = t.int(1, 9); const c = t.int(2, 9) * 10; return number(t, `Un ruban mesure ${a + b} cm. On coupe ${c > a ? b : c} cm. Combien de centimètres reste-t-il ?`, a + b - (c > a ? b : c), `${a + b} − ${c > a ? b : c} = ${a + b - (c > a ? b : c)} cm.`, 'On enlève la partie coupée.'); },
    (t) => { const list = t.shuffle([[`${t.int(2, 9)} cm`, 1], [`${t.int(20, 90)} cm`, 2], ['1 m', 3], [`${t.int(2, 9)} m`, 4], [`${t.int(1, 9)} km`, 5]]).slice(0, 4).sort((p, q) => p[1] - q[1]).map((p) => p[0]); return ordering(`Range de la plus courte à la plus longue : ${t.shuffle(list).join(', ')}.`, list, 'cm, puis m, puis km.'); }
  ]
};

export function mathsExercises() {
  const out = [];
  Object.entries(MAKERS).forEach(([level, makers], i) => out.push(...draw(toolbox(901 + i * 13), makers, 165, level).map((e) => ({ ...e, subject: 'maths' }))));

  const t = toolbox(4211);
  const geo = [
    ...facts(t, UNIT_LENGTH, { ask: (k) => `En quelle unité mesure-t-on ${k} ?`, hint: 'mm, cm, m ou km ?' }),
    ...facts(t, HEAVY, { ask: (k) => `Combien pèse ${k} ?`, askLevel: 'difficile', explain: (k, v) => `${k[0].toUpperCase()}${k.slice(1)} pèse ${v}.` }),
    ...facts(t, WEIGH_UNIT, { ask: (k) => `En quelle unité pèse-t-on ${k} ?`, askLevel: 'facile', hint: 'Grammes pour le léger, kilogrammes pour le lourd.' }),
    ...facts(t, SHAPE_FACTS, { ask: (k) => `Qu’est-ce qui décrit ${k} ?`, back: (v) => `Quelle figure a ${v} ?` }),
    ...facts(t, SOLIDS, { ask: (k) => `Qu’est-ce qui décrit ${k} ?`, back: (v) => (v.startsWith('aucune') ? 'Quel solide n’a aucune face plate ?' : `Quel solide a ${v} ?`), askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, OBJECTS, { ask: (k) => `À quel solide ressemble ${k} ?` }),
    ...facts(t, TOOLS, { ask: (k) => `À quoi sert ${k} ?`, back: (v) => `Quel instrument sert à ${v} ?`, backLevel: 'facile' }),
    ...links(t, OBJECTS, 'Associe chaque objet au solide.', 8, 'moyen'),
    ...links(t, TOOLS, 'Associe chaque instrument à son usage.', 6),
    ...sorts(t, 'Grammes ou kilogrammes ?', [['En grammes', ['une cerise', 'un bonbon', 'une gomme', 'une lettre', 'un crayon', 'une plume']], ['En kilogrammes', ['un adulte', 'un gros chien', 'une valise pleine', 'un vélo', 'un sac de pommes de terre', 'une table']]], 5),
    ...sorts(t, 'La lettre a-t-elle un axe de symétrie ?', [['Oui', SYM.oui], ['Non', SYM.non]], 8, 'difficile'),
    ...[['Le cube', 'faces', 6], ['Le cube', 'sommets', 8], ['Le cube', 'arêtes', 12], ['Le pavé droit', 'faces', 6], ['Le pavé droit', 'sommets', 8], ['Le pavé droit', 'arêtes', 12], ['La pyramide à base carrée', 'faces', 5], ['La pyramide à base carrée', 'sommets', 5], ['La pyramide à base carrée', 'arêtes', 8]]
      .map(([s, part, n]) => ({ ...qcm(t, `${s} : combien a-t-il de ${part} ?`.replace('pyramide à base carrée : combien a-t-il', 'pyramide à base carrée : combien a-t-elle'), n, [4, 5, 6, 8, 10, 12], `${s} a ${n} ${part}.`, 'Imagine le solide dans ta main.'), difficulty: part === 'arêtes' ? 'difficile' : 'moyen' }))
  ];
  Object.entries(GEO_DRAW).forEach(([level, makers], i) => geo.push(...draw(toolbox(5501 + i * 17), makers, level === 'facile' ? 24 : 32, level)));
  return [...out, ...geo.map((e) => ({ ...e, subject: 'geometrie' }))];
}

export { matching };
