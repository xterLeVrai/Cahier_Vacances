/** Petites figures des leçons, rangées par titre de leçon. */
const svg = (w, label, body) => `<figure class="lesson-figure"><svg viewBox="-10 0 ${w + 20} 110" style="max-width:${w * 1.6}px" role="img" aria-label="${label}">${body}</svg></figure>`;
const shape = (points) => `<polygon points="${points}" fill="#dbeafe" stroke="#23304a" stroke-width="2"/>`;
const dash = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>`;
const text = (x, y, value) => `<text x="${x}" y="${y}" font-size="11" font-weight="800" text-anchor="middle" fill="#23304a">${value}</text>`;

export const FIGURES = {
  'La somme des angles d’un triangle': svg(170, 'Un triangle avec ses trois angles',
    shape('20,85 150,85 100,18') + text(48, 80, '50°') + text(125, 80, '60°') + text(99, 40, '70°') + text(85, 103, '50 + 60 + 70 = 180')),
  'La médiatrice d’un segment': svg(170, 'Un segment AB, sa médiatrice et un point M à égale distance de A et B',
    '<path d="M25 80 L145 80 M25 80 L85 25 L145 80" fill="none" stroke="#23304a" stroke-width="2"/>' + dash(85, 8, 85, 102) + text(14, 84, 'A') + text(156, 84, 'B') + text(97, 24, 'M')),
  'Aire d’un triangle': svg(170, 'Un triangle, sa base et sa hauteur',
    shape('20,85 150,85 60,18') + dash(60, 18, 60, 85) + text(95, 100, 'base') + text(84, 58, 'hauteur')),
  'Les diagonales des quadrilatères': svg(300, 'Un carré, un rectangle et un losange avec leurs diagonales',
    shape('15,15 85,15 85,85 15,85') + dash(15, 15, 85, 85) + dash(85, 15, 15, 85) + text(50, 103, 'carré')
    + shape('105,25 195,25 195,75 105,75') + dash(105, 25, 195, 75) + dash(195, 25, 105, 75) + text(150, 103, 'rectangle')
    + shape('250,8 280,48 250,88 220,48') + dash(250, 8, 250, 88) + dash(220, 48, 280, 48) + text(250, 103, 'losange')),
  'L’aire du triangle rectangle': svg(170, 'Un rectangle coupé par sa diagonale en deux triangles rectangles',
    shape('25,15 145,15 145,85 25,85') + '<polygon points="25,15 25,85 145,85" fill="#fde68a" stroke="#23304a" stroke-width="2"/>'
    + text(85, 100, '8 cm') + text(12, 54, '5 cm')),
  'Les figures découpées': svg(170, 'Un rectangle auquel il manque un coin',
    shape('25,15 100,15 100,45 145,45 145,85 25,85') + dash(100, 15, 145, 15) + dash(145, 15, 145, 45)
    + text(85, 100, '10 cm') + text(12, 54, '7 cm') + text(123, 11, '4 cm') + text(160, 33, '3 cm')),
  'Le volume du pavé droit': svg(170, 'Un pavé droit découpé en petits cubes',
    shape('20,35 120,35 120,85 20,85') + shape('20,35 45,15 145,15 120,35') + shape('120,35 145,15 145,65 120,85')
    + [45, 70, 95].map((x) => dash(x, 35, x, 85)).join('') + dash(20, 60, 120, 60)
    + text(70, 101, '4 cubes') + text(152, 45, '2') + text(148, 82, '2')),
  'Le patron du cube': svg(170, 'Six carrés en croix',
    ['45,8', '20,33', '45,33', '70,33', '95,33', '45,58'].map((p) => {
      const [x, y] = p.split(',').map(Number);
      return shape(`${x},${y} ${x + 25},${y} ${x + 25},${y + 25} ${x},${y + 25}`);
    }).join('') + text(85, 103, '6 faces')),
  'Les polygones réguliers': svg(300, 'Un triangle équilatéral, un carré, un pentagone et un hexagone réguliers',
    shape('40,20 75,82 5,82') + shape('90,22 150,22 150,82 90,82') + shape('195,15 228,39 215,80 175,80 162,39')
    + shape('265,18 292,34 292,66 265,82 238,66 238,34'))
};
