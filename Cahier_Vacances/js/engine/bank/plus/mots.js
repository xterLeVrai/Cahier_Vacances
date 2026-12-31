/**
 * Les mots en famille : familles de mots, radical, préfixes et suffixes, lettres finales muettes, sons.
 * CE1-CE2 : cycle 2 ; CM1 à 6e : formation des mots (cycle 3).
 * Même écriture que le reste de la banque ; « !rubrique » regroupe les questions pour le jeu « Les mots en famille ».
 */
const ce1 = `
@francais facile
!famille
# Les mots d’une même famille se ressemblent et parlent de la même idée.
Trouve l’intrus : quel mot n’est pas de la famille de « dent » ?|danse|dentiste|dentifrice|dentier|« Dentiste », « dentifrice » et « dentier » parlent des dents.
Trouve l’intrus : quel mot n’est pas de la famille de « lait » ?|laine|laitage|laitier|allaiter|La laine vient du mouton, mais ce n’est pas un mot de la famille de « lait ».
Trouve l’intrus : quel mot n’est pas de la famille de « jour » ?|joue|journée|journal|bonjour|La joue est une partie du visage.
Trouve l’intrus : quel mot n’est pas de la famille de « chat » ?|chapeau|chaton|chatte|chatière|Un chapeau se porte sur la tête.
T|Range chaque mot dans sa famille.|Famille de « fleur » : fleuriste / fleurir / fleurette|Famille de « lait » : laitier / laitage / allaiter
!muette
# Pense au féminin : on entend alors la dernière lettre.
=Écris en entier le mot qui manque (féminin : petite).|un ___ garçon|petit|Petite → petit : le « t » ne s’entend pas.
=Écris en entier le mot qui manque (féminin : grande).|un ___ arbre|grand|Grande → grand : le mot finit par un « d ».
=Écris en entier le mot qui manque (féminin : verte).|un pull ___|vert|Verte → vert.
=Écris en entier le mot qui manque (féminin : grosse).|un ___ ballon|gros|Grosse → gros : le mot finit par un « s ».
!son
# Dis les mots à voix haute et écoute bien.
Quel son entends-tu dans « loup », « roue » et « genou » ?|ou|on|oi|an|Les trois mots contiennent le son « ou ».
Quel son entends-tu dans « lapin », « sapin » et « jardin » ?|in|an|on|un son « a » seul|Les trois mots finissent par le son « in ».
Quel son entends-tu dans « poire », « roi » et « étoile » ?|oi|ou|on|in|Les trois mots contiennent le son « oi ».
Dans quel mot n’entends-tu pas le son « on » ?|pomme|pont|ballon|maison|Dans « pomme », on entend « o » puis « m ».
Dans quel mot n’entends-tu pas le son « ou » ?|robe|poule|hibou|mouton|« Robe » se dit avec le son « o ».
@francais moyen
!famille
# Cherche le petit mot caché que les autres ont en commun.
Quel mot est de la même famille que « jardin » ?|jardinier|jaune|jambon|girafe|Le jardinier s’occupe du jardin.
Quel mot est de la même famille que « chant » ?|chanteur|champ|chance|chantier|Le chanteur chante des chansons.
A|Associe chaque mot à un mot de sa famille.|dent → dentiste / fleur → fleuriste / lait → laitier / porte → portail
!muette
# Un mot de la même famille fait entendre la lettre muette.
=Écris le mot en entier (famille : regarder).|un beau ___|regard|Regarder → un regard.
=Écris le mot en entier (famille : chanter).|un joli ___|chant|Chanter → un chant.
=Écris le mot en entier (famille : laitage).|un bol de ___|lait|Laitage → lait.
`;

