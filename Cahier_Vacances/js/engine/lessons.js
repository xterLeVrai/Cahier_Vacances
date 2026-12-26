// Leçons courtes, à lire avant de s'entraîner.
// Rédigées avec une IA, pas encore relues par un enseignant.
// Format d'une ligne : matière|titre|point ; point ; point|exemple

const CE2 = `
geometrie|Les figures planes|Un carré a 4 côtés égaux et 4 angles droits. ; Un rectangle a 4 angles droits, et ses côtés opposés sont égaux. ; Un triangle a 3 côtés. ; Un cercle se trace avec un compas.|Une porte a la forme d’un rectangle.
geometrie|La symétrie|Une figure est symétrique si on peut la plier en deux moitiés qui se superposent. ; Le pli s’appelle l’axe de symétrie.|Les ailes d’un papillon se répondent de part et d’autre de son corps.
francais|La phrase et le verbe|Une phrase commence par une majuscule et finit par un point. ; Le verbe dit ce que l’on fait ou ce que l’on est. ; Pour trouver le verbe, change le temps de la phrase : le mot qui change est le verbe.|« Le chat dort. » devient « Hier, le chat dormait. » : le verbe est « dort ».
francais|Le présent des verbes en -er|On enlève -er pour garder le radical. ; On ajoute : -e, -es, -e, -ons, -ez, -ent. ; Le verbe s’accorde avec son sujet.|Je chante, tu chantes, il chante, nous chantons, vous chantez, elles chantent.
francais|Le pluriel des noms|En général, on ajoute un s. ; Les noms en -au et -eu prennent souvent un x. ; Beaucoup de noms en -al font -aux.|Un chat, des chats. Un bateau, des bateaux. Un cheval, des chevaux.
maths|Les nombres jusqu’à 10 000|Dans un nombre, la place d’un chiffre donne sa valeur. ; De droite à gauche : unités, dizaines, centaines, milliers. ; 10 centaines font 1 millier.|4 275 = 4 milliers + 2 centaines + 7 dizaines + 5 unités.
maths|La multiplication|Multiplier, c’est ajouter plusieurs fois le même nombre. ; On peut changer l’ordre : le résultat reste le même. ; Connaître ses tables aide à calculer vite.|4 × 6 = 6 + 6 + 6 + 6 = 24, et 6 × 4 = 24.
maths|Mesurer des longueurs|1 mètre = 100 centimètres. ; 1 centimètre = 10 millimètres. ; 1 kilomètre = 1 000 mètres.|Un crayon mesure environ 17 cm. La route se compte en kilomètres.
maths|Lire l’heure|La petite aiguille montre les heures, la grande montre les minutes. ; Quand la grande aiguille est sur le 12, il est une heure juste. ; Sur le 3, c’est « et quart », sur le 6, « et demie », sur le 9, « moins le quart ». ; D’un nombre au suivant, la grande aiguille avance de 5 minutes. ; 1 heure = 60 minutes et 1 jour = 24 heures : l’après-midi, 3 heures s’écrit aussi 15 h.|Quand la petite aiguille est un peu après le 8 et la grande sur le 3, il est 8 heures et quart (8 h 15).|3:00,8:15,10:30,4:45
histoire_geo|Se repérer dans le temps|Une frise range les événements du plus ancien au plus récent. ; Un siècle dure 100 ans. ; La Préhistoire précède l’Antiquité, puis viennent le Moyen Âge et les Temps modernes.|Les peintures de Lascaux datent de la Préhistoire.
histoire_geo|Lire une carte|La légende explique les couleurs et les dessins. ; Les quatre points cardinaux sont le nord, l’est, le sud et l’ouest. ; Sur la plupart des cartes, le nord est en haut.|Une ligne bleue représente souvent un cours d’eau.
histoire_geo|La Terre : continents et océans|La Terre a de grandes étendues de terre, les continents, et d’eau, les océans. ; La France métropolitaine est en Europe. ; L’océan Atlantique borde l’ouest de la France.|Europe, Afrique, Asie, Amérique, Océanie, Antarctique.
sciences_hg|Les états de l’eau|L’eau peut être solide (glace), liquide ou gazeuse (vapeur). ; Elle gèle à 0 °C. ; Elle bout à 100 °C au niveau de la mer.|Un glaçon qui fond passe de l’état solide à l’état liquide.
sciences_hg|Vivant ou non vivant|Un être vivant naît, grandit, peut se reproduire et meurt. ; Il se nourrit. ; Les plantes aussi sont vivantes.|Un arbre est vivant ; un caillou ne l’est pas.
sciences_hg|Les besoins d’une plante|Une plante verte a besoin de lumière. ; Il lui faut de l’eau et de l’air. ; Ses racines puisent l’eau et des sels minéraux dans le sol.|Une plante laissée dans le noir jaunit et s’affaiblit.
anglais|Dire bonjour et se présenter|Hello veut dire bonjour. ; My name is… veut dire je m’appelle… ; Goodbye veut dire au revoir.|Hello, my name is Léa.
anglais|Les nombres de 1 à 12|one, two, three, four ; five, six, seven, eight ; nine, ten, eleven, twelve.|I am eight : j’ai huit ans.
emc|Les règles de vie|Les règles protègent chacun et aident à vivre ensemble. ; On écoute, on attend son tour, on respecte le matériel. ; Si quelqu’un est en danger ou embêté, on prévient un adulte.|Lever la main avant de parler, c’est respecter les autres.
emc|Les numéros d’urgence|15 : le SAMU. ; 17 : la police. 18 : les pompiers. ; 112 : les urgences partout en Europe.|On dit qui l’on est, où l’on est et ce qui se passe, sans raccrocher le premier.
logique|Les suites|Une suite obéit à une règle. ; Regarde ce qui change d’un élément au suivant. ; Vérifie ta règle sur tous les éléments.|2, 4, 6, 8 : on ajoute 2, le suivant est 10.
musique|Les notes|Les notes sont do, ré, mi, fa, sol, la, si. ; Un son peut être grave ou aigu. ; On peut jouer fort ou doucement.|Un petit oiseau chante des sons aigus.
arts|Les couleurs|Les couleurs primaires en peinture sont le bleu, le rouge et le jaune. ; En les mélangeant, on obtient d’autres couleurs. ; Le blanc éclaircit une couleur.|Bleu + jaune donne du vert.
sante|Bien dormir et bien manger|À ton âge, on a besoin d’environ 9 à 11 heures de sommeil. ; On mange des fruits et des légumes chaque jour. ; L’eau est la seule boisson indispensable.|Un verre d’eau désaltère mieux qu’un soda.
nature|Les saisons au jardin|Il y a quatre saisons. ; On sème beaucoup au printemps. ; On récolte beaucoup en été et en automne.|La tomate se récolte en été.
`;

