/**
 * La grammaire en jeu : nature des mots, fonctions, accords, homophones, phrases.
 * Même écriture que le reste de la banque ; les rubriques « !g-… » alimentent le jeu « La grammaire en jeu ».
 */
const ce1 = `
@francais facile
!g-nature
# Un nom désigne, un verbe dit ce que l’on fait.
Trouve l’intrus : quel mot n’est pas un nom ?|courir|maison|ballon|école|« Courir » est un verbe : on peut dire « je cours ».
Trouve l’intrus : quel mot n’est pas un verbe ?|table|chanter|sauter|dormir|« Table » est un nom : on dit « une table ».
T|Range les noms et les verbes.|Noms : chien / livre / fleur|Verbes : manger / jouer / lire
!g-phrase
# Une phrase commence par une majuscule et finit par un point.
Quelle phrase est bien écrite ?|Le chat dort.|le chat dort.|Le chat dort|chat Le dort.|Majuscule au début, point à la fin, mots dans l’ordre.
O|Remets les mots dans l’ordre pour faire une phrase.|Le / petit / garçon / mange / une / pomme.
O|Remets les mots dans l’ordre pour faire une phrase.|Ma / sœur / joue / dans / le / jardin.
!g-determinant
# « un » et « le » vont avec un nom masculin, « une » et « la » avec un nom féminin.
=Complète avec « un » ou « une ».|___ fleur rouge|une|On dit « une fleur ».
=Complète avec « un » ou « une ».|___ cartable neuf|un|On dit « un cartable ».
=Complète avec « le », « la » ou « les ».|___ enfants jouent.|les|Plusieurs enfants : « les ».
@francais moyen
!g-accord
# Au pluriel, on ajoute souvent un « s » au nom et à l’adjectif.
=Mets au pluriel : « un petit chat ».|des ___|petits chats|Le pluriel s’entend à « des » : petits chats.
Quelle écriture est juste ?|les ballons rouges|les ballon rouges|les ballons rouge|les ballon rouge|Le nom et l’adjectif prennent un « s ».
!g-sujet
# Pose la question « Qui est-ce qui… ? ».
Dans « Léo lance la balle. », qui fait l’action ?|Léo|la balle|lance|la|Qui est-ce qui lance ? Léo.
Dans « Les oiseaux chantent. », qui fait l’action ?|Les oiseaux|chantent|le chant|personne|Qui est-ce qui chante ? Les oiseaux.
=Complète avec « il » ou « elle ».|Mon père est là : ___ lit.|il|Mon père : « il ».
=Complète avec « ils » ou « elles ».|Les filles arrivent : ___ rient.|elles|Les filles : « elles ».
`;

