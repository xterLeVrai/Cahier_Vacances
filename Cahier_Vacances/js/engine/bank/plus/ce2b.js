/** CE2, compléments : fractions, passé composé, symétrie (programme du cycle 2 de 2024). */
import { ligne, serie, rubrique, conjugaison } from './outils.js';

const part = (seed, count, max) => serie(seed, count, (t) => {
  const d = t.int(3, max);
  const n = t.int(1, d - 1);
  const thing = t.pick(['Une tarte', 'Un gâteau', 'Une pizza', 'Une tablette de chocolat', 'Une bande de papier', 'Un ruban']);
  const eaten = t.int(0, 1) === 0;
  const good = eaten ? `${n}/${d}` : `${d - n}/${d}`;
  return ligne(`${thing} est partagé${/^Une/.test(thing) ? 'e' : ''} en ${d} parts égales. On en prend ${n}. Quelle fraction ${eaten ? 'a-t-on prise' : 'reste-t-il'} ?`, good, [eaten ? `${d - n}/${d}` : `${n}/${d}`, `${d}/${d}`, `${n}/${d + 1}`, `1/${d}`, `${n + 1}/${d}`], `Il y a ${d} parts : ${eaten ? `on en prend ${n}` : `il en reste ${d} − ${n} = ${d - n}`}, soit ${good}.`);
});

const compare = (seed, count) => serie(seed, count, (t) => {
  const d = t.int(5, 12);
  const set = new Set();
  while (set.size < 4) set.add(t.int(1, d));
  const nums = [...set];
  const big = t.int(0, 1) === 0;
  const good = big ? Math.max(...nums) : Math.min(...nums);
  return ligne(`Quelle fraction est la plus ${big ? 'grande' : 'petite'} : ${nums.map((n) => `${n}/${d}`).join(', ')} ?`, `${good}/${d}`, nums.map((n) => `${n}/${d}`), `Les parts ont la même taille : on compare les numérateurs.`);
});

const unitaires = (seed, count) => serie(seed, count, (t) => {
  const set = new Set();
  while (set.size < 4) set.add(t.int(2, 12));
  const dens = [...set];
  const big = t.int(0, 1) === 0;
  const good = big ? Math.min(...dens) : Math.max(...dens);
  return ligne(`Quelle part est la plus ${big ? 'grande' : 'petite'} : ${dens.map((d) => `1/${d}`).join(', ')} ?`, `1/${good}`, dens.map((d) => `1/${d}`), `Plus on coupe en parts nombreuses, plus chaque part est petite.`);
});

const calcul = (seed, count, sign) => serie(seed, count, (t) => {
  const d = t.int(4, 12);
  const a = t.int(2, d - 1);
  const b = sign === '+' ? t.int(1, Math.max(1, d - a)) : t.int(1, a - 1);
  const r = sign === '+' ? a + b : a - b;
  return ligne(`Calcule : ${a}/${d} ${sign} ${b}/${d}`, `${r}/${d}`, [`${r}/${d * 2}`, `${r + 1}/${d}`, `${Math.abs(r - 1)}/${d}`, `${sign === '+' ? Math.abs(a - b) : a + b}/${d}`, `${r}/${d + 1}`], `Même dénominateur : on calcule ${a} ${sign} ${b} = ${r}, et on garde ${d}.`);
});

const longueur = (seed, count) => serie(seed, count, (t) => {
  const d = t.pick([2, 3, 4, 5, 6, 8, 10]);
  const unit = t.int(2, 10);
  const n = t.int(1, d - 1);
  const total = d * unit;
  return ligne(`Une bande mesure ${total} cm. ${d === 2 ? 'Combien mesure la moitié de cette bande ?' : `Quelle longueur représente la fraction ${n}/${d} de cette bande ?`}`, `${n * unit} cm`, [`${unit === n * unit ? 2 * unit : unit} cm`, `${n * unit + unit} cm`, `${total - n} cm`, `${n + d} cm`, `${n * unit + 2} cm`], `1/${d} de ${total} cm, c’est ${unit} cm ; ${n}/${d}, c’est ${n} × ${unit} = ${n * unit} cm.`);
});

