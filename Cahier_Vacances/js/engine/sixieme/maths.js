/** 6e (bêta) : nombres, calculs et géométrie fabriqués à partir de modèles. */
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[rand(0, list.length - 1)];
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const fr = (v) => (Math.round(v * 1000) / 1000).toLocaleString('fr-FR');

/** [question, bonne réponse, mauvaises, explication] avec une réponse chiffrée. */
const num = (question, good, unit, traps, explanation) => {
  const g = fr(good);
  const wrong = new Set(traps.filter((v) => v > 0).map(fr).filter((v) => v !== g));
  const step = Number.isInteger(good) ? 1 : 0.1;
  for (let k = 1; wrong.size < 3; k++) wrong.add(fr(good + k * step));
  return [question, g + unit, shuffle([...wrong]).slice(0, 3).map((v) => v + unit), explanation];
};
const txt = (question, good, wrong, explanation) => [question, good, wrong, explanation];
const fixed = (list) => () => [...pick(list)];

export const MATHS = {
  facile: [
    () => { const a = rand(11, 99) / 10; const b = rand(101, 999) / 100; return num(`Calcule : ${fr(a)} + ${fr(b)}`, a + b, '', [a + b + 1, a + b - 0.1, a + b / 10], 'Aligne les virgules : unités sous unités, dixièmes sous dixièmes.'); },
    () => { const a = rand(12, 98) / 10; const k = pick([10, 100, 1000]); return num(`Calcule : ${fr(a)} × ${fr(k)}`, a * k, '', [a * k / 10, a * k * 10], `Chaque chiffre prend une valeur ${fr(k)} fois plus grande.`); },
    () => { const d = pick([3, 4, 5, 8]); const q = rand(3, 15); const n = rand(2, d - 1); return num(`Combien font les ${n}/${d} de ${d * q} ?`, n * q, '', [q, d * q - n, n * d], `${d * q} : ${d} = ${q}, puis ${q} × ${n} = ${n * q}.`); },
    () => { const p = pick([10, 25, 50]); const total = rand(2, 20) * 20; return num(`Calcule ${p} % de ${total} €.`, total * p / 100, ' €', [total - p, total * p / 10, total / p], p === 10 ? 'Prendre 10 %, c’est diviser par 10.' : p === 25 ? 'Prendre 25 %, c’est prendre le quart.' : 'Prendre 50 %, c’est prendre la moitié.'); },
    () => { const a = rand(6, 12); const b = rand(6, 12); return num(`Quel nombre remplace le point d’interrogation : ${a} × ? = ${a * b}`, b, '', [b + 2, a * b - a, a], `${a * b} : ${a} = ${b}.`); }
  ],
  moyen: [
    () => { const a = rand(12, 89) / 10; const b = rand(3, 9); return num(`Calcule : ${fr(a)} × ${b}`, a * b, '', [a * b / 10, a * b * 10, a + b], `${fr(a * 10)} × ${b} = ${fr(a * b * 10)}, puis on divise par 10.`); },
    () => { const q = rand(12, 95) / 10; const d = pick([2, 4, 5]); return num(`Calcule : ${fr(q * d)} : ${d}`, q, '', [q * 10, q / 10, q + 1], `Vérification : ${fr(q)} × ${d} = ${fr(q * d)}.`); },
    () => { const d = pick([5, 7, 9, 11]); const a = rand(1, d - 2); const b = rand(1, d - 1 - a); return txt(`Calcule : ${a}/${d} + ${b}/${d}`, `${a + b}/${d}`, [`${a + b}/${2 * d}`, a * b !== a + b && a * b !== a + b + 1 ? `${a * b}/${d}` : `${a + b}/${d * d}`, `${a + b + 1}/${d}`], 'Même dénominateur : on additionne seulement les numérateurs.'); },
    () => { const unit = rand(2, 9) / 2; const a = rand(2, 5); const b = rand(6, 12); return num(`${a} croissants identiques coûtent ${fr(a * unit)} €. Combien coûtent ${b} croissants ?`, b * unit, ' €', [a * unit + (b - a), b * a, b * unit + unit], `Un croissant coûte ${fr(unit)} €, donc ${b} coûtent ${fr(b * unit)} €.`); },
    () => { const k = pick([3, 9, 5]); const m = rand(12, 90) * k; return txt(`Quel nombre est divisible par ${k} ?`, `${m}`, [`${m + 1}`, `${m + 2}`, `${m - 1}`], k === 5 ? 'Il se termine par 0 ou 5.' : `La somme de ses chiffres est divisible par ${k}.`); },
    () => { const h = rand(1, 3); const m = pick([10, 15, 20, 40, 45, 50]); return num(`Combien de minutes y a-t-il dans ${h} h ${m} min ?`, 60 * h + m, ' min', [100 * h + m, 60 + m, 60 * h], `${h} × 60 + ${m} = ${60 * h + m}.`); },
    () => { const r = rand(2, 7); const b = rand(2, 7); return txt(`Un sac contient ${r} billes rouges et ${b} billes bleues. On en tire une au hasard. Quelle est la probabilité qu’elle soit rouge ?`, `${r}/${r + b}`, [`${r}/${b === r ? r + 1 : b}`, `1/${r + b}`, `${b}/${r + b + 1}`], `${r} cas favorables sur ${r + b} billes.`); }
  ],
  difficile: [
    () => { const price = rand(3, 24) * 10; const p = pick([10, 20, 30, 40]); return num(`Un sac à ${price} € est soldé à −${p} %. Quel est son nouveau prix ?`, price - price * p / 100, ' €', [price - p, price * p / 100, price + price * p / 100], `Réduction : ${fr(price * p / 100)} €. Nouveau prix : ${price} − ${fr(price * p / 100)}.`); },
    () => { const x = rand(4, 20); const k = rand(3, 6); const c = rand(5, 30); return num(`Je pense à un nombre. Je le multiplie par ${k} puis j’ajoute ${c}. J’obtiens ${k * x + c}. Quel est ce nombre ?`, x, '', [k * x, x + c, Math.round((k * x + c) / k)], `On remonte : ${k * x + c} − ${c} = ${k * x}, puis ${k * x} : ${k} = ${x}.`); },
    () => { const m = rand(8, 16); const e = rand(1, 3); const list = shuffle([m - e, m + e, m - 2 * e, m + 2 * e, m]); return num(`Quelle est la moyenne de ces notes : ${list.join(' ; ')} ?`, m, '', [m + e, m - e, list[0] === m ? m + 2 * e : list[0]], `Somme : ${5 * m}. ${5 * m} : 5 = ${m}.`); },
    () => { const d = pick([4, 5, 8, 10]); const q = rand(4, 12); const n = rand(1, d - 1); return num(`Un collège compte ${d * q} élèves de 6e. Les ${n}/${d} mangent à la cantine. Combien ne mangent pas à la cantine ?`, (d - n) * q, ' élèves', [n * q, d * q - n, q], `Cantine : ${n * q}. ${d * q} − ${n * q} = ${(d - n) * q}.`); },
    () => { const scale = pick([100, 200, 500]); const cm = rand(3, 12); return num(`Sur un plan à l’échelle 1/${scale}, un mur mesure ${cm} cm. Quelle est sa longueur réelle en mètres ?`, cm * scale / 100, ' m', [cm * scale, cm * scale / 10, scale / cm], `${cm} × ${scale} = ${fr(cm * scale)} cm = ${fr(cm * scale / 100)} m.`); },
    () => { const a = rand(2, 9); const b = rand(2, 9); const c = rand(2, 9); return num(`Calcule en respectant les priorités : ${a * 10} − ${b} × ${c > a * 10 / b ? 1 : c}`, a * 10 - b * (c > a * 10 / b ? 1 : c), '', [(a * 10 - b) * c, a * 10 + b * c, a * 10 - b - c], 'La multiplication se calcule avant la soustraction.'); },
    () => { const v = pick([60, 80, 90, 120]); const min = pick([20, 30, 40, 90]); return num(`Une voiture roule à ${v} km en 1 heure, à vitesse régulière. Quelle distance parcourt-elle en ${min} minutes ?`, v * min / 60, ' km', [v * min / 100, v + min, v - min], `En 1 minute : ${fr(v / 60)} km ; en ${min} minutes : ${fr(v * min / 60)} km.`); }
  ]
};

