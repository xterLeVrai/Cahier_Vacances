// Génère les pages lisibles par les moteurs de recherche (une par classe) et le plan du site.
// À relancer après toute modification des leçons : node outils/seo.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lessonsFor } from '../js/engine/lessons.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://cahier-vacances.fr/';
const GRADES = [['ce1', 'CE1', '7-8 ans'], ['ce2', 'CE2', '8-9 ans'], ['cm1', 'CM1', '9-10 ans'], ['cm2', 'CM2', '10-11 ans'], ['6e', '6e', '11-12 ans']];
const SUBJECTS = {
  francais: 'Français', maths: 'Mathématiques', geometrie: 'Géométrie', histoire_geo: 'Histoire-Géographie',
  sciences_hg: 'Sciences et technologie', anglais: 'Anglais', emc: 'Éducation civique', logique: 'Logique et codage',
  musique: 'Musique', arts: 'Arts', sante: 'Santé et sport', nature: 'Nature et jardin'
};
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

mkdirSync(`${ROOT}niveaux`, { recursive: true });
for (const [id, label, age] of GRADES) {
  const parts = Object.entries(SUBJECTS)
    .map(([s, name]) => [name, lessonsFor(id, s)])
    .filter(([, list]) => list.length);
  const title = `Cahier de vacances ${label} gratuit en ligne (${age}) — Cap sur la Rentrée`;
  const description = `Cahier de vacances ${label} gratuit, sans compte ni publicité : ${parts.slice(0, 4).map(([n]) => n.toLowerCase()).join(', ')} et plus, avec des jeux et des leçons.`;
  const url = `${SITE}niveaux/${id}.html`;
  const data = { '@context': 'https://schema.org', '@type': 'LearningResource', name: title, description, url, inLanguage: 'fr', isAccessibleForFree: true, educationalLevel: label, typicalAgeRange: age.replace(' ans', ''), author: { '@type': 'Person', name: 'Mickaël GERARD' } };
  writeFileSync(`${ROOT}niveaux/${id}.html`, `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/png" sizes="192x192" href="../assets/icons/icon-192.png" />
  <link rel="icon" type="image/svg+xml" href="../assets/icons/favicon.svg" />
  <link rel="apple-touch-icon" href="../assets/icons/apple-touch-icon.png" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="fr_FR" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}assets/partage/apercu.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="stylesheet" href="../css/fonts.css" />
  <link rel="stylesheet" href="../css/pages.css" />
  <script type="application/ld+json">${JSON.stringify(data)}</script>
  <script type="module" src="../js/ui/accessState.js"></script>
  <script type="module">import { count } from '../js/stats.js'; count('/niveaux/${id}', document.title);</script>
</head>
<body>
  <main>
    <a class="back" href="../index.html">← Retour au cahier</a>
    <h1>Cahier de vacances ${label} en ligne</h1>
    <p class="lead">Pour les enfants de ${age} : des exercices, des jeux et des leçons basés sur les programmes scolaires français. Gratuit, sans compte et sans publicité.</p>
    <p><a href="../index.html">Ouvrir le cahier et choisir la classe de ${label}</a></p>
    <h2>Jouer avec les mots et la grammaire</h2>
    <p>Deux jeux de français adaptés à la classe de ${label} : « Les mots en famille » (familles de mots, orthographe et formation des mots) et « La grammaire en jeu » (nature des mots, sujet, accords, phrases).</p>
    <h2>Les leçons de ${label}</h2>
${parts.map(([name, list]) => `    <h3>${name}</h3>\n    <ul>\n${list.map((l) => `      <li>${esc(l.title)}</li>`).join('\n')}\n    </ul>`).join('\n')}
    <h2>Les autres classes</h2>
    <p>${GRADES.filter(([g]) => g !== id).map(([g, l]) => `<a href="./${g}.html">${l}</a>`).join(' · ')}</p>
    <p class="date">Projet créé par Mickaël GERARD. Application indépendante, sans lien avec l'Éducation nationale.</p>
  </main>
</body>
</html>
`);
}

const pages = ['', 'questions.html', 'demarche.html', 'contact.html', 'mentions.html', ...GRADES.map(([g]) => `niveaux/${g}.html`)];
writeFileSync(`${ROOT}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`);
console.log('niveaux/*.html et sitemap.xml générés');
