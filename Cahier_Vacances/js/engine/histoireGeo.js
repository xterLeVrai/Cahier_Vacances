// Sépare l'Histoire-Géographie des sciences. L'identifiant « sciences_hg » est
// conservé pour les sciences, afin de ne pas perdre la progression enregistrée.
// Le tri se fait sur des mots-clés.

export const HG_SUBJECT = { id: 'histoire_geo', name: 'Histoire-Géographie', icon: '🗺️' };

const HG = /histoire|historique|préhisto|antiquit|moyen âge|renaissance|siècle|\brois?\b|\breine|empereur|empire|guerre|bataille|révolution|monarchie|gaul|romain|jules césar|charlemagne|clovis|capet|louis (x|i)|louis xiv|françois i|napoléon|de gaulle|jeanne d|colomb|seigneur|chevalier|château|bastille|esclavage|schœlcher|jean moulin|schuman|ferry|résistance|débarquement|traité|lascaux|cro-magnon|égypt|pharaon|frise|époque|période|av\. j|\b1[4-9]\d\d\b|\b20[0-2]\d\b|\b(800|987)\b|capitale|\bpays\b|continent|océan|fleuve|rivière|montagne|alpes|pyrénées|vosges|jura|loire|seine|rhône|garonne|\brhin|manche|méditerranée|atlantique|\bville|région|département|métropole|outre-mer|\bdrom\b|rural|campagne|littoral|\bcarte|boussole|cardina|\ble nord\b|équateur|hémisphère|europ|schengen|\beuro\b|27 états|paysage|\btgv\b|aéroport|\bfrance\b|strasbourg|bruxelles|sénat|assemblée|commune|marseillaise|droit de vote|sécurité sociale|république|constitution|mur de berlin|versailles|verdun/i;

const SCIENCE = /planète|soleil|\blune\b|étoile|plante|graine|animal|animaux|mammifère|oiseau|poisson|insecte|corps|\bsang|\bos\b|muscle|\bdent|organe|cœur|poumon|digestion|aliment|énergie|électri|circuit|mélange|filtr|température|thermomètre|°c|glace|vapeur|état de l’eau|chaîne alimentaire|être vivant|vivant|matière|métal|aimant|vaccin|éclipse|marée|dioxygène|diazote|carbone|\bgaz\b|globule|plasma|photosynthèse|pollen|pollinis|écosystème|radioactivité|microbe|recycl|déchet/i;

// Cas qui relèvent de l'histoire ou de la géographie malgré un mot « scientifique »
const HG_FIRST = /préhistori|menhir|grottes|louis xiv|planisph|\bglobe\b|représentation (plate )?(de la )?(Terre|en boule)|point cardinal|boussole|indique toujours le nord|opposé au nord|soleil se (lève|couche)|désert/i;

const isHg = (text) => HG_FIRST.test(text) || (HG.test(text) && !SCIENCE.test(text));

function textOf(exo) {
  const parts = [exo.question];
  if (exo.type === 'qcm') parts.push(exo.choices?.[exo.answerIndex]);
  if (exo.acceptedAnswers) parts.push(...exo.acceptedAnswers);
  if (exo.items) parts.push(...exo.items.map((i) => (typeof i === 'string' ? i : i.label ?? i.t)));
  if (exo.categories) parts.push(...exo.categories.map((c) => c.label));
  if (exo.context) parts.push(exo.context);
  return parts.filter(Boolean).join(' ').replace(/sciences ou d['’]histoire-géo/gi, '').replace(/sciences (et|&) histoire-géo/gi, '');
}

export function splitHistoryGeo(exercises) {
  const out = [];
  for (const exo of exercises) {
    if (exo.subject !== 'sciences_hg') { out.push(exo); continue; }
    const question = String(exo.question || '').replace(/ de sciences ou d['’]histoire-géo/i, '');
    if (exo.type === 'matching') {
      // Une association qui mélange les deux domaines est partagée en deux
      const hg = exo.pairs.filter((p) => isHg(`${p.left} ${p.right}`));
      const sc = exo.pairs.filter((p) => !hg.includes(p));
      if (hg.length >= 3) out.push({ ...exo, question, pairs: hg, subject: HG_SUBJECT.id, id: sc.length >= 3 ? `${exo.id}-hg` : exo.id });
      if (sc.length >= 3) out.push({ ...exo, question, pairs: sc });
      if (hg.length < 3 && sc.length < 3) out.push({ ...exo, question, subject: hg.length > sc.length ? HG_SUBJECT.id : 'sciences_hg' });
      continue;
    }
    out.push({ ...exo, question, subject: isHg(textOf({ ...exo, question })) ? HG_SUBJECT.id : 'sciences_hg' });
  }
  return out;
}
