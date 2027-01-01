/**
 * Repères pour les leçons dont les questions ne reprennent pas les mots du titre.
 * Chaque règle porte sur l'énoncé, pour les leçons de la matière.
 */
export const LESSON_RULES = {
  // Français
  'La phrase': /vraie phrase|phrase est bien écrite|pour faire une phrase|forme négative|phrase est négative|ponctuation/i,
  'Le nom et le déterminant': /déterminant|Nom, verbe ou adjectif|Nom ou verbe|mot est un nom|au (pluriel|féminin)|le pluriel de|masculin à son féminin/i,
  'Le verbe': /\bverbe\b/i,
  'Le présent des verbes en -er': /au présent/i,
  'Les sons et les lettres': /ordre alphabétique|mot est bien écrit|lettre manque/i,
  'Comprendre un texte': /Que va-t-il|Que peut-il|Quel temps fait-il|Que s’est-il|D’après (le|ce) texte/i,
  'Les classes de mots': /nature (du|de ce) mot|nature grammaticale|quel(le)? (mot )?est (le |l’|un |une )?(verbe|adjectif|adverbe|nom|pronom|déterminant)/i,
  'Le groupe nominal': /groupe nominal|groupe sujet|adjectif|déterminant/i,
  'Homophones à connaître': /homophone|Complète avec « ?(a|à|et|est|son|sont|on|ont|ce|se|ou|où) ?»/i,
  'Construire un mot': /préfixe|suffixe|radical|même famille|famille de mots/i,
  'La ponctuation et le dialogue': /ponctuation|point d’interrogation|guillemets|virgule|dialogue|tiret/i,

  // Mathématiques
  'Lire un tableau': /tableau|colonne|graphique|diagramme/i,
  'Les nombres jusqu’à 100': /Dans \d{2}, .*dizaines|juste (après|avant) \d{1,2} \?|s’écrit « ?(vingt|trente|quarante|cinquante|soixante|quatre-vingt)/i,
  'Les nombres jusqu’à 1 000': /centaine|juste (après|avant) \d{3} \?|s’écrit « ?\S*[ -]?cent/i,
  'Les nombres jusqu’à 10 000': /milliers|\b\d[  ]?\d{3}\b.*chiffre|chiffre des (centaines|milliers)|nombre est égal à/i,
  'Les nombres décimaux': /\d,\d|décimal|dixième|centième/i,
  'Additionner': /\d \+ \d|en gagne|de plus/i,
  'Soustraire': /\d [−-] \d|en perd|reste-t-il/i,
  'L’addition et la soustraction posées': /Pose et calcule|Calcule ?: \d[\d  ]* [+−-] \d|somme|différence/i,
  'La multiplication': /×|produit|boîtes de|sachets de/i,
  'La multiplication posée': /Pose .*×|\d{2,} × (1[1-9]|[2-9]\d)\b|\d{2,} × [2-9]\b|\b[2-9] × \d{2}[1-9]?\b/i,
  'Doubles et moitiés': /double|moitié/i,
  'Les doubles et les moitiés': /double|moitié/i,
  'La monnaie': /€|euro|centime|monnaie/i,
  'Lire l’heure': /\d ?h ?(\d|\b)|quelle heure|minutes/i,
  'Le calcul mental': /de tête|mentalement|complément|faut-il ajouter/i,
  'Mesures et conversions': /Convertis|Combien (font|y a-t-il de) (centimètres|mètres|grammes)|\b(km|cm|mm|kg|mL|cL)\b|unité/i,
  'Les durées': /durée|dure|\d h \d|secondes|minutes/i,
  'Résoudre un problème': /coûtent|achète|récolte|en tout|reste-t-il|Combien (coûte|paie|reste)/i,
  'Aires et volumes': /\baires?\b|volume|m²|cm²|m³|litre/i,
  'Lire des graphiques': /graphique|diagramme|courbe|tableau/i,
  'Nombres décimaux : calculer': /\d,\d+ ?[+−×÷-]/i,
  'Pourcentages': /%|pourcent/i,
  'Chercher un nombre inconnu': /inconnu|nombre caché|x =|\? =|Je pense à un nombre/i,
  'La moyenne': /moyenne/i,
  'La symétrie axiale': /symétri/i,

  // Géométrie, histoire, géographie, sciences
  'Longueurs et masses': /\b(cm|km|kg|g|m)\b|longueur|pèse|masse|mesure/i,
  'Avant et maintenant': /autrefois|aujourd’hui\b.*(utilise|objet)/i,
  'Se repérer sur un plan': /plan\b|case|endroit|Où va-t-on|à gauche|à droite|boussole/i,
  'Se repérer dans le temps': /siècle|période|frise|plus ancien|année|mois|Préhistoire|Antiquité|Moyen Âge/i,
  'Lire une carte': /carte|point cardinal|cardinaux|Nord|continent|fleuve|montagne/i,
  'Se déplacer et communiquer': /transport|train|avion|bateau|route|téléphone|lettre|Internet|voyage|communiqu/i,
  'Les cinq sens': /\bsens\b|oreille|\byeux\b|\bnez\b|langue|peau|corps à son rôle/i,
  'La dilatation': /dilat|s’allonge|fils électriques pendent|couvercle en métal|montgolfière s’élève|eau d’un tuyau gèle|eau d’une piscine|piscine passe de/i,
  'Les changements d’état': /fusion|solidifi|raclette|faire fondre|fait fondre|bougie allumée|vaporis|liquéf|\bfond(re|ent)?\b(?! bleu)|\bbout\b|changement d’état|dans quel état|°C.*(il|elle) est…/i,
  'L’eau': /\beau\b|liquide|solide|glace|vapeur/i,
  'Grandir : les dents et les os': /dent|\bos\b|squelette|muscle|grandir|articulation/i,
  'Le cycle de l’eau': /\beau\b|évapor|condens|nuage|pluie/i,
  'Le cycle de vie': /cycle|vie d’un|papillon|grenouille|œuf|graine|germ|naît|reproduction/i,
  'Le Système solaire': /planète|Soleil|Lune|Terre|astre|solaire|étoile/i,

  // Anglais
  'Saluer et se présenter': /« ?(bonjour|bonsoir|salut|au revoir|merci|bonne nuit|s’il te plaît|hello|goodbye|good morning|good night|thank you|please|my name|how are you|I am)\b/i,
  'Les couleurs et les nombres': /couleur|nombre|chiffre|« ?(rouge|bleu|vert|jaune|noir|blanc|rose|orange|violet|marron|gris|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|red|blue|green|yellow|black|white|pink|purple|brown|grey|one|two|three|four|five|seven|eight|nine|ten) ?»|en anglais ?: ?\d/i,
  'Les animaux et la famille': /animal|Animal|« ?(un chien|un chat|un cheval|une vache|un cochon|un lapin|un oiseau|un poisson|un singe|la mère|le père|la sœur|le frère|la grand-mère|le grand-père|dog|cat|horse|cow|pig|rabbit|bird|fish|mother|father|sister|brother) ?»/i,
  'Les nombres de 1 à 20': /nombre|chiffre|numbers/i,
  'La famille et les animaux': /animal|Animal|famille|« ?(dog|cat|horse|cow|pig|rabbit|bird|fish|mother|father|sister|brother|grandmother|grandfather|un chien|un chat|ma mère|mon père|ma sœur|mon frère) ?»/i,

  // Autres matières
  'Les règles de vie': /Que fais-tu|Que faire|règle|camarade|politesse/i,
  'Respecter les autres': /camarade|respect|moque|seul|nouvel élève|droit de l’enfant/i,
  'Donner des instructions': /robot|instruction|algorithme|remets les (étapes|gestes)/i,
  'Lire un tableau de logique': /tableau/i,
  'Résoudre une énigme': /énigme|Qui |Je pense à un nombre|Quel est l’âge|plus (grand|rapide|âgé)/i,
  'Regarder un tableau': /tableau|peint|portrait|paysage|nature morte|couleur (chaude|froide)/i,
  'Les formes d’art': /sculpt|photograph|vitrail|fresque|artiste|œuvre|architect|danse|théâtre/i,
  'Regarder une œuvre': /Qui a (peint|créé|sculpté)|œuvre|premier plan|arrière-plan|portrait|paysage|nature morte/i,
  'Contraste et nuances': /nuance|contraste|clair-obscur|clair au plus foncé|couleurs? (chaudes?|froides?)|gris/i,
  'L’hygiène': /laver|douche|dents|éternu|mouche|hygiène|savon|brosser/i,
  'Bien dormir': /dormir|sommeil|la nuit|coucher/i,
  'Bien manger': /aliment|repas|boisson|fruits|légumes|sucre|à limiter/i,
  'Bouger chaque jour': /sport|bouger|échauff|étirer|muscle/i,
  'Les écrans': /écran|télévision|tablette|ordinateur/i,
  'Les animaux du jardin': /animal|insecte|abri|cri|petit|limace|jardin/i,
  'Les pronoms': /pronom/i,
  'L’ordre alphabétique': /ordre alphabétique/i,
  'Dire bonjour et se présenter': /« ?(bonjour|bonsoir|salut|au revoir|merci|bonne nuit|hello|hi|goodbye|bye|good morning|good night|good evening|thank you|please|my name|how are you|I am|I’m|I'm|je m’appelle)\b|What is your name|how old/i
};

/** Ces leçons ne retiennent que les questions désignées par leur règle : les mots communs trompent. */
export const STRICT_LESSONS = new Set([
  'L’ordre alphabétique', 'Dire bonjour et se présenter', 'Les nombres jusqu’à 100', 'La multiplication posée'
]);