const ce2 = `
@francais facile
!famille
# Les mots d’une même famille ont un radical commun et un sens proche.
Trouve l’intrus : quel mot n’est pas de la famille de « terre » ?|terrible|terrain|terrasse|enterrer|« Terrible » vient de la terreur, pas de la terre.
Trouve l’intrus : quel mot n’est pas de la famille de « mer » ?|merci|marin|marée|maritime|« Merci » est un mot de politesse.
Trouve l’intrus : quel mot n’est pas de la famille de « bord » ?|bordeaux|bordure|déborder|border|« Bordeaux » est une ville et une couleur.
Trouve l’intrus : quel mot n’est pas de la famille de « porte » (celle que l’on ouvre) ?|transporter|portail|portière|portillon|« Transporter » vient du verbe « porter ».
Trouve l’intrus : quel mot n’est pas de la famille de « vent » ?|vendredi|venteux|éventail|ventiler|Le vendredi est un jour de la semaine.
Trouve l’intrus : quel mot n’est pas de la famille de « sel » ?|selle|salé|salière|saler|La selle sert à s’asseoir sur un cheval ou un vélo.
T|Range chaque mot dans sa famille.|Famille de « terre » : terrasse / enterrer / terrain / atterrir|Famille de « dent » : dentiste / dentition / dentifrice / édenté
T|Range chaque mot dans sa famille.|Famille de « chant » : chanteur / chanson / chantonner|Famille de « jardin » : jardiner / jardinier / jardinage
T|Range chaque mot dans sa famille.|Famille de « long » : longueur / allonger / longuement|Famille de « lourd » : lourdeur / alourdir / lourdement
!muette
# Mets l’adjectif au féminin : la consonne muette s’entend.
=Écris en entier le mot qui manque (féminin : longue).|un ___ voyage|long|Longue → long.
=Écris en entier le mot qui manque (féminin : basse).|un meuble ___|bas|Basse → bas.
=Écris en entier le mot qui manque (féminin : épaisse).|un brouillard ___|épais|Épaisse → épais.
=Écris en entier le mot qui manque (féminin : droite).|un chemin tout ___|droit|Droite → droit.
=Écris en entier le mot qui manque (féminin : lourde).|un sac ___|lourd|Lourde → lourd.
=Écris en entier le mot qui manque (féminin : blanche).|un drap ___|blanc|Blanche → blanc.
=Écris en entier le mot qui manque (féminin : ronde).|un ballon ___|rond|Ronde → rond.
=Écris en entier le mot qui manque (féminin : forte).|un vent ___|fort|Forte → fort.
!son
# Dis les mots à voix haute : on écoute le son, pas les lettres.
Quel son est commun à « bateau », « jaune » et « stylo » ?|le son « o »|le son « a »|le son « u »|le son « é »|Le son « o » peut s’écrire o, au ou eau.
Quel son est commun à « balai », « neige » et « forêt » ?|le son « è »|le son « a »|le son « i »|le son « o »|Le son « è » peut s’écrire ai, ei ou ê.
Quel son est commun à « pain », « sapin » et « peinture » ?|le son « in »|le son « an »|le son « on »|le son « i »|Le son « in » peut s’écrire in, ain ou ein.
Quel son est commun à « gant », « vent » et « lampe » ?|le son « an »|le son « on »|le son « in »|le son « a »|Le son « an » peut s’écrire an, en ou am.
Dans quel mot n’entends-tu pas le son « an » ?|ami|maman|chambre|enfant|Dans « ami », on entend « a » puis « m ».
Dans quel mot n’entends-tu pas le son « s » ?|maison|poisson|tasse|citron|Entre deux voyelles, un seul « s » se prononce « z ».
Dans quel mot n’entends-tu pas le son « k » ?|cerise|cadeau|kangourou|coq|Devant e et i, la lettre « c » se prononce « s ».
Dans quel mot n’entends-tu pas le son « g » de « gâteau » ?|girafe|gare|guitare|légume|Devant e et i, la lettre « g » se prononce « j ».
@francais moyen
!radical
# Le radical est la partie que l’on retrouve dans tous les mots de la famille.
=Écris le radical commun.|emmurer, muraille, muret, mural : ___|mur|On retrouve « mur » dans chaque mot.
=Écris le radical commun.|porter, transporter, porteur, emporter : ___|port|On retrouve « port » dans chaque mot.
=Écris le radical commun.|chaussure, chaussette, déchausser, chausson : ___|chauss|On retrouve « chauss » dans chaque mot.
=Écris le radical commun.|placer, déplacer, remplacer, emplacement : ___|plac|On retrouve « plac » dans chaque mot.
=Écris le radical commun.|lavage, lavable, délaver, lavabo : ___|lav|On retrouve « lav » dans chaque mot.
!famille
# Vérifie deux choses : les lettres en commun et le sens.
Quel mot est de la même famille que « fleur » ?|fleurir|flûte|flaque|fleuve|Fleurir, c’est donner des fleurs.
Quel mot est de la même famille que « long » ?|allonger|loupe|loger|linge|Allonger, c’est rendre plus long.
Trouve l’intrus : quel mot n’est pas de la famille de « laver » ?|lavande|délavé|lavable|lavage|La lavande est une plante.
Trouve l’intrus : quel mot n’est pas de la famille de « appeler » ?|pelouse|appel|rappeler|appellation|La pelouse est un terrain couvert d’herbe.
!muette
# Cherche un mot de la même famille pour entendre la dernière lettre.
=Écris le mot en entier (famille : rizière).|un bol de ___|riz|Rizière → riz.
=Écris le mot en entier (famille : marchander).|un ___ de glaces|marchand|Marchander → marchand.
=Écris le mot en entier (famille : goûter).|un ___ sucré|goût|Goûter → goût.
=Écris le mot en entier (famille : lardon).|une tranche de ___|lard|Lardon → lard.
=Écris le mot en entier (famille : bondir).|Le tigre a fait un ___.|bond|Bondir → un bond.
=Écris le mot en entier (famille : hauteur).|Il a sauté très ___.|haut|Hauteur → haut.
=Écris le mot en entier (famille : galoper).|Le cheval part au ___.|galop|Galoper → au galop.
=Écris le mot en entier (famille : retarder).|Je suis arrivé en ___.|retard|Retarder → en retard.
=Écris le mot en entier (famille : arrêter).|J’attends à l’___ de bus.|arrêt|Arrêter → l’arrêt. On écrit « à l’arrêt de bus ».
=Écris le mot en entier (famille : froide).|En hiver, il fait très ___.|froid|Froide → froid.
=Écris le mot en entier (famille : champêtre).|Le tracteur est dans le ___.|champ|Champêtre → champ : le « p » ne s’entend pas.
@francais difficile
!affixe
# Un préfixe se place avant le radical, un suffixe se place après.
=Avec le radical « saut » et un suffixe, écris le nom de celui qui saute.|un ___|sauteur|Saut + eur → sauteur.
=Avec le radical « jou » et un suffixe, écris le nom de celui qui joue.|un ___|joueur|Jou + eur → joueur.
=Avec le radical « chant » et un suffixe, écris le nom de celui qui chante.|un ___|chanteur|Chant + eur → chanteur.
Quel mot est formé avec un préfixe ajouté à « plier » ?|déplier|pliage|pliant|pliure|« Dé » est placé avant « plier » : c’est un préfixe.
Quel mot est formé avec un suffixe ajouté à « cour » (de « courir ») ?|coureur|parcourir|accourir|secourir|« Eur » est placé après le radical : c’est un suffixe.
Quel préfixe permet de dire le contraire de « possible » ?|im|re|dé|pré|Possible → impossible.
A|Associe chaque mot à sa définition.|refaire → faire une nouvelle fois / défaire → faire le contraire / faisable → que l’on peut faire / parfaire → rendre parfait
`;