const CM1 = `
geometrie|Droites perpendiculaires et parallèles|Deux droites perpendiculaires se coupent en formant un angle droit. ; Deux droites parallèles gardent toujours le même écart. ; On utilise la règle et l’équerre.|Les bords opposés d’une feuille sont parallèles.
francais|Les classes de mots|Le nom désigne une personne, un animal, une chose ou une idée. ; Le déterminant l’introduit, l’adjectif le précise. ; Le verbe exprime une action ou un état.|« Le petit chien aboie » : déterminant, adjectif, nom, verbe.
francais|L’imparfait|Il sert à décrire ou à raconter une habitude du passé. ; Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient. ; Seul le verbe être a un radical à part : j’étais.|Chaque été, nous jouions dans le jardin.
francais|Homophones : a ou à, et ou est|« a » est le verbe avoir : on peut dire « avait ». ; « est » est le verbe être : on peut dire « était ». ; « et » veut dire « et puis ».|Il a (avait) un vélo à réparer.
maths|Les grands nombres|On groupe les chiffres par trois, à partir de la droite. ; 1 000 milliers font 1 million. ; Pour comparer, on regarde d’abord le nombre de chiffres.|305 040 : trois cent cinq mille quarante.
maths|Les fractions|Le dénominateur dit en combien de parts égales on partage l’unité. ; Le numérateur dit combien de parts on prend. ; Une fraction peut dépasser 1.|3/4 d’une tarte : trois parts sur quatre parts égales.
geometrie|Périmètre et aire|Le périmètre est la longueur du tour. ; L’aire mesure la surface. ; Rectangle : périmètre = 2 × (longueur + largeur).|Rectangle de 5 cm sur 3 cm : périmètre 16 cm, aire 15 cm².
histoire_geo|Les premiers rois de France|Clovis est un roi des Francs, baptisé vers 500. ; Charlemagne est couronné empereur en 800. ; Hugues Capet devient roi en 987.|Sa famille, les Capétiens, a régné pendant des siècles.
histoire_geo|François Ier et Louis XIV|François Ier règne au début du XVIe siècle, à la Renaissance. ; Louis XIV règne de 1643 à 1715. ; Il installe la cour à Versailles.|Louis XIV est surnommé le Roi-Soleil.
histoire_geo|Habiter en France|On vit dans des villes, des campagnes, sur des littoraux ou à la montagne. ; Une métropole est une très grande ville qui rayonne. ; Les habitants ont besoin de se loger, travailler, se déplacer et se divertir.|Lyon est une métropole ; les Vosges sont un massif montagneux.
sciences_hg|Les mélanges|Dans un mélange homogène, on ne distingue pas les constituants. ; Dans un mélange hétérogène, on les voit. ; La filtration sépare un solide d’un liquide.|Eau salée : homogène. Eau et sable : hétérogène.
sciences_hg|La chaîne alimentaire|Elle commence presque toujours par un végétal. ; La flèche veut dire « est mangé par ». ; Si un maillon disparaît, les autres sont touchés.|Herbe → lapin → renard.
sciences_hg|Le Système solaire|Le Soleil est une étoile. ; Huit planètes tournent autour de lui. ; La Terre fait un tour sur elle-même en 24 heures environ.|Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.
anglais|Parler de ses goûts|I like… veut dire j’aime… ; I don’t like… veut dire je n’aime pas… ; Do you like…? sert à poser la question.|Do you like apples? Yes, I do.
anglais|Les jours de la semaine|Monday, Tuesday, Wednesday, Thursday ; Friday, Saturday, Sunday. ; En anglais, les jours prennent une majuscule.|Today is Saturday.
emc|Les symboles de la République|Le drapeau est bleu, blanc, rouge. ; La devise est Liberté, Égalité, Fraternité. ; L’hymne est La Marseillaise.|Marianne représente la République.
emc|La commune|Le maire dirige la commune avec le conseil municipal. ; Les conseillers municipaux sont élus. ; La commune s’occupe notamment des écoles primaires.|La mairie est la maison commune.
logique|Programmer un déplacement|Un programme est une suite d’instructions dans l’ordre. ; Une boucle répète des instructions. ; Si le résultat n’est pas bon, on cherche l’erreur et on corrige.|Répéter 3 fois « avancer » au lieu de l’écrire 3 fois.
musique|Le rythme|La pulsation est le battement régulier. ; Le tempo est sa vitesse. ; Un silence fait aussi partie de la musique.|Taper dans ses mains suit la pulsation.
arts|Regarder une œuvre|On dit d’abord ce que l’on voit. ; Puis les couleurs, les formes et la matière. ; Enfin ce que l’on ressent, et pourquoi.|Un portrait représente une personne, un paysage un lieu.
sante|Bouger chaque jour|Il est conseillé aux enfants de bouger au moins une heure par jour. ; On s’échauffe avant un effort. ; On boit de l’eau avant, pendant et après.|Aller à l’école à pied compte aussi.
nature|Les insectes utiles|L’abeille transporte le pollen d’une fleur à l’autre. ; La coccinelle mange des pucerons. ; On les protège en évitant les produits toxiques.|Sans pollinisation, beaucoup de fruits ne se formeraient pas.
`;