const PC = {
  être: 'ai été,as été,a été,avons été,avez été,ont été',
  avoir: 'ai eu,as eu,a eu,avons eu,avez eu,ont eu',
  chanter: 'ai chanté,as chanté,a chanté,avons chanté,avez chanté,ont chanté',
  faire: 'ai fait,as fait,a fait,avons fait,avez fait,ont fait',
  dire: 'ai dit,as dit,a dit,avons dit,avez dit,ont dit',
  voir: 'ai vu,as vu,a vu,avons vu,avez vu,ont vu',
  prendre: 'ai pris,as pris,a pris,avons pris,avez pris,ont pris',
  pouvoir: 'ai pu,as pu,a pu,avons pu,avez pu,ont pu',
  vouloir: 'ai voulu,as voulu,a voulu,avons voulu,avez voulu,ont voulu',
  jouer: 'ai joué,as joué,a joué,avons joué,avez joué,ont joué'
};

export default [
  rubrique('maths', 'facile', '# Le nombre du bas dit en combien de parts égales on partage.', part(11, 35, 8), unitaires(12, 15),
    'F|Comment s’écrit « {} » en chiffres ?|Comment se lit la fraction {} ?|un demi : 1/2 / un tiers : 1/3 / un quart : 1/4 / un cinquième : 1/5 / un sixième : 1/6 / un huitième : 1/8 / un dixième : 1/10 / deux tiers : 2/3 / trois quarts : 3/4 / deux cinquièmes : 2/5 / cinq sixièmes : 5/6 / sept dixièmes : 7/10|Associe chaque fraction à son nom.'),
  rubrique('maths', 'moyen', '# Avec le même dénominateur, on ne change que le nombre du haut.', compare(13, 20), calcul(14, 20, '+'), calcul(15, 15, '−')),
  rubrique('maths', 'difficile', '# Partage d’abord la longueur, puis prends le nombre de parts demandé.', longueur(16, 30),
    'F|Quelle fraction est égale à {} ?|Quelle autre écriture correspond à {} ?|1/2 : 5/10 / 1/5 : 2/10 / 1/4 : 2/8 / 1/3 : 2/6 / 3/4 : 6/8 / 2/3 : 4/6 / 3/5 : 6/10 / 1/6 : 2/12|Associe les fractions égales.'),
  rubrique('francais', 'moyen', '# Passé composé : « avoir » au présent, puis le participe passé.', conjugaison(21, 40, 'au passé composé', PC)),
  rubrique('francais', 'facile',
    'F|Quel est le participe passé de « {} » ?|De quel verbe vient le participe passé « {} » ?|être : été / avoir : eu / faire : fait / dire : dit / voir : vu / prendre : pris / venir : venu / pouvoir : pu / vouloir : voulu / aller : allé / mettre : mis / lire : lu|Associe chaque verbe à son participe passé.'),
  rubrique('geometrie', 'facile',
    'F|Combien d’axes de symétrie possède {} ?||un carré : 4 / un rectangle (non carré) : 2 / un triangle équilatéral : 3 / un triangle isocèle (non équilatéral) : 1 / un losange (non carré) : 2|',
    'La lettre A a un axe de symétrie. Comment est-il placé ?|à la verticale|à l’horizontale|en diagonale|il y en a quatre|Plie la lettre au milieu, de haut en bas.',
    'La lettre B a un axe de symétrie. Comment est-il placé ?|à l’horizontale|à la verticale|en diagonale|il n’y en a pas|Le haut et le bas se superposent.',
    'T|Cette lettre a-t-elle un axe de symétrie ?|Oui : A / M / T / E|Non : F / G / P / R')
].join('\n');