const cm1 = `
@francais facile
!famille
# Une famille de mots partage un radical et une idée.
Trouve l’intrus : quel mot n’est pas de la famille de « terre » ?|terminer|terrestre|souterrain|territoire|« Terminer » vient de « terme », la fin.
Trouve l’intrus : quel mot n’est pas de la famille de « vent » ?|vente|venteux|ventilateur|paravent|La vente vient du verbe « vendre ».
T|Range chaque mot selon sa famille.|Famille de « mont » : montagne / montagnard / monticule|Famille de « mer » : marin / maritime / amerrir
!affixe
# Cherche le sens du préfixe.
Que signifie le préfixe dans « préhistoire » ?|avant|après|contre|avec|La préhistoire est la période avant l’écriture de l’histoire.
Que signifie le préfixe dans « revenir » ?|de nouveau, en arrière|avant|le contraire|au-dessus|« Re » marque le retour ou la répétition.
Que signifie le préfixe dans « illisible » ?|le contraire|de nouveau|avant|sous|Illisible : qu’on ne peut pas lire.
@francais moyen
!affixe
# Le suffixe indique souvent la nature du mot.
A|Associe chaque suffixe à son sens.|-ette → plus petit / -able → que l’on peut / -eur → celui qui fait / -ier → arbre ou métier
=Avec un suffixe, écris le nom de l’arbre qui donne des pommes.|un ___|pommier|Pomme + ier → pommier.
=Écris le nom qui désigne une petite maison.|une ___|maisonnette|Maison + ette → maisonnette.
=Écris le contraire de « patient » avec un préfixe.|Il est ___.|impatient|Im + patient → impatient.
!radical
# Attention : le radical peut changer un peu d’un mot à l’autre.
Quels mots appartiennent à la même famille que « fleur » ?|floral et floraison|flocon et flotte|flamme et flambeau|flûte et flûtiste|Le radical « fleur » devient « flor » dans certains mots.
Quel mot est de la même famille que « main » ?|manuel|matin|manteau|maison|« Manuel » vient du latin « manus », la main.
Quel mot est de la même famille que « lait » ?|allaitement|laideur|laine|laisser|Allaiter, c’est nourrir avec du lait.
!muette
# Trouve un mot de la même famille.
=Écris le mot en entier (famille : accorder).|Nous sommes d’___.|accord|Accorder → un accord.
=Écris le mot en entier (famille : reposer).|un moment de ___|repos|Reposer → le repos.
=Écris le mot en entier (famille : profonde).|un puits ___|profond|Profonde → profond.
`;