const CM2 = `
geometrie|Le cercle et les solides|Le rayon va du centre au cercle ; le diamètre vaut deux rayons. ; Un cube a 6 faces, 8 sommets et 12 arêtes.|Une roue de 30 cm de rayon a un diamètre de 60 cm.
francais|Sujet et compléments|Le sujet fait l’action ; le verbe s’accorde avec lui. ; Le complément d’objet direct répond à « qui ? » ou « quoi ? » après le verbe. ; Un complément de phrase peut souvent être déplacé ou supprimé.|« Ce matin, Lina lit un roman. » : « un roman » est complément d’objet direct.
francais|Le passé composé|Auxiliaire avoir ou être au présent, puis participe passé. ; Avec être, le participe passé s’accorde avec le sujet. ; Avec avoir, il ne s’accorde jamais avec le sujet.|Elles sont parties. Elles ont mangé.
francais|Le passé simple|C’est un temps du récit écrit. ; Il dit des actions brèves ou successives. ; On le rencontre surtout à la 3e personne.|Il entra, il vit la lettre, ils partirent.
maths|Les nombres décimaux|La virgule sépare la partie entière de la partie décimale. ; Après la virgule : dixièmes, centièmes, millièmes. ; 2,5 et 2,50 sont égaux.|3,45 = 3 unités + 4 dixièmes + 5 centièmes.
maths|La proportionnalité|Quand une quantité double, l’autre double aussi. ; On peut passer par la valeur d’une unité. ; 50 % veut dire la moitié, 25 % le quart.|3 cahiers coûtent 6 €, donc 1 cahier 2 € et 5 cahiers 10 €.
geometrie|Les angles et les triangles|Un angle droit mesure 90°. ; Un angle aigu est plus petit, un angle obtus plus grand. ; Un triangle équilatéral a trois côtés égaux.|Le coin d’une feuille forme un angle droit.
histoire_geo|La Révolution et l’Empire|En 1789, la Bastille est prise et la Déclaration des droits de l’homme et du citoyen est adoptée. ; La République est proclamée en 1792. ; Napoléon devient empereur en 1804.|Le 14 juillet est la fête nationale.
histoire_geo|La République et les deux guerres|Dans les années 1880, les lois Jules Ferry rendent l’école gratuite, laïque et l’instruction obligatoire. ; Première Guerre mondiale : 1914-1918. ; Seconde Guerre mondiale : 1939-1945.|Les Françaises obtiennent le droit de vote en 1944.
histoire_geo|La France dans l’Union européenne|L’Union européenne réunit 27 États. ; L’euro est la monnaie de beaucoup d’entre eux, pas de tous. ; La France a aussi des territoires d’outre-mer.|Strasbourg accueille le Parlement européen.
sciences_hg|Les sources d’énergie|Une énergie renouvelable se reconstitue vite. ; Vent, soleil et eau sont renouvelables. ; Pétrole, charbon et gaz naturel ne le sont pas.|Une éolienne transforme l’énergie du vent en électricité.
sciences_hg|La digestion et le sang|Les aliments sont transformés dans l’appareil digestif. ; Les nutriments passent dans le sang, surtout au niveau de l’intestin grêle. ; Le cœur met le sang en mouvement.|Bouche, œsophage, estomac, intestins.
sciences_hg|Le circuit électrique|Il faut un générateur, des fils et un récepteur. ; Le courant circule si le circuit est fermé. ; Les métaux sont conducteurs. On ne joue jamais avec les prises.|Un interrupteur ouvert éteint la lampe.
anglais|L’heure|What time is it? veut dire quelle heure est-il ? ; It’s three o’clock : il est trois heures. ; Half past three : trois heures et demie.|It’s half past eight.
anglais|Raconter avec was et were|was va avec I, he, she, it. ; were va avec you, we, they. ; Ils parlent du passé.|I was at home. They were happy.
emc|La laïcité|Chacun est libre de croire ou de ne pas croire. ; L’État est neutre envers les religions. ; À l’école publique, tous les élèves sont accueillis à égalité.|La charte de la laïcité est affichée dans les écoles publiques.
emc|Vérifier une information|On cherche qui parle et à quelle date. ; On compare plusieurs sources. ; On ne partage pas une information douteuse.|Un titre très choquant mérite d’être vérifié.
logique|Déduire|On part de ce qui est certain. ; On élimine les réponses impossibles. ; On vérifie que la réponse respecte tous les indices.|Si Léo n’est ni premier ni dernier parmi trois, il est deuxième.
musique|Les familles d’instruments|Cordes : violon, guitare. ; Vents : flûte, trompette. ; Percussions : tambour, xylophone.|Le piano a des cordes frappées par de petits marteaux.
arts|Plans et perspective|Au premier plan, les objets paraissent plus grands. ; Au loin, ils paraissent plus petits. ; L’horizon sépare souvent le ciel et la terre.|Une route semble se rétrécir au loin.
sante|Les gestes qui sauvent|D’abord se protéger et ne pas se mettre en danger. ; Puis alerter les secours. ; Pour une brûlure, on fait couler de l’eau tempérée dessus et on prévient un adulte.|Le 112 fonctionne dans toute l’Europe.
nature|La biodiversité|C’est la variété du vivant : espèces, milieux, individus. ; Les haies et les mares abritent beaucoup d’espèces. ; Composter nourrit le sol.|Un jardin varié accueille plus d’animaux.
`;

const parse = (block) => block.trim().split('\n').map((line, i) => {
  const [subject, title, points, example, clocks] = line.split('|');
  return { id: `${subject}-${i}`, subject, title, points: points.split(' ; '), example, clocks: clocks ? clocks.split(',') : [] };
});

const LESSONS = { ce2: parse(CE2), cm1: parse(CM1), cm2: parse(CM2) };

export const lessonsFor = (grade, subject) => (LESSONS[grade] || []).filter((l) => l.subject === subject);
