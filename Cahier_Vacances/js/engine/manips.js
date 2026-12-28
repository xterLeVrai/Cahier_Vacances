/** Manipulations : balance, abaque, verre doseur, géoplan. L va de 0 (CE2 facile) à 4 (CM2 difficile). */
const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[int(0, arr.length - 1)];
const fr = (v) => (Math.round(v * 1000) / 1000).toLocaleString('fr-FR');

export function balance(L) {
  const target = L === 0 ? int(3, 40) * 10 : L === 1 ? int(12, 99) * 10 : int(105, 395) * 5;
  const kilos = L >= 3 && target >= 1000;
  const label = kilos ? `${fr(target / 1000)} kg` : `${fr(target)} g`;
  return {
    type: 'balance', target, weights: [1000, 500, 200, 100, 50, 20, 10, 5].filter((w) => w <= 500 || target >= 1000).filter((w) => w > 5 || L >= 2),
    key: String(target), illustration: '⚖️', question: `Équilibre la balance avec ${label}.`,
    hint: kilos ? '1 kg, c’est 1 000 g. Commence par les plus grosses masses.' : 'Commence par les plus grosses masses, puis complète avec les petites.',
    explanation: `Il fallait poser ${fr(target)} g sur le plateau${kilos ? ` (${label})` : ''}. Plusieurs combinaisons sont possibles.`
  };
}

export function abacus(L) {
  // columns : valeur de chaque tige, en centièmes pour éviter les erreurs d'arrondi
  const columns = [[10000, 1000, 100], [100000, 10000, 1000, 100], [1000000, 100000, 10000, 1000, 100], [100000, 10000, 1000, 100, 10, 1], [100000, 10000, 1000, 100, 10, 1]][L];
  const names = { 1000000: 'DM', 100000: 'M', 10000: 'C', 1000: 'D', 100: 'U', 10: 'dixièmes', 1: 'centièmes' };
  const step = columns[columns.length - 1];
  let target = int(Math.ceil(columns[0] / step), Math.floor((columns[0] * 9) / step)) * step + 0;
  if (target % (step * 10) === 0) target += step * int(1, 9);
  const value = fr(target / 100);
  const units = Math.floor(target / 100);
  let question = `Affiche le nombre ${value} sur l’abaque.`;
  if (L === 1 || L === 2) {
    const tens = Math.floor(units / 10);
    question = `Affiche sur l’abaque le nombre qui contient ${fr(tens)} dizaines et ${units % 10} unités.`;
  }
  return {
    type: 'abacus', target, columns: columns.map((v) => ({ v, name: names[v] })), key: `${target}`, illustration: '🧮', question,
    hint: 'Chaque tige porte au plus 9 perles : M pour milliers, C pour centaines, D pour dizaines, U pour unités.',
    explanation: `Le nombre à afficher était ${value}.`
  };
}

export function jug(L) {
  const cfg = [
    { max: 1000, step: 100, major: 500 },
    { max: 1000, step: 50, major: 250 },
    { max: 1000, step: 50, major: 250 },
    { max: 2000, step: 100, major: 500 },
    { max: 2000, step: 50, major: 500 }
  ][L];
  let target = int(1, cfg.max / cfg.step - 1) * cfg.step;
  let label = `${fr(target)} mL`;
  if (L >= 1 && Math.random() < 0.6) {
    const options = L === 1 ? [[250, 'un quart de litre'], [500, 'un demi-litre'], [750, 'trois quarts de litre']]
      : L === 2 ? [[250, 'un quart de litre'], [750, 'trois quarts de litre'], [300, '30 cL'], [500, '50 cL']]
        : [[1500, '1,5 L'], [1200, '1,2 L'], [750, '3/4 de litre'], [1250, '1 L et un quart'], [400, '40 cL']];
    [target, label] = pick(options.filter(([v]) => v % cfg.step === 0));
  }
  return {
    type: 'jug', target, ...cfg, key: `${target}-${label}`, illustration: '🥛', question: `Remplis le verre doseur avec ${label}.`,
    hint: '1 L = 100 cL = 1 000 mL.', explanation: `${label.charAt(0).toUpperCase()}${label.slice(1)} correspond à ${fr(target)} mL.`
  };
}

export function geoboard(L) {
  const size = 7;
  if (L === 0) {
    const area = int(5, 14);
    return { type: 'geoboard', size, area, perimeter: 0, key: `a${area}`, illustration: '🟩', question: `Colorie une figure de ${area} carreaux, tous collés par un côté.`, hint: 'Compte les carreaux un par un. Ils doivent se toucher par un côté.', explanation: `Toute figure d’un seul morceau faite de ${area} carreaux convient.` };
  }
  let w = L >= 3 ? int(3, 7) : int(2, 6);
  const h = L >= 3 ? int(3, 6) : int(2, 5);
  if (L === 1 && w === h) w = w === 6 ? 5 : w + 1;
  const area = w * h;
  const perimeter = 2 * (w + h);
  const both = L >= 3;
  return {
    type: 'geoboard', size, area, perimeter: both ? perimeter : 0, rectangle: true, key: `r${area}-${both ? perimeter : 0}`, illustration: '📐',
    question: both ? `Colorie un rectangle d’aire ${area} carreaux et de périmètre ${perimeter} côtés.${w === h ? ' Un carré est aussi un rectangle.' : ''}` : `Colorie un rectangle plein de ${area} carreaux.`,
    hint: 'Un rectangle : des rangées toutes de la même longueur. Cherche deux nombres dont le produit donne l’aire.',
    explanation: `Par exemple, un rectangle de ${w} carreaux sur ${h} : ${w} × ${h} = ${area}${both ? `, et son périmètre vaut 2 × (${w} + ${h}) = ${perimeter}` : ''}.`
  };
}
