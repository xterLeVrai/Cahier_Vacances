/** Banque fixe : 20 questions par matière, par classe et par difficulté. */
import francais from './francais.js';
import sciences from './sciences.js';
import emc from './emc.js';
import musique from './musique.js';
import arts from './arts.js';
import sante from './sante.js';
import nature from './nature.js';
import anglais from './anglais.js';
import { buildCalcul } from './calcul.js';

const GRADES = ['ce2', 'cm1', 'cm2'];
const DIFFICULTIES = ['facile', 'moyen', 'difficile'];
const ICONS = { francais: '📖', maths: '🔢', sciences_hg: '🔬', anglais: '🇬🇧', emc: '🤝', logique: '🧩', musique: '🎵', arts: '🎨', sante: '🤸', nature: '🌱' };

const parse = (block) => block.split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
  const [question, good, ...wrong] = line.split('|');
  return { question, good, wrong };
});

function english(block) {
  const pairs = block.split(';').map((p) => p.split('='));
  return pairs.map(([fr, en], i) => {
    const toEnglish = i % 2 === 0;
    const others = [3, 7, 11].map((o) => pairs[(i + o) % pairs.length][toEnglish ? 1 : 0]);
    return {
      question: toEnglish ? `Comment dit-on « ${fr} » en anglais ?` : `Que veut dire « ${en} » ?`,
      good: toEnglish ? en : fr,
      wrong: others
    };
  });
}

/** matière → 9 blocs (CE2 facile … CM2 difficile) de 20 questions. */
export const BANK = {
  francais: francais.map(parse),
  maths: buildCalcul('maths'),
  sciences_hg: sciences.map(parse),
  anglais: anglais.map(english),
  emc: emc.map(parse),
  logique: buildCalcul('logique'),
  musique: musique.map(parse),
  arts: arts.map(parse),
  sante: sante.map(parse),
  nature: nature.map(parse)
};

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function bankExercises(grade) {
  const g = GRADES.indexOf(String(grade).toLowerCase());
  if (g < 0) return [];
  return Object.entries(BANK).flatMap(([subject, blocks]) => DIFFICULTIES.flatMap((difficulty, d) =>
    blocks[g * 3 + d].map((item, n) => {
      const choices = shuffle([item.good, ...item.wrong]);
      return {
        id: `add-${GRADES[g]}-${subject}-${difficulty}-${n + 1}`,
        subject,
        difficulty,
        type: 'qcm',
        question: item.question,
        choices,
        answerIndex: choices.indexOf(item.good),
        explanation: item.explanation || `La bonne réponse : ${item.good}.`,
        hint: 'Lis bien toutes les réponses avant de choisir.',
        illustration: ICONS[subject]
      };
    })
  ));
}