export const GEOMETRY = {
  facile: [
    () => { const a = rand(12, 168); const kind = a < 90 ? 'aigu' : a > 90 ? 'obtus' : 'droit'; return txt(`Un angle mesure ${a}°. C’est un angle…`, kind, ['aigu', 'obtus', 'droit', 'plat'].filter((k) => k !== kind), 'Aigu : moins de 90°. Obtus : entre 90° et 180°.'); },
    () => { const b = rand(3, 12); const h = 2 * rand(2, 8); return num(`Un triangle a une base de ${b} cm et une hauteur de ${h} cm. Quelle est son aire ?`, b * h / 2, ' cm²', [b * h, b + h, 2 * (b + h)], `${b} × ${h} : 2 = ${fr(b * h / 2)} cm².`); },
    () => { const c = rand(2, 8); return num(`Quel est le volume d’un cube de ${c} cm d’arête ?`, c ** 3, ' cm³', [c * c, 6 * c * c, 3 * c], `${c} × ${c} × ${c} = ${c ** 3} cm³.`); },
    fixed([
      ['La médiatrice d’un segment est la droite qui…', 'le coupe en son milieu à angle droit', ['passe par une de ses extrémités', 'lui est parallèle', 'le coupe n’importe où'], 'Elle est perpendiculaire au segment en son milieu.'],
      ['Un point situé sur la médiatrice de [AB] est…', 'à la même distance de A et de B', ['plus proche de A', 'forcément le milieu de [AB]', 'à 90 cm de A'], 'C’est la propriété qui caractérise la médiatrice.'],
      ['Quel instrument mesure un angle en degrés ?', 'le rapporteur', ['l’équerre', 'le compas', 'la règle graduée'], 'On place son centre sur le sommet de l’angle.']
    ])
  ],
  moyen: [
    () => { const a = rand(25, 90); const b = rand(20, 80); return num(`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`, 180 - a - b, '°', [360 - a - b, a + b, 90 - Math.min(a, b) / 2], `La somme fait 180° : 180 − ${a} − ${b} = ${180 - a - b}°.`); },
    () => { const l = rand(3, 12); const w = rand(2, 8); const h = rand(2, 9); return num(`Quel est le volume d’un pavé droit de ${l} cm × ${w} cm × ${h} cm ?`, l * w * h, ' cm³', [l * w, l + w + h, 2 * (l * w + l * h + w * h)], `${l} × ${w} × ${h} = ${l * w * h} cm³.`); },
    () => { const d = rand(2, 20); return num(`Avec π ≈ 3,14, quelle est la longueur d’un cercle de diamètre ${d} cm ?`, 3.14 * d, ' cm', [3.14 * d * 2, 3.14 * d / 2, 3 * d + 1], `Longueur = π × diamètre = 3,14 × ${d}.`); },
    () => { const v = rand(2, 30) / 2; const [from, to, k] = pick([['dm³', 'L', 1], ['L', 'cm³', 1000], ['m³', 'L', 1000]]); return num(`Convertis : ${fr(v)} ${from} = … ${to}`, v * k, ` ${to}`, [v * 10, v * 100, v / 1000], '1 L = 1 dm³ = 1 000 cm³ et 1 m³ = 1 000 L.'); }
  ],
  difficile: [
    () => { const top = 2 * rand(15, 70); return num(`Un triangle isocèle a un angle principal de ${top}°. Combien mesure chacun des deux angles à la base ?`, (180 - top) / 2, '°', [180 - top, top / 2, 90 - top / 4], `(180 − ${top}) : 2 = ${(180 - top) / 2}°.`); },
    () => { const a = rand(20, 70); return num(`Un triangle rectangle a un angle de ${a}°. Combien mesure le troisième angle ?`, 90 - a, '°', [180 - a, 90 + a, a], `L’angle droit vaut 90° : 180 − 90 − ${a} = ${90 - a}°.`); },
    () => { const l = rand(3, 9); const w = rand(2, 7); const h = rand(2, 9); return num(`Un pavé droit a un volume de ${l * w * h} cm³, une longueur de ${l} cm et une largeur de ${w} cm. Quelle est sa hauteur ?`, h, ' cm', [l * w * h - l * w, l * w, h + 2], `${l * w * h} : (${l} × ${w}) = ${h} cm.`); },
    () => { const l = rand(3, 8) * 10; const w = rand(2, 3) * 10; const h = rand(2, 4) * 10; return num(`Un aquarium mesure ${l} cm × ${w} cm × ${h} cm. Combien de litres d’eau peut-il contenir, rempli à ras bord ?`, l * w * h / 1000, ' L', [l * w * h / 100, l * w * h, l + w + h], `${fr(l * w * h)} cm³ = ${fr(l * w * h / 1000)} L.`); },
    () => { const a = rand(6, 14); const b = rand(4, 9); const t = 2 * rand(1, 4); return num(`Une façade est un rectangle de ${a} m sur ${b} m surmonté d’un triangle de base ${a} m et de hauteur ${t} m. Quelle est son aire totale ?`, a * b + a * t / 2, ' m²', [a * b + a * t, a * b, a * (b + t)], `${a * b} + ${a} × ${t} : 2 = ${fr(a * b + a * t / 2)} m².`); }
  ]
};