const ce2 = `
@francais facile
!g-nature
# Déterminant, nom, adjectif, verbe, pronom : chaque mot a sa classe.
Trouve l’intrus : quel mot n’est pas un adjectif ?|jouet|joli|grand|rapide|« Jouet » est un nom.
Trouve l’intrus : quel mot n’est pas un déterminant ?|vite|mon|cette|des|« Vite » est un adverbe : il n’annonce pas un nom.
Trouve l’intrus : quel mot n’est pas un pronom sujet ?|avec|nous|elles|tu|« Avec » est une préposition.
T|Range chaque mot selon sa classe.|Noms : forêt / boulanger / courage|Verbes : grandir / peindre / voyager|Adjectifs : curieux / léger / énorme
Dans « Le gros chien aboie. », quel mot est l’adjectif ?|gros|Le|chien|aboie|« Gros » précise comment est le chien.
!g-sujet
# Encadre avec « C’est… qui » pour trouver le sujet.
Quel est le sujet dans « Demain, ma cousine viendra. » ?|ma cousine|Demain|viendra|ma|C’est ma cousine qui viendra.
Quel est le sujet dans « Dans le pré broutent les vaches. » ?|les vaches|le pré|broutent|Dans|Ce sont les vaches qui broutent, même placées après le verbe.
=Remplace le sujet par un pronom : « Paul et moi jouons. »|___ jouons.|Nous|Paul et moi : « nous ».
!g-phrase
# La phrase négative utilise « ne… pas », « ne… plus » ou « ne… jamais ».
=Écris à la forme négative : « Il pleut. »|Il ___.|ne pleut pas|La négation entoure le verbe.
Quelle phrase est interrogative ?|Viens-tu avec nous ?|Viens avec nous.|Tu viens avec nous.|Quelle chance !|Elle pose une question.
Quelle phrase donne un ordre ?|Range ta chambre.|Tu ranges ta chambre ?|Il range sa chambre.|Comme ta chambre est rangée !|Le verbe est à l’impératif : on demande de faire.
!g-homophone
# « a » peut se remplacer par « avait », « est » par « était ».
=Complète avec « a » ou « à ».|Léa ___ un vélo.|a|On peut dire « Léa avait un vélo ».
=Complète avec « a » ou « à ».|Il part ___ la mer.|à|On ne peut pas dire « avait ».
=Complète avec « et » ou « est ».|Mon frère ___ malade.|est|On peut dire « était malade ».
=Complète avec « son » ou « sont ».|Les clés ___ sur la table.|sont|On peut dire « étaient ».
=Complète avec « on » ou « ont ».|Ils ___ deux chats.|ont|On peut dire « avaient ».
@francais moyen
!g-accord
# Le verbe s’accorde avec son sujet.
=Écris le verbe « chanter » au présent.|Les enfants ___.|chantent|Les enfants = ils : -ent.
=Écris le verbe « jouer » au présent.|Tu ___ dehors.|joues|Avec « tu » : -es.
Quel groupe nominal est bien accordé ?|de belles images|de belle images|de belles image|de beaux images|« Image » est féminin, ici au pluriel.
=Mets au féminin : « un voisin content ».|une ___|voisine contente|On accorde le nom et l’adjectif.
Quelle phrase est juste ?|Le chien des voisins court.|Le chien des voisins courent.|Les chiens du voisin court.|Les chiens courts vite.|C’est le chien qui court : singulier.
!g-temps
# Cherche le mot qui indique le moment : hier, maintenant, demain.
=Écris le verbe « manger » au futur.|Demain, nous ___ des crêpes.|mangerons|Futur avec « nous » : -erons.
=Écris le verbe « être » à l’imparfait.|Hier, il ___ fatigué.|était|Imparfait : il était.
T|Range chaque phrase selon son temps.|Passé : Il jouait. / Nous chantions.|Présent : Tu ris. / Elle dort.|Futur : Je viendrai. / Vous lirez.
`;

const cm1 = `
@francais facile
!g-nature
# Observe ce que le mot fait dans la phrase.
Trouve l’intrus : quel mot n’est pas un adverbe ?|calme|calmement|souvent|très|« Calme » est ici un adjectif ou un nom ; les autres sont des adverbes.
Trouve l’intrus : quel mot n’est pas une préposition ?|mais|dans|sous|chez|« Mais » est une conjonction de coordination.
T|Range chaque déterminant.|Articles : le / une / des|Possessifs : mon / leurs / notre|Démonstratifs : ce / cette / ces
Dans « Je lui prête mon livre. », quelle est la classe de « lui » ?|pronom personnel|déterminant|nom|adjectif|« Lui » remplace une personne.
!g-fonction
# Un complément de phrase peut être déplacé ou supprimé.
Quel groupe est complément de phrase dans « Ce matin, Zoé arrose les fleurs. » ?|Ce matin|Zoé|arrose|les fleurs|On peut le déplacer ou l’enlever.
Dans « Le facteur apporte un colis. », quelle est la fonction de « un colis » ?|complément d’objet|sujet|complément de phrase|attribut du sujet|Il complète le verbe et ne se déplace pas.
Dans « Ma tante semble heureuse. », quelle est la fonction de « heureuse » ?|attribut du sujet|complément d’objet|épithète|sujet|Il suit le verbe d’état « sembler ».
!g-homophone
# Remplace par un autre mot pour vérifier.
=Complète avec « ce » ou « se ».|Il ___ lave les mains.|se|« se » accompagne un verbe : se laver.
=Complète avec « ces » ou « ses ».|Paul range ___ affaires, les siennes.|ses|« ses » = les siennes.
=Complète avec « ou » ou « où ».|Sais-tu ___ est mon sac ?|où|« où » indique le lieu.
=Complète avec « la » ou « là ».|Reste ___, je reviens.|là|« là » indique le lieu.
@francais moyen
!g-accord
# Cherche le noyau du groupe sujet.
=Écris le verbe « tomber » au présent.|Les feuilles du grand arbre ___.|tombent|Le noyau du sujet est « feuilles ».
=Écris le verbe « finir » au présent.|Léa et Tom ___ leur dessin.|finissent|Deux sujets : pluriel.
=Accorde « parti ».|Les filles sont ___.|parties|Avec « être », le participe passé s’accorde avec le sujet.
Quelle phrase est juste ?|Des nuages gris couvrent le ciel.|Des nuages gris couvre le ciel.|Des nuage gris couvrent le ciel.|Des nuages grises couvrent le ciel.|« Nuages » est masculin pluriel.
!g-temps
# Le passé composé = auxiliaire au présent + participe passé.
=Mets au passé composé : « Nous chantons. »|Nous ___.|avons chanté|Auxiliaire « avoir » + participe passé.
=Écris « prendre » au futur.|Vous ___ le train.|prendrez|Futur : vous prendrez.
T|Range chaque verbe conjugué selon son temps.|Imparfait : tu finissais / ils avaient|Passé composé : j’ai vu / elle est venue|Futur : nous irons / tu feras
`;