const cm2 = `
@francais facile
!affixe
# De nombreux préfixes viennent du grec ou du latin.
Que signifie « télé » dans « télescope » ?|au loin|petit|avec|sous|Un télescope permet de voir au loin.
Que signifie « micro » dans « microscope » ?|très petit|très grand|au loin|plusieurs|Un microscope permet de voir ce qui est très petit.
Que signifie « bi » dans « bimensuel » ?|deux|trois|dix|la moitié|Bimensuel : qui paraît deux fois par mois.
Que signifie « anti » dans « antivol » ?|contre|avant|avec|après|Un antivol protège contre le vol.
!famille
# Vérifie le sens avant de regarder les lettres.
Trouve l’intrus : quel mot n’est pas de la famille de « corps » ?|corde|corporel|corpulent|incorporer|« Corde » n’a aucun rapport de sens avec le corps.
Trouve l’intrus : quel mot n’est pas de la famille de « nom » ?|nombreux|nommer|surnom|prénom|« Nombreux » vient de « nombre ».
@francais moyen
!radical
# Un radical latin ou grec réunit des mots qui ne se ressemblent pas toujours.
Que veut dire le radical « aqua » dans « aquarium » et « aquatique » ?|eau|air|terre|feu|« Aqua » vient du latin et signifie « eau ».
Que veut dire « thermo » dans « thermomètre » ?|chaleur|temps|longueur|poids|Le thermomètre mesure la température.
Que veut dire « géo » dans « géographie » ?|terre|eau|ciel|vie|La géographie décrit la Terre.
Quel mot est de la même famille que « œil » ?|oculaire|oreillette|occuper|odorat|« Oculaire » vient du latin « oculus », l’œil.
A|Associe chaque élément à son sens.|-vore → qui mange / -logie → étude / poly- → plusieurs / auto- → soi-même
!affixe
# Sépare le mot : préfixe, radical, suffixe.
=Dans « incroyable », écris le préfixe.|Le préfixe est ___.|in / in-|in + croy + able.
=Dans « incroyable », écris le suffixe.|Le suffixe est ___.|able / -able|in + croy + able.
=Forme l’adverbe à partir de « lent ».|Il avance ___.|lentement|Lente + ment → lentement.
=Forme le nom à partir de « propre ».|La ___ de la chambre.|propreté|Propre + té → propreté.
!muette
# Cherche un mot de la même famille.
=Écris le mot en entier (famille : sanguin).|une prise de ___|sang|Sanguin → sang.
=Écris le mot en entier (famille : respecter).|le ___ des règles|respect|Respecter → le respect.
=Écris le mot en entier (famille : exploiter).|un bel ___|exploit|Exploiter → un exploit.
`;

