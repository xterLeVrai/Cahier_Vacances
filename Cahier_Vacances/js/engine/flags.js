/** Questions signalées par l'enfant ou le parent : elles restent sur l'appareil. */
const KEY = 'cap_rentree_flags';

export function listFlags() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function store(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 100)));
    return true;
  } catch {
    return false;
  }
}

export function addFlag(flag) {
  const rest = listFlags().filter((f) => f.question !== flag.question || f.grade !== flag.grade);
  return store([{ ...flag, date: new Date().toLocaleDateString('fr-CA') }, ...rest]);
}

export const removeFlag = (index) => store(listFlags().filter((_, i) => i !== index));

/** La bonne réponse en clair, quel que soit le type d'exercice. */
export function answerText(exo) {
  if (exo.choices) return String(exo.choices[exo.answerIndex]);
  if (exo.acceptedAnswers) return String(exo.acceptedAnswers[0]);
  if (exo.pairs) return exo.pairs.map((p) => `${p.left} → ${p.right}`).join(' ; ');
  if (exo.items) return exo.items.map((i) => (typeof i === 'string' ? i : i.label || i.t || '')).filter(Boolean).join(', ');
  return '';
}