const cm2 = `
@francais facile
!g-fonction
# COD : « quoi ? qui ? » ; COI : « à qui ? de quoi ? ».
Dans « Nina écrit à sa grand-mère. », quelle est la fonction de « à sa grand-mère » ?|complément d’objet indirect|complément d’objet direct|sujet|attribut du sujet|Elle écrit à qui ? Le complément est introduit par « à ».
Dans « Le jardinier taille les rosiers. », quelle est la fonction de « les rosiers » ?|complément d’objet direct|complément d’objet indirect|complément de phrase|sujet|Il taille quoi ? Les rosiers, sans préposition.
Dans « Un vieux pont de pierre enjambe la rivière. », quelle est la fonction de « de pierre » ?|complément du nom|complément d’objet|attribut du sujet|complément de phrase|Il précise le nom « pont ».
=Remplace le complément par un pronom : « Je regarde la mer. »|Je ___ regarde.|la|« la » remplace « la mer ».
!g-phrase
# Compte les verbes conjugués.
Quelle phrase est une phrase complexe ?|Je lis pendant que tu dessines.|Je lis un roman passionnant.|Dans ma chambre, je lis chaque soir.|Mon frère et moi lisons.|Elle a deux verbes conjugués.
T|Phrase simple ou phrase complexe ?|Simple : Le vent souffle fort. / Les élèves rangent leurs cahiers.|Complexe : Il rit quand il me voit. / Elle chante et il danse.
!g-homophone
# « leur » devant un verbe ne prend jamais de « s ».
=Complète avec « leur » ou « leurs ».|Je ___ parle souvent.|leur|Devant un verbe, « leur » est invariable.
=Complète avec « leur » ou « leurs ».|Ils ont oublié ___ gants.|leurs|Déterminant devant un nom pluriel.
=Complète avec « quand », « quant » ou « qu’en ».|___ à moi, je reste.|Quant|« Quant à » veut dire « pour ce qui est de ».
=Complète avec « c’est », « s’est » ou « sait ».|Il ___ blessé au genou.|s’est / s'est|Avec un verbe pronominal : se blesser.
@francais moyen
!g-accord
# Avec « être », accord avec le sujet ; avec « avoir », regarde où est le COD.
=Accorde « arrivé ».|Mes cousines sont ___ hier.|arrivées|Féminin pluriel.
=Accorde « cueilli ».|Nous avons ___ des mûres.|cueilli|Le COD est placé après : pas d’accord.
=Accorde « cueilli ».|Les mûres que nous avons ___ sont sucrées.|cueillies|Le COD « que » (les mûres) est placé avant.
Quelle phrase est juste ?|La plupart des élèves sont présents.|La plupart des élèves est présent.|La plupart des élève sont présents.|La plupart des élèves sont présente.|Après « la plupart des… », le verbe est au pluriel.
!g-temps
# Au passé simple, on raconte une action soudaine ou terminée.
=Écris « arriver » au passé simple.|Soudain, un renard ___.|arriva|Il arriva.
=Écris « voir » au passé simple.|Ils ___ la mer pour la première fois.|virent|Ils virent.
Dans « Il dormait quand le réveil sonna. », pourquoi « dormait » est-il à l’imparfait ?|l’action durait déjà|l’action est soudaine|l’action est à venir|c’est un ordre|L’imparfait décrit ce qui est en cours.
`;