const sixieme = `
@francais facile
!affixe
# Un mot dérivé se construit avec un préfixe, un suffixe ou les deux.
Comment est formé le mot « enterrement » ?|préfixe + radical + suffixe|radical seul|préfixe + radical|radical + suffixe|en + terre + ment.
Lequel de ces mots est un mot composé ?|porte-monnaie|portière|emporter|portage|Il réunit deux mots : « porte » et « monnaie ».
Lequel de ces mots est un mot simple ?|table|tablette|attabler|tableau noir|« Table » ne contient ni préfixe ni suffixe.
!radical
# Les racines grecques et latines éclairent le sens.
Que veut dire « chrono » dans « chronomètre » ?|temps|couleur|vitesse|nombre|« Chronos » signifie « temps » en grec.
Que veut dire « bio » dans « biologie » ?|vie|livre|deux|eau|La biologie est l’étude du vivant.
Que veut dire « graphe » dans « autographe » ?|écrire|voir|entendre|marcher|Un autographe est écrit de la main de la personne.
@francais moyen
!radical
# Une famille peut avoir deux formes de radical.
Quel adjectif appartient à la famille de « mer » ?|maritime|matinal|mural|mortel|Le radical latin « mar » désigne la mer.
Quel adjectif appartient à la famille de « nuit » ?|nocturne|notable|nouveau|nuageux|« Nocturne » vient du latin « nox, noctis », la nuit.
Quel adjectif appartient à la famille de « école » ?|scolaire|écolo|sculpté|solaire|« Scolaire » vient du latin « schola ».
T|Range chaque mot selon la racine.|Racine « hydr » (eau) : hydraulique / hydravion / déshydraté|Racine « aér » (air) : aérien / aération / aéroport
!famille
# Attention aux ressemblances trompeuses.
Trouve l’intrus : quel mot n’est pas de la famille de « lettre » ?|laitage|lettré|illettré|littéraire|« Laitage » appartient à la famille de « lait ».
Trouve l’intrus : quel mot n’est pas de la famille de « forme » ?|fourmi|formation|déformer|uniforme|La fourmi est un insecte.
!affixe
# Vérifie l’orthographe à la jonction du préfixe et du radical.
=Avec un préfixe, écris le contraire de « réel ».|C’est ___.|irréel|Ir + réel → irréel : deux « r ».
=Avec un préfixe, écris le contraire de « légal ».|C’est ___.|illégal|Il + légal → illégal : deux « l ».
=Avec un préfixe, écris le contraire de « mobile ».|Il reste ___.|immobile|Im + mobile → immobile : deux « m ».
=Forme le nom à partir du verbe « embellir ».|l’___ du quartier|embellissement|Embelliss + ement → embellissement.
`;

export default { ce1, ce2, cm1, cm2, '6e': sixieme };
