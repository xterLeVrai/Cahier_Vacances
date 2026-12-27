// Recalcule js/engine/doublonsListe.js : les questions déjà posées dans une classe inférieure.
// À relancer depuis le dossier de l'application après avoir modifié les questions : node outils/doublons.mjs
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const out = 'js/engine/doublonsListe.js';
const header = '// Fichier produit par outils/doublons.mjs : ne pas modifier à la main.\n';
fs.writeFileSync(out, `${header}export default {};\n`);

globalThis.fetch = async (u) => ({ ok: true, json: async () => JSON.parse(fs.readFileSync(u, 'utf8')) });
const load = (p) => import(pathToFileURL(`${process.cwd()}/${p}`).href);
const { empreinte } = await load('js/engine/doublons.js');

const GRADES = ['ce1', 'ce2', 'cm1', 'cm2', '6e'];
const seen = Object.fromEntries(GRADES.map((g) => [g, new Set()]));
// Une partie des questions est tirée au hasard : plusieurs chargements pour toutes les voir
for (let run = 0; run < 25; run++) {
  const { loadGradeData } = await import(`${pathToFileURL(`${process.cwd()}/js/engine/dataLoader.js`).href}?run=${run}`);
  for (const g of GRADES) {
    for (const exo of (await loadGradeData(g)).exercises) if (!exo.audio) seen[g].add(empreinte(exo));
  }
}
const lower = new Set();
const lists = {};
for (const g of GRADES) {
  const double = [...seen[g]].filter((k) => lower.has(k)).sort();
  if (double.length) lists[g] = double.join(' ');
  for (const k of seen[g]) lower.add(k);
  console.log(g, double.length);
}
fs.writeFileSync(out, `${header}export default ${JSON.stringify(lists, null, 1)};\n`);