const sixieme = `
@francais facile
!g-nature
# Sépare la classe du mot (ce qu’il est) de sa fonction (son rôle).
Trouve l’intrus : quel mot n’est pas une conjonction de subordination ?|donc|quand|parce que|lorsque|« Donc » est une conjonction de coordination.
T|Range chaque mot selon sa classe.|Pronoms : celui-ci / personne / lequel|Adverbes : hier / beaucoup / soudain|Prépositions : malgré / parmi / envers
Dans « Le livre que je lis est long. », quelle est la classe de « que » ?|pronom relatif|conjonction de coordination|déterminant|préposition|Il reprend « le livre ».
!g-fonction
# Manipule : déplacer, supprimer, remplacer.
Dans « Les rues de la ville paraissent désertes. », quelle est la fonction de « désertes » ?|attribut du sujet|épithète|complément d’objet direct|complément du nom|Verbe d’état « paraître ».
Dans « Une lumière étrange éclaira la pièce. », quelle est la fonction de « étrange » ?|épithète|attribut du sujet|complément d’objet|complément de phrase|Placé près du nom, sans verbe entre les deux.
Dans « À la tombée de la nuit, les loups sortent. », quelle est la fonction de « À la tombée de la nuit » ?|complément circonstanciel de temps|complément d’objet indirect|sujet|complément du nom|Il répond à « quand ? » et peut se déplacer.
!g-phrase
# Une proposition s’organise autour d’un verbe conjugué.
Dans « Je sais que tu viendras. », « que tu viendras » est une proposition…|subordonnée|principale|indépendante|juxtaposée|Elle complète le verbe « sais ».
Comment sont reliées les propositions dans « Il pleut, nous rentrons. » ?|par juxtaposition|par coordination|par subordination|par un pronom relatif|Une simple virgule les sépare.
T|Range les mots de liaison.|Coordination : mais / car / or|Subordination : puisque / lorsque / bien que
@francais moyen
!g-accord
# Retrouve le donneur d’accord avant d’écrire.
=Écris « aimer » au présent.|C’est moi qui ___ ce film.|aime|« qui » reprend « moi » : première personne.
=Accorde « écrit ».|Les lettres qu’il a ___ sont longues.|écrites|COD placé avant : les lettres.
=Accorde « tombé ».|Les pommes sont ___ de l’arbre.|tombées|Avec « être » : accord avec le sujet.
Quelle phrase est juste ?|Chacun de ces élèves a son cahier.|Chacun de ces élèves ont leur cahier.|Chacun de ces élève a son cahier.|Chacuns de ces élèves a son cahier.|« Chacun » commande le singulier.
!g-temps
# L’impératif n’a pas de sujet ; le conditionnel a les terminaisons de l’imparfait.
=Écris « chanter » à l’impératif, 2e personne du singulier.|___ plus fort.|Chante|Pas de « s » à l’impératif des verbes en -er.
=Écris « pouvoir » au conditionnel présent.|Je ___ t’aider si tu voulais.|pourrais|Conditionnel : je pourrais.
=Écris « finir » au plus-que-parfait.|Elle ___ avant midi.|avait fini|Auxiliaire à l’imparfait + participe passé.
Dans « Si j’avais le temps, je viendrais. », à quel mode ou temps est « viendrais » ?|conditionnel présent|futur simple|imparfait|impératif présent|Il dépend d’une condition.
`;

export default { ce1, ce2, cm1, cm2, '6e': sixieme };
