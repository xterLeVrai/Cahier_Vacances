/**
 * 6e (bêta). Une ligne = question|bonne réponse|mauvaise|mauvaise|mauvaise|explication
 * T| = tri : T|consigne|catégorie:mot,mot|catégorie:mot,mot
 * O| = remise en ordre : O|consigne|premier,deuxième,troisième…
 */
export const BANK = {
  francais: {
    facile: `
Quelle est la classe du mot « souvent » ?|adverbe|adjectif|verbe|préposition|Il est invariable et précise le verbe.
Dans « Le vieux pêcheur raconte une légende », quel est le sujet ?|Le vieux pêcheur|une légende|raconte|vieux|On demande : qui est-ce qui raconte ?
À quel temps est « nous chantions » ?|imparfait|présent|futur|passé simple|La terminaison -ions avec le radical seul marque l’imparfait.
Quel mot est un synonyme de « intrépide » ?|courageux|craintif|paresseux|bavard|Intrépide : qui n’a pas peur.
Dans « illisible », que signifie le préfixe « il- » ?|le contraire|à nouveau|avant|au-dessus|Illisible : qu’on ne peut pas lire.
Comment appelle-t-on un court récit avec des animaux et une morale ?|une fable|un roman|une pièce|un article|La Fontaine en a écrit de célèbres.
Choisis la bonne écriture : « Les fleurs que j’ai … »|cueillies|cueilli|cueillis|cueillir|Le complément « que » (les fleurs) est placé avant : accord au féminin pluriel.
T|Classe ces mots.|Noms:courage,navire,tempête|Verbes:naviguer,affronter,revenir|Adjectifs:immense,rusé,féroce
Quel est l’infinitif de « ils prennent » ?|prendre|prener|prennre|pris|Prendre est un verbe irrégulier.
Quel mot est un antonyme de « sombre » ?|clair|noir|obscur|triste|L’antonyme dit le contraire.
Dans « un chien fidèle », « fidèle » est…|un adjectif|un nom|un verbe|un adverbe|Il qualifie le nom « chien ».
Quel est le pluriel de « un journal » ?|des journaux|des journals|des journaus|des journales|La plupart des noms en -al font -aux.
Choisis : « Il … parti hier. »|est|et|es|ai|On peut remplacer par « était » : c’est le verbe être.
Comment appelle-t-on les lignes d’un poème ?|des vers|des paragraphes|des chapitres|des répliques|Un groupe de vers forme une strophe.
Quel signe introduit les paroles d’un personnage ?|les deux-points et les guillemets|le point-virgule seul|la virgule seule|les points de suspension|Ils annoncent puis encadrent le dialogue.
Quelle est la classe du mot « table » ?|nom commun|verbe|adjectif|adverbe|Il désigne une chose et prend un déterminant.
Dans « Mon petit frère dort », quel est le verbe ?|dort|frère|petit|mon|Le verbe change avec le temps : il dormait, il dormira.
Quel mot est un déterminant ?|ces|vite|chanter|bleu|Il accompagne un nom : ces livres.
Quel pronom peut remplacer « Léa et moi » ?|nous|vous|ils|elles|La personne qui parle est comprise dans le groupe.
Quel est le féminin de « acteur » ?|actrice|acteuse|actesse|acteuresse|Comme directeur, directrice.
Quel mot est de la même famille que « terre » ?|enterrer|terrible|terminer|ternir|Les mots d’une famille partagent un radical et un sens.
Quel mot est un synonyme de « débuter » ?|commencer|finir|hésiter|continuer|Un synonyme a un sens proche.
Quel est le contraire de « accepter » ?|refuser|recevoir|admettre|prendre|On parle d’antonyme.
Quelle phrase est interrogative ?|Viens-tu demain ?|Tu viens demain.|Viens demain !|Comme tu viens tôt !|Elle pose une question.
Quelle phrase est à la forme négative ?|Je ne sais pas.|Je sais tout.|Sais-tu ?|Quel savoir !|La négation encadre le verbe.
Choisis la bonne écriture : « Il va … l’école. »|à|a|as|ah|« a » peut se remplacer par « avait », pas ici.
Choisis : « Léo … Nina sont amis. »|et|est|ai|es|On peut dire « et puis ».
Choisis : « … sac est à toi. »|Ce|Se|Ceux|Seu|« Ce » est un déterminant devant un nom.
Choisis : « Ils … partis. »|sont|son|sons|s’ont|On peut remplacer par « étaient ».
Quel est le pluriel de « un bateau » ?|des bateaux|des bateaus|des bateals|des bateauts|Les noms en -eau prennent un x.
Comment écrit-on le verbe avec « tu » : « tu … » (chanter, présent) ?|chantes|chante|chantent|chantez|Avec « tu », le verbe en -er prend -es.
Quel temps dans « Demain, je viendrai » ?|futur simple|imparfait|présent|passé composé|L’action est à venir.
Quel temps dans « J’ai fini » ?|passé composé|plus-que-parfait|futur|imparfait|Auxiliaire au présent et participe passé.
Quelle est la première personne du pluriel du verbe « finir » au présent ?|nous finissons|nous finons|nous finirons|nous finissions|Le deuxième groupe fait -issons.
Comment appelle-t-on le personnage principal d’un récit ?|le héros|le narrateur|l’éditeur|le figurant|Le narrateur n’est pas toujours le héros.
Qui écrit les pièces de théâtre ?|le dramaturge|le romancier|le fabuliste|le biographe|Molière en est un exemple.
Dans un dialogue de théâtre, les indications de jeu s’appellent…|des didascalies|des strophes|des chapitres|des rimes|Elles ne sont pas dites à voix haute.
Qui a écrit « Le Corbeau et le Renard » en vers français ?|Jean de La Fontaine|Victor Hugo|Jules Verne|Charles Perrault|Elle figure dans ses Fables.
Quel auteur a publié « Cendrillon » et « Le Petit Poucet » en 1697 ?|Charles Perrault|Jean de La Fontaine|Homère|Jules Verne|Ses Contes sont célèbres.
T|Classe ces mots.|Déterminants:la,mes,ces|Pronoms:nous,elle,ils|Prépositions:avec,sous,chez
O|Range ces mots dans l’ordre alphabétique.|bateau,brume,marin,mer,voile`,
    moyen: `
« La mer est un miroir » est…|une métaphore|une comparaison|une personnification|une rime|L’image est donnée sans mot de comparaison.
« Le vent hurlait sa colère » est…|une personnification|une comparaison|une répétition|un dialogue|Le vent agit comme une personne.
Quelle est la fonction de « très rusé » dans « Ulysse est très rusé » ?|attribut du sujet|complément d’objet direct|complément de phrase|sujet|Il suit le verbe « être » et qualifie le sujet.
Quelle forme est au passé simple ?|ils partirent|ils partaient|ils partiront|ils partent|Le passé simple sert au récit écrit.
Dans « Il offre un livre à sa sœur », « à sa sœur » est…|complément d’objet indirect|complément d’objet direct|attribut|sujet|Il complète le verbe avec la préposition « à ».
Quel verbe est à l’impératif ?|Écoutez !|Vous écoutez.|Vous écouterez.|Écoutant|L’impératif donne un ordre ou un conseil, sans sujet exprimé.
Dans « Si j’avais un bateau, je partirais », « partirais » est au…|conditionnel présent|futur simple|imparfait|présent|Il dit ce qui arriverait à une condition.
Quelle proposition est subordonnée dans « Je rentre quand la nuit tombe » ?|quand la nuit tombe|Je rentre|la nuit|Je|Elle commence par « quand » et dépend de l’autre.
O|Range ces mots du moins intense au plus intense.|inquiet,effrayé,terrifié
Quel est le complément d’objet direct dans « Le marin répare sa voile » ?|sa voile|Le marin|répare|marin|On demande : le marin répare quoi ?
« Fort comme un lion » est…|une comparaison|une métaphore|une personnification|une rime|Le mot « comme » relie les deux images.
Quel temps utilise « nous avions fini » ?|plus-que-parfait|passé composé|imparfait|futur antérieur|Auxiliaire à l’imparfait et participe passé.
Que signifie le suffixe « -able » dans « lavable » ?|qui peut être lavé|qui lave les autres|qui a été lavé|petit lavage|-able exprime la possibilité.
Dans « Demain, nous partirons », « Demain » est…|un complément circonstanciel de temps|le sujet|un complément d’objet|un attribut|On peut le déplacer ou le supprimer.
Choisis : « Les enfants … joué dehors. »|ont|on|sont|onde|On peut remplacer par « avaient ».
Un héros qui triomphe grâce à son intelligence utilise…|la ruse|la force brute|la chance seule|la fuite|C’est le cas d’Ulysse face au Cyclope.
Dans « Les élèves écoutent le conteur », « le conteur » est…|complément d’objet direct|sujet|attribut|complément de temps|Les élèves écoutent qui ?
Dans « Au printemps, les fleurs s’ouvrent », « Au printemps » est…|complément circonstanciel de temps|sujet|complément d’objet direct|attribut|On peut le déplacer.
Dans « Ce géant semble gentil », « gentil » est…|attribut du sujet|épithète|complément d’objet|sujet|Il suit un verbe d’état : sembler.
Dans « une sombre forêt », « sombre » est…|épithète|attribut|sujet|adverbe|Il est directement lié au nom.
Dans « le château du roi », « du roi » est…|complément du nom|complément d’objet direct|attribut|sujet|Il précise le nom « château ».
Combien de verbes conjugués y a-t-il dans « Il court, tombe et se relève » ?|trois|un|deux|quatre|court, tombe, se relève.
Une phrase complexe contient…|plusieurs verbes conjugués|un seul verbe conjugué|aucun verbe|seulement des noms|Elle réunit plusieurs propositions.
Deux propositions reliées par « mais » sont…|coordonnées|juxtaposées|subordonnées|relatives|Une conjonction de coordination les relie.
Deux propositions séparées par une simple virgule sont…|juxtaposées|coordonnées|subordonnées|interrogatives|Aucun mot ne les relie.
Quel est le passé simple de « il est » ?|il fut|il était|il sera|il a été|Être : je fus, tu fus, il fut.
Quel est le passé simple de « ils ont » ?|ils eurent|ils avaient|ils auront|ils aient|Avoir : ils eurent.
Quel est le futur de « je vais » ?|j’irai|je vaisrai|j’allais|j’irais|Aller change de radical au futur.
Choisis : « Il faut que tu … attention. »|fasses|fais|feras|faisais|Après « il faut que », on emploie le subjonctif.
Choisis : « Si tu viens, nous … contents. »|serons|serions|soyons|étions|Si + présent, puis futur.
Que signifie le préfixe « pré- » dans « préhistoire » ?|avant|après|contre|autour|La préhistoire précède l’histoire écrite.
Que signifie « re- » dans « relire » ?|de nouveau|jamais|à moitié|loin|Relire : lire encore.
Qu’est-ce que le champ lexical de la mer ?|des mots liés à la mer, comme vague, marée, écume|des synonymes exacts de « mer »|des mots qui riment avec « mer »|des noms de bateaux seulement|Ils renvoient au même thème.
Un mot qui a plusieurs sens est…|polysémique|synonyme|invariable|composé|Exemple : la feuille d’arbre et la feuille de papier.
Dans « Il a un cœur de pierre », le sens est…|figuré|propre|contraire|scientifique|Il n’a pas vraiment une pierre dans la poitrine.
Deux vers qui se terminent par le même son…|riment|forment une métaphore|sont des répliques|sont des paragraphes|La rime joue sur les sonorités.
Un vers de douze syllabes s’appelle…|un alexandrin|un octosyllabe|un décasyllabe|un quatrain|L’octosyllabe en a huit.
Une strophe de quatre vers est…|un quatrain|un tercet|un sonnet|un distique|Le tercet en a trois.
Dans la légende, qui est le Minotaure ?|un monstre à tête de taureau|un cheval ailé|un géant à un œil|un serpent à plusieurs têtes|Thésée l’affronte dans le labyrinthe.
T|Classe selon le type de phrase.|Déclaratives:Il neige,Je pars ce soir|Interrogatives:Où vas-tu ?,Est-ce prêt ?|Impératives:Ferme la porte,Écoute-moi
O|Range ces étapes d’un récit.|situation initiale,élément déclencheur,péripéties,dénouement,situation finale`,
    difficile: `
Choisis : « La foule des curieux … sur la place. »|se presse|se pressent|se presses|se pressant|Le noyau du sujet est « la foule », au singulier.
Choisis : « Les lettres qu’elle a … »|écrites|écrit|écrits|écrite|Accord avec « que », mis pour les lettres, placé avant.
Quelle phrase contient une proposition relative ?|Le héros qui revient est épuisé.|Le héros revient et il dort.|Quand il revient, il dort.|Il revient épuisé.|La relative commence par « qui » et complète un nom.
Que signifie la racine « bio » dans « biologie » ?|la vie|la terre|le temps|le livre|Bio vient du grec et désigne la vie.
Que signifie la racine « chrono » ?|le temps|la couleur|l’eau|le son|Un chronomètre mesure le temps.
Qui est l’auteur auquel on attribue « L’Odyssée » ?|Homère|Ésope|Molière|Victor Hugo|L’Iliade et l’Odyssée lui sont attribuées.
Un narrateur qui dit « je » et participe à l’histoire est…|un narrateur personnage|l’auteur forcément|un lecteur|un personnage muet|Il ne faut pas confondre narrateur et auteur.
T|Classe selon le temps.|Imparfait:je voyais,il faisait,nous étions|Passé simple:je vis,il fit,nous fûmes|Futur:je verrai,il fera,nous serons
Choisis : « Elles se sont … les mains. »|lavé|lavées|lavés|laver|Le complément d’objet « les mains » est placé après : pas d’accord.
Choisis : « C’est toi qui … raison. »|as|a|à|ont|Le verbe s’accorde avec « toi », repris par « qui ».
Quel mot est formé avec la racine « aqua » ?|aquarium|agriculture|altitude|acrobate|Aqua signifie eau en latin.
« Je t’ai appelé mille fois » est…|une hyperbole|une comparaison|une personnification|un proverbe|On exagère volontairement.
Quel mode exprime un ordre ?|l’impératif|l’indicatif imparfait|le participe|l’infinitif passé|Exemple : « Viens. »
Un récit merveilleux se reconnaît à…|des faits magiques acceptés comme normaux|des chiffres précis|une enquête de police|une recette|Fées, métamorphoses et objets magiques.
Dans « Bien qu’il pleuve, il sort », la subordonnée exprime…|une opposition|un but|une cause|un lieu|« Bien que » introduit une concession.
Choisis : « Les fillettes sont … en courant. »|parties|partis|partie|partir|Avec être, accord avec le sujet.
Choisis : « Ils ont … de bonnes crêpes. »|mangé|mangés|mangées|manger|Le complément d’objet est après le verbe : pas d’accord.
Choisis : « La maison que nous avons … est ancienne. »|visitée|visité|visités|visiter|« que » reprend « la maison », placé avant.
Choisis : « Chacun de vous … sa place. »|a|avez|ont|as|« Chacun » commande le singulier.
Choisis : « Ni la pluie ni le vent ne nous … »|arrêteront|arrêtera pas|arrêteras|arrêterons|Avec deux sujets, le pluriel est ici naturel.
Choisis : « Elle a mis des chaussures … »|marron|marrons|marronnes|marronne|La couleur tirée d’un nom reste invariable.
Choisis : « Des robes … »|bleu clair|bleues claires|bleue claire|bleus clairs|L’adjectif de couleur composé est invariable.
Choisis : « … que soit ta réponse, je t’écoute. »|Quelle|Quel que|Qu’elle|Quelles|« Quelle que » s’accorde avec « réponse ».
Choisis : « Je voudrais savoir … il est venu. »|quand|quant|qu’en|camp|« Quand » interroge sur le moment.
Dans « La nouvelle que tu annonces me réjouit », « que tu annonces » est…|une proposition relative|une proposition indépendante|un complément de temps|une question|Elle complète le nom « nouvelle ».
Dans « Je pense qu’il viendra », la subordonnée est…|complétive|relative|circonstancielle de lieu|interrogative|Elle complète le verbe « penser ».
Dans « Il reste chez lui parce qu’il neige », la subordonnée exprime…|la cause|le but|la conséquence|l’opposition|« parce que » donne la raison.
Dans « Parle plus fort pour qu’on t’entende », la subordonnée exprime…|le but|la cause|le temps|l’opposition|« pour que » annonce l’objectif.
Dans « Il a tant couru qu’il est épuisé », la seconde partie exprime…|la conséquence|le but|la condition|la comparaison|« tant… que ».
Quelle phrase est à la voix passive ?|Le dragon est vaincu par le chevalier.|Le chevalier vainc le dragon.|Le chevalier est courageux.|Le dragon est parti.|Le sujet subit l’action.
Quel est le sens de « perplexe » ?|hésitant, ne sachant que penser|très joyeux|très rapide|en colère|Perplexe : embarrassé devant un choix.
Quel est le sens de « redoutable » ?|qui fait peur par sa force|qui doute souvent|qui est très doux|qui se répète|De « redouter », craindre.
Que signifie la racine « géo » ?|la terre|le ciel|le feu|la voix|Géographie : description de la Terre.
Que signifie la racine « hydro » ?|l’eau|l’air|la pierre|la lumière|Hydraulique, hydravion.
« Ses cheveux sont de l’or » est…|une métaphore|une comparaison|une personnification|une énumération|Aucun mot de comparaison.
« Le soleil sourit à la vallée » est…|une personnification|une comparaison|une antithèse|une rime|Le soleil reçoit un geste humain.
Répéter un même mot au début de plusieurs vers s’appelle…|une anaphore|une antithèse|une hyperbole|une métaphore|L’anaphore insiste.
Opposer « le jour » et « la nuit » dans une même phrase crée…|une antithèse|une anaphore|une personnification|une énumération|Deux idées contraires sont rapprochées.
T|Classe ces figures.|Comparaisons:fort comme un bœuf,blanc comme neige|Personnifications:le vent gémit,la ville dort|Hyperboles:mourir de rire,un océan de larmes
O|Range ces mots du moins intense au plus intense.|frais,froid,glacial`
  },
  histoire_geo: {
    facile: `
Sur quel continent les plus anciens humains connus sont-ils apparus ?|en Afrique|en Europe|en Amérique|en Océanie|Les plus anciens fossiles humains y ont été découverts.
Où l’agriculture est-elle apparue très tôt, il y a environ 10 000 ans ?|au Proche-Orient|en Grande-Bretagne|en Australie|au Groenland|On parle du Croissant fertile.
Quel fleuve traverse l’Égypte ancienne ?|le Nil|l’Euphrate|le Gange|le Rhin|Ses crues fertilisaient les terres.
Comment s’appelle l’écriture des anciens Égyptiens ?|les hiéroglyphes|l’alphabet latin|les chiffres arabes|le braille|Champollion les a déchiffrés en 1822.
Dans quelle cité grecque est née une démocratie antique ?|Athènes|Sparte|Rome|Carthage|Seuls les citoyens votaient.
Selon la légende, qui a fondé Rome ?|Romulus|César|Auguste|Ulysse|La date légendaire est 753 av. J.-C.
Qu’est-ce qu’une métropole ?|une grande ville qui rayonne|un petit village|un port de pêche uniquement|une forêt|Elle concentre habitants, emplois et services.
Comment appelle-t-on la période avant l’écriture ?|la Préhistoire|l’Antiquité|le Moyen Âge|la Renaissance|L’écriture marque le passage à l’Antiquité.
Que construisait-on pour les pharaons de l’Ancien Empire ?|des pyramides|des cathédrales|des châteaux forts|des gratte-ciel|Elles servaient de tombeaux.
Quelle mer relie la Grèce, l’Égypte et Rome ?|la Méditerranée|la mer du Nord|la mer Baltique|la mer Rouge seulement|Les marchandises et les idées y circulaient.
Qu’est-ce qu’un littoral ?|la zone au bord de la mer|le sommet d’une montagne|le centre d’un désert|un quartier de gare|Il est entre terre et mer.
Comment appelle-t-on les habitants qui vont travailler chaque jour dans une autre commune ?|des navetteurs|des nomades|des touristes|des migrants saisonniers|Ils font l’aller-retour.
Quel outil représente toute la Terre en volume ?|un globe|un plan de métro|une frise|un cadastre|Une carte, elle, est à plat.
Les premiers humains vivaient surtout…|de chasse et de cueillette|de l’industrie|du commerce de la soie|de l’agriculture intensive|L’agriculture est venue bien plus tard.
Comment appelle-t-on le scientifique qui fouille le sol pour étudier le passé ?|un archéologue|un géologue|un astronome|un notaire|Il étudie les traces matérielles.
Avec quelle pierre les humains préhistoriques taillaient-ils souvent des outils ?|le silex|le marbre|la craie|l’ardoise|Il se taille en bords tranchants.
Quelle découverte a permis de se chauffer et de cuire les aliments ?|la maîtrise du feu|l’imprimerie|la roue à aubes|l’électricité|Elle a changé la vie des groupes.
Dans quelle grotte française peut-on connaître de célèbres peintures préhistoriques ?|Lascaux|Versailles|Carnac|Chambord|Elle se trouve en Dordogne.
Comment appelle-t-on les peuples qui se déplacent sans habitat fixe ?|des nomades|des sédentaires|des citadins|des sénateurs|Le contraire est « sédentaire ».
Que désigne le mot « sédentaire » ?|qui vit dans un lieu fixe|qui voyage sans cesse|qui chasse la baleine|qui écrit des lois|L’agriculture favorise la sédentarité.
Comment appelle-t-on le roi d’Égypte ancienne ?|le pharaon|le consul|l’empereur de Chine|le doge|Il dirigeait le pays et le culte.
Qui écrivait et tenait les comptes en Égypte ?|le scribe|le gladiateur|le légionnaire|le navigateur|L’écriture était un métier.
Sur quel support végétal les Égyptiens écrivaient-ils ?|le papyrus|le plastique|le parchemin de soie|l’ardoise|Il est fabriqué avec une plante du Nil.
Où se trouve Athènes ?|en Grèce|en Italie|en Égypte|en Espagne|C’est aujourd’hui la capitale du pays.
Où se trouve Rome ?|en Italie|en Grèce|en Turquie|en France|Elle est traversée par le Tibre.
Comment les Grecs appelaient-ils leurs cités-États ?|des polis|des nomes|des cantons|des duchés|D’où vient le mot « politique ».
Quels jeux les Grecs célébraient-ils en l’honneur de Zeus ?|les jeux Olympiques|les jeux du cirque|les tournois de chevaliers|les fêtes du Nil|Ils se tenaient tous les quatre ans.
Comment appelle-t-on les soldats de l’armée romaine organisée en légions ?|les légionnaires|les hoplites|les samouraïs|les mousquetaires|Les hoplites sont grecs.
Quel monument romain transportait l’eau vers les villes ?|l’aqueduc|l’amphithéâtre|l’arc de triomphe|le temple|Le pont du Gard en faisait partie.
Comment s’appelle la place publique au centre d’une ville romaine ?|le forum|le gymnase|le donjon|le parvis du Louvre|L’agora est la place grecque.
Qu’est-ce qu’une capitale ?|la ville où siège le gouvernement|la ville la plus ancienne|le plus grand port|une région agricole|Paris est celle de la France.
Que montre la légende d’une carte ?|la signification des symboles|la date des vacances|le prix du voyage|le nom du lecteur|Elle permet de lire la carte.
Quel point cardinal est opposé au nord ?|le sud|l’est|l’ouest|le nord-est|Est et ouest sont aussi opposés.
Combien y a-t-il d’océans dans le découpage scolaire courant ?|cinq|deux|sept|dix|Pacifique, Atlantique, Indien, Arctique et Austral.
Quel est le plus grand océan ?|le Pacifique|l’Atlantique|l’Indien|l’Arctique|Il couvre une très grande partie du globe.
Comment appelle-t-on l’espace rural ?|la campagne|le centre-ville|la métropole|le quartier d’affaires|On y trouve villages et cultures.
Où peut-on trouver une station balnéaire ?|au bord de la mer|au centre d’un désert de glace|dans une mine|sur un sommet enneigé|Elle accueille des vacanciers.
T|Classe ces lieux.|Espaces urbains:métropole,centre-ville,banlieue|Espaces ruraux:village,champ,hameau
O|Range du plus petit au plus grand.|quartier,ville,région,pays,continent`,
    moyen: `
Entre quels fleuves se trouve la Mésopotamie ?|le Tigre et l’Euphrate|le Nil et le Congo|la Seine et la Loire|le Pô et le Tibre|Son nom veut dire « entre les fleuves ».
Comment s’appelle l’écriture en forme de coins de Mésopotamie ?|cunéiforme|hiéroglyphique|alphabétique|idéographique chinoise|On la gravait dans l’argile.
Qu’est-ce que le monothéisme ?|la croyance en un seul dieu|la croyance en plusieurs dieux|l’absence de religion|le culte des ancêtres|Le judaïsme, le christianisme et l’islam sont monothéistes.
Qui est considéré comme le premier empereur romain ?|Auguste|Jules César|Néron|Constantin|Il porte ce titre d’Auguste en 27 av. J.-C.
Quel empereur autorise le christianisme en 313 ?|Constantin|Auguste|Néron|Charlemagne|On parle de l’édit de Milan.
Comment appelle-t-on les routes qui reliaient la Chine à la Méditerranée ?|les routes de la soie|la voie Appienne|la route du Rhum|le chemin de ronde|Marchandises et idées y circulaient.
Qu’est-ce qu’un espace de faible densité ?|un espace où vivent peu d’habitants au km²|une ville très peuplée|un quartier d’affaires|une zone industrielle|La montagne ou le désert en sont des exemples.
O|Range ces périodes de la plus ancienne à la plus récente.|Préhistoire,Antiquité,Moyen Âge,Temps modernes,Époque contemporaine
Comment appelle-t-on les dieux des Grecs, installés selon le mythe sur une montagne ?|les dieux de l’Olympe|les dieux du Nil|les saints|les lares|Zeus est leur roi.
Comment s’appelle le grand temple d’Athéna à Athènes ?|le Parthénon|le Colisée|le Panthéon de Rome|la pyramide de Khéops|Il domine l’Acropole.
Quelle assemblée joue un grand rôle dans la République romaine ?|le Sénat|l’Ecclésia|le Parlement européen|les états généraux|Ses membres sont les sénateurs.
Quel monument romain servait aux combats de gladiateurs ?|l’amphithéâtre|l’aqueduc|les thermes|le forum|Le Colisée en est un.
Quel texte est au cœur du judaïsme ?|la Torah|le Coran|l’Iliade|le Code civil|Elle fait partie de la Bible hébraïque.
Qu’est-ce qu’un aménagement ?|une transformation d’un espace pour répondre à des besoins|une carte ancienne|un type de climat|une fête locale|Route, digue ou éco-quartier en sont.
Pourquoi les hautes montagnes sont-elles peu peuplées ?|pentes et froid rendent la vie plus difficile|il est interdit d’y vivre|il n’y a jamais d’eau|la mer les recouvre|Les contraintes sont fortes mais pas insurmontables.
Comment appelle-t-on la révolution liée aux débuts de l’agriculture et de l’élevage ?|la révolution néolithique|la révolution industrielle|la Révolution française|la révolution numérique|Elle s’est étalée sur des millénaires.
Quel animal a été domestiqué avant les débuts de l’agriculture ?|le chien|la poule|le cheval|le chameau|Il accompagnait les chasseurs.
Quelle cité de Mésopotamie est souvent citée parmi les toutes premières villes ?|Uruk|Sparte|Carthage|Lutèce|L’écriture y est très tôt attestée.
Sur quoi les Mésopotamiens écrivaient-ils le plus souvent ?|des tablettes d’argile|du papier|des peaux de poisson|des plaques de verre|On y imprimait des signes avec un roseau.
Qui a déchiffré les hiéroglyphes en 1822 ?|Champollion|Pasteur|Napoléon|Darwin|Il s’est aidé de la pierre de Rosette.
Quel poète est lié à la guerre de Troie dans l’Iliade ?|Homère|Virgile|Molière|Ésope|L’Iliade lui est attribuée.
Selon le récit, quelle ruse permet aux Grecs d’entrer dans Troie ?|le cheval de bois|un tunnel de glace|un ballon|un pont de cordes|C’est un épisode mythologique célèbre.
Quelle déesse protège Athènes ?|Athéna|Héra|Aphrodite|Artémis|La ville porte un nom proche du sien.
Dans la légende de Rome, quel animal nourrit Romulus et Rémus ?|une louve|une ourse|une lionne|une biche|La louve est un symbole de Rome.
Comment appelle-t-on les magistrats élus à la tête de la République romaine ?|les consuls|les pharaons|les archontes de Sparte|les rois|Ils étaient deux, élus pour un an.
Quel général romain a conquis la Gaule ?|Jules César|Auguste|Néron|Hannibal|La conquête s’achève dans les années 50 av. J.-C.
Quel chef gaulois se rend à Alésia en 52 av. J.-C. ?|Vercingétorix|Clovis|Astérix|Attila|Astérix est un personnage de bande dessinée.
Quel était le nom romain de la ville située à l’emplacement de Paris ?|Lutèce|Lugdunum|Massalia|Burdigala|Lugdunum désigne Lyon.
Quel prophète est associé aux dix commandements dans la Bible ?|Moïse|Homère|Romulus|Hammurabi|C’est un récit religieux.
Quelle ville est au cœur du récit biblique du roi David et du Temple ?|Jérusalem|Athènes|Rome|Babylone|Le Temple y est construit sous Salomon selon la Bible.
Quel est le texte sacré des chrétiens ?|la Bible|le Coran|l’Odyssée|le code d’Hammurabi|Elle comprend l’Ancien et le Nouveau Testament.
Quelle dynastie chinoise est au pouvoir en même temps qu’une grande partie de l’Empire romain ?|les Han|les Ming|les Qing|les Tang|Les routes de la soie relient indirectement les deux.
Qu’est-ce que la densité de population ?|le nombre d’habitants par km²|le nombre de maisons|la hauteur des immeubles|le nombre de villes|On divise la population par la surface.
Quel désert chaud est le plus vaste du monde ?|le Sahara|le Gobi|le Kalahari|l’Atacama|Il s’étend en Afrique du Nord.
Comment appelle-t-on un quartier spontané de logements précaires ?|un bidonville|un lotissement|une technopole|un parc naturel|On en trouve dans de nombreuses grandes villes.
Qu’est-ce qu’une zone industrialo-portuaire ?|des usines installées près d’un port|une plage surveillée|une réserve d’animaux|un quartier de musées|Les matières arrivent par bateau.
Quelle énergie utilise un parc installé en mer face aux côtes ?|le vent|le charbon|le bois|le pétrole raffiné|On parle d’éolien en mer.
Qu’est-ce que la mobilité ?|les déplacements des personnes|la construction des maisons|la culture des champs|le climat d’une région|Trajets, transports et voyages.
T|Classe ces mots.|Préhistoire:silex,grotte ornée,chasse|Antiquité:écriture,empire,cité
O|Range ces régimes de Rome.|monarchie,république,empire`,
    difficile: `
Environ combien d’êtres humains vivent sur Terre aujourd’hui ?|8 milliards|800 millions|80 milliards|2 milliards|La barre des 8 milliards a été franchie en 2022.
Quel continent est le plus peuplé ?|l’Asie|l’Afrique|l’Europe|l’Amérique|Il rassemble plus de la moitié de l’humanité.
Pourquoi les littoraux attirent-ils des habitants ?|pour les ports, les activités et le tourisme|parce qu’il n’y neige jamais|parce qu’ils sont tous vides|parce qu’on n’y paie pas d’impôts|Beaucoup d’échanges mondiaux passent par la mer.
Qui dirigeait Athènes au Ve siècle av. J.-C. et a marqué sa démocratie ?|Périclès|Alexandre le Grand|Hannibal|Cléopâtre|Il fut élu stratège de nombreuses fois.
Lequel de ces groupes n’était pas citoyen à Athènes ?|les femmes|les hommes libres nés de parents athéniens|les stratèges|les membres de l’assemblée|Femmes, esclaves et étrangers étaient exclus.
T|Classe ces mots selon la civilisation.|Égypte:pharaon,pyramide,momie|Grèce:cité,agora,Parthénon|Rome:sénat,forum,légion
O|Range ces événements du plus ancien au plus récent.|début de l’agriculture,apparition de l’écriture,fondation légendaire de Rome,début de l’Empire romain
Qu’appelle-t-on « la paix romaine » ?|une longue période de stabilité dans l’Empire|un traité avec la Chine|la fin de la Préhistoire|une fête religieuse|Elle couvre surtout les Ier et IIe siècles.
Quel roi de Babylone est connu pour son code de lois ?|Hammurabi|Ramsès II|Périclès|Constantin|Le code fut gravé sur une stèle.
Quelle langue parlaient les Romains ?|le latin|le grec seulement|le gaulois|l’hébreu|Le grec était aussi très utilisé à l’est.
Qu’est-ce que l’urbanisation ?|la croissance de la population et de l’espace des villes|la disparition des routes|le retour à la forêt|la pêche industrielle|Plus de la moitié de l’humanité vit en ville.
Quelle ville est une métropole mondiale ?|New York|Remiremont|Rocamadour|Barfleur|Elle influence le monde entier.
Que veut dire « développement durable » ?|répondre aux besoins d’aujourd’hui sans compromettre ceux de demain|construire le plus vite possible|interdire toute activité|produire sans limite|Économie, social et environnement.
En quelle année situe-t-on, par convention, la chute de l’Empire romain d’Occident ?|476|1492|313|1789|C’est un repère traditionnel.
Quelle grande différence sépare la démocratie d’Athènes de la nôtre ?|seule une minorité d’habitants pouvait voter|personne ne votait|les enfants gouvernaient|le vote était réservé aux étrangers|Femmes, esclaves et étrangers étaient exclus.
Comment appelle-t-on l’assemblée des citoyens d’Athènes ?|l’Ecclésia|le Sénat|le Parlement|le concile|Les citoyens y votaient les lois.
Quelle victoire grecque sur les Perses a lieu en 490 av. J.-C. ?|Marathon|Alésia|Actium|Verdun|Salamine suit en 480 av. J.-C.
Qui a conquis un immense empire jusqu’à l’Indus au IVe siècle av. J.-C. ?|Alexandre le Grand|Périclès|Jules César|Attila|Il était roi de Macédoine.
Quelle cité d’Afrique du Nord affronte Rome lors des guerres puniques ?|Carthage|Alexandrie|Sparte|Babylone|Hannibal était carthaginois.
En quelle année le Vésuve ensevelit-il Pompéi ?|79|476|52|313|Les fouilles montrent la vie d’une ville romaine.
Comment appelle-t-on l’adoption par les peuples conquis des manières de vivre romaines ?|la romanisation|la colonisation grecque|la mondialisation|la sédentarisation|Langue, villes et coutumes se diffusent.
Quel empereur accorde en 212 la citoyenneté à presque tous les hommes libres de l’Empire ?|Caracalla|Auguste|Néron|Constantin|C’est l’édit de Caracalla.
Quelle nouvelle capitale Constantin fonde-t-il ?|Constantinople|Alexandrie|Ravenne|Lyon|Aujourd’hui Istanbul.
En quelle année le christianisme devient-il religion officielle de l’Empire, sous Théodose ?|vers 380|vers 50|vers 800|vers 1492|L’édit de 313 l’autorisait seulement.
Quelle ville était appelée Massalia par les Grecs ?|Marseille|Nice|Narbonne|Lyon|Des Grecs de Phocée l’ont fondée vers 600 av. J.-C.
Qu’appelle-t-on une source historique ?|une trace du passé qui permet de le connaître|un cours d’eau ancien|un résumé inventé|une opinion récente|Texte, objet ou monument.
Quelle différence entre mythe et fait historique ?|le fait est établi par des preuves|le mythe est toujours daté|il n’y en a aucune|le fait est toujours merveilleux|Les historiens confrontent les sources.
Qu’est-ce qu’une mégapole ?|une très grande ville, souvent de plus de 10 millions d’habitants|un village isolé|une chaîne de montagnes|un petit port|Le seuil de 10 millions est couramment utilisé.
Qu’est-ce qu’une mégalopole ?|un vaste ensemble de grandes villes reliées|une seule tour très haute|une ville abandonnée|un désert urbain|La côte nord-est des États-Unis en est un exemple.
Où la population mondiale est-elle très concentrée ?|en Asie de l’Est et du Sud|en Antarctique|au centre du Sahara|au Groenland|Chine et Inde en font partie.
Quel pays est devenu le plus peuplé du monde en 2023 ?|l’Inde|la Chine|les États-Unis|l’Indonésie|Selon les estimations de l’ONU.
Qu’est-ce qu’un risque sur un littoral ?|la montée de la mer et les submersions|l’absence de vent|la disparition des marées|un excès de montagnes|Les tempêtes menacent les zones basses.
Que signifie « protéger un littoral » ?|limiter les constructions et préserver les milieux|bétonner toute la côte|interdire de regarder la mer|assécher l’océan|Le Conservatoire du littoral agit en France.
Qu’est-ce que l’étalement urbain ?|l’extension de la ville sur les campagnes|la démolition des villes|la hausse des immeubles seulement|la baisse du nombre de routes|Il consomme des terres.
Dans un espace de faible densité, quelle difficulté est fréquente ?|l’éloignement des services|les embouteillages permanents|le manque de place|la foule dans les transports|Écoles, médecins ou commerces peuvent être loin.
Qu’est-ce qu’un front pionnier ?|une zone que l’on met nouvellement en valeur|une ligne de métro|la première rue d’une ville|une frontière fermée|En Amazonie, il s’accompagne de déforestation.
T|Classe ces personnages.|Grèce:Périclès,Homère|Rome:Auguste,Constantin|Mésopotamie:Hammurabi,Gilgamesh
O|Range ces événements du plus ancien au plus récent.|bataille de Marathon,conquête de la Gaule,éruption du Vésuve,édit de Milan,chute de l’Empire romain d’Occident
O|Range ces dates.|490 av. J.-C.,52 av. J.-C.,79,313,476`
  },
  sciences_hg: {
    facile: `
Quelle est la plus petite unité du vivant ?|la cellule|l’organe|l’os|la molécule d’eau|Tous les êtres vivants sont formés de cellules.
Que produit une plante verte grâce à la photosynthèse ?|de la matière organique et du dioxygène|seulement de l’eau|des métaux|du pétrole|Elle utilise lumière, eau et dioxyde de carbone.
Comment appelle-t-on le passage de l’état liquide à l’état solide ?|la solidification|la fusion|la vaporisation|la condensation|L’eau qui gèle se solidifie.
Quel instrument mesure une masse ?|une balance|un thermomètre|un baromètre|une règle|La masse s’exprime en grammes ou kilogrammes.
Laquelle est une énergie renouvelable ?|l’énergie solaire|le charbon|le pétrole|le gaz naturel|Le Soleil se renouvelle à notre échelle.
À quoi sert un objet technique ?|à répondre à un besoin|à décorer seulement|à pousser tout seul|à rien|Sa fonction d’usage répond à un besoin.
T|Classe ces matériaux.|Métaux:fer,cuivre,aluminium|Matières plastiques:PVC,polystyrène,nylon|Matériaux d’origine naturelle:bois,laine,coton
Quel gaz est indispensable à notre respiration ?|le dioxygène|le diazote|l’hélium|le dioxyde de carbone|Nous rejetons davantage de dioxyde de carbone à l’expiration.
Comment appelle-t-on le passage de l’eau liquide à la vapeur ?|la vaporisation|la fusion|la solidification|la condensation|L’évaporation en est une forme.
Autour de quoi la Terre tourne-t-elle en un an ?|le Soleil|la Lune|Mars|elle-même seulement|La révolution dure environ 365 jours.
Quel est le satellite naturel de la Terre ?|la Lune|le Soleil|Vénus|une comète|Elle tourne autour de la Terre.
Que mange un herbivore ?|des végétaux|de la viande|des minéraux seulement|rien|La vache est herbivore.
Quel objet transforme l’énergie du vent en électricité ?|une éolienne|un radiateur|une pile|un frein|Ses pales font tourner un générateur.
Quel est le premier maillon d’une chaîne alimentaire ?|un végétal chlorophyllien|un aigle|un renard|un champignon|Il fabrique sa propre matière.
Quel organe permet aux poissons de respirer dans l’eau ?|les branchies|les poumons|les écailles|les nageoires|Les branchies captent le dioxygène dissous dans l’eau.
Comment s’appelle l’eau à l’état solide ?|la glace|la vapeur|la buée|la rosée|La buée et la rosée sont de l’eau liquide.
Quel est le rôle principal des racines d’une plante ?|absorber l’eau et les sels minéraux|fabriquer les fleurs|capter la lumière|produire le pollen|Elles fixent aussi la plante au sol.
Quelle source d’énergie utilise une centrale hydroélectrique ?|l’eau en mouvement|le charbon|le vent|l’uranium|L’eau fait tourner une turbine reliée à un alternateur.
Quelle étoile est la plus proche de la Terre ?|le Soleil|la Lune|Vénus|l’étoile polaire|La Lune et Vénus ne sont pas des étoiles.`,
    moyen: `
Un mélange d’eau et de sel dissous est…|homogène|hétérogène|gazeux|solide|On ne distingue plus le sel.
Que se passe-t-il pour la masse quand on dissout du sucre dans l’eau ?|les masses s’additionnent|le sucre perd sa masse|la masse double|l’eau disparaît|La matière se conserve.
Quel caractère partagent les mammifères ?|ils ont des mamelles|ils ont des plumes|ils pondent tous des œufs|ils ont six pattes|Les petits sont allaités.
Combien de pattes a un insecte ?|six|huit|quatre|dix|L’araignée, avec huit pattes, n’est pas un insecte.
Quel mouvement de la Terre explique le jour et la nuit ?|sa rotation sur elle-même|son tour autour du Soleil|le tour de la Lune|les marées|Un tour dure environ 24 heures.
Dans un circuit, quel élément fournit l’énergie ?|la pile|la lampe|l’interrupteur|le fil|C’est le générateur.
Que code un ordinateur avec des 0 et des 1 ?|toutes ses informations|seulement les lettres|seulement les sons|rien|Textes, images et sons sont numérisés.
O|Range le trajet des aliments.|bouche,œsophage,estomac,intestin grêle,gros intestin
Comment séparer le sable de l’eau ?|par filtration|par congélation du sable|avec un aimant|en ajoutant du sucre|Le filtre retient les grains.
Comment récupérer le sel dissous dans l’eau ?|par évaporation|par filtration|par décantation|avec une passoire|L’eau part, le sel reste.
Que transporte le sang aux organes ?|du dioxygène et des nutriments|seulement de l’air|des os|de la salive|Il emporte aussi les déchets.
Qu’est-ce que la biodiversité ?|la diversité des êtres vivants|la taille d’un animal|une sorte de roche|un appareil|Espèces, individus et milieux.
Dans un programme, une boucle sert à…|répéter des instructions|éteindre l’ordinateur|effacer le programme|dessiner un fil|Exemple : répéter 4 fois.
Quel organe commande les mouvements volontaires ?|le cerveau|l’estomac|le foie|le poumon|Les nerfs transmettent l’ordre aux muscles.
Une énergie fossile, par exemple…|le pétrole|le vent|le Soleil|l’eau d’une rivière|Elle s’est formée sur des millions d’années.
Un animal qui mange des végétaux et des animaux est…|omnivore|herbivore|carnivore|décomposeur|L’être humain est omnivore.
Quel est le rôle d’un interrupteur ?|ouvrir ou fermer le circuit|fournir l’énergie|produire de la lumière|augmenter la tension|Circuit ouvert : le courant ne passe plus.
Comment appelle-t-on le passage de la vapeur d’eau à l’eau liquide ?|la condensation|la fusion|la vaporisation|la solidification|C’est la buée sur une vitre froide.
Lequel de ces matériaux est attiré par un aimant ?|le fer|l’aluminium|le cuivre|le plastique|Tous les métaux ne sont pas attirés.
Qu’est-ce qu’un algorithme ?|une suite d’instructions pour résoudre un problème|une pièce de l’ordinateur|un câble électrique|un écran|Une recette de cuisine en est une image.`,
    difficile: `
Comment s’appelle la transformation des feuilles mortes en matière minérale ?|la décomposition|la germination|la pollinisation|la respiration|Des êtres vivants du sol s’en chargent.
Quelle est la planète la plus éloignée du Soleil ?|Neptune|Saturne|Uranus|Jupiter|Pluton est classée comme planète naine.
Qu’est-ce que la germination ?|le début du développement d’une graine|la chute des feuilles|la mort d’une plante|la fabrication du pollen|La graine a besoin d’eau, d’air et d’une température adaptée.
Quelle grandeur se mesure en degrés Celsius ?|la température|la masse|le volume|la force|On utilise un thermomètre.
Dans les conditions habituelles, à quelle température l’eau pure bout-elle au niveau de la mer ?|100 °C|0 °C|50 °C|37 °C|Et elle gèle à 0 °C.
T|Classe ces animaux.|Vertébrés:grenouille,aigle,truite,renard|Invertébrés:escargot,abeille,araignée,ver de terre
O|Range ces étapes de la vie d’un objet.|extraction des matières premières,fabrication,utilisation,recyclage
Pourquoi y a-t-il des saisons ?|l’axe de la Terre est incliné|la Lune cache le Soleil|la Terre s’arrête|le Soleil s’éteint en hiver|L’inclinaison change l’ensoleillement au cours de l’année.
Qu’est-ce que la puberté ?|la période où le corps devient capable de se reproduire|une maladie|une mue des dents de lait|un sommeil long|Elle débute à des âges variables.
La fermentation du pain est due à…|des levures|du sel|des cailloux|la farine seule|Les levures sont des micro-organismes.
Un capteur sert à…|recueillir une information|fournir des matières premières|décorer|couper le courant à coup sûr|Lumière, température ou présence.
Quelle unité mesure le volume ?|le litre|le gramme|le mètre|le degré|Ou le mètre cube.
Un conducteur électrique, par exemple…|le cuivre|le plastique|le verre|le bois sec|C’est pourquoi les fils sont en cuivre.
Que devient une chenille après la chrysalide ?|un papillon|un ver de terre|une araignée|une abeille|C’est une métamorphose.
Lors d’un mélange d’huile et d’eau, que voit-on après repos ?|deux couches, l’huile au-dessus|un mélange homogène|deux couches, l’eau au-dessus|l’huile disparaît|Le mélange est hétérogène et l’huile est moins dense.
Comment appelle-t-on les animaux sans colonne vertébrale ?|les invertébrés|les vertébrés|les mammifères|les reptiles|Insectes, mollusques et vers en font partie.
Quel est le rôle de la pollinisation ?|transporter le pollen vers le pistil|arroser la fleur|disperser les racines|faire tomber les feuilles|Elle permet ensuite la formation du fruit et des graines.
Pour obtenir de l’eau potable, il ne suffit pas que l’eau soit limpide, car…|elle peut contenir des microbes ou des substances dissoutes|elle est trop lourde|elle est toujours chaude|elle ne contient rien|Une eau claire n’est pas forcément potable.
Dans un objet technique, un moteur électrique sert à…|transformer l’énergie électrique en mouvement|stocker des informations|mesurer une température|isoler les fils|Il convertit l’énergie.`
  },
  anglais: {
    facile: `
Complete: « She … to school by bus. »|goes|go|going|gone|3e personne du singulier : on ajoute -es.
« There … two cats in the garden. »|are|is|be|am|Pluriel : there are.
Que veut dire « What’s your favourite subject? »|Quelle est ta matière préférée ?|Quel âge as-tu ?|Où habites-tu ?|Quelle heure est-il ?|Subject : matière.
Comment dit-on « bibliothèque » ?|library|bookshop|kitchen|station|« Bookshop » est une librairie.
« I can swim » veut dire…|je sais nager|je dois nager|je nage souvent|je voulais nager|Can exprime une capacité.
Quel mot désigne « mercredi » ?|Wednesday|Tuesday|Thursday|Monday|Les jours prennent une majuscule.
Complete: « I … eleven years old. »|am|have|is|are|En anglais, on dit « I am » pour l’âge.
Que veut dire « breakfast » ?|petit déjeuner|déjeuner|dîner|goûter|Break + fast.
Quel est le pluriel de « child » ?|children|childs|childes|childrens|Pluriel irrégulier.
Complete: « This is Tom. … bike is red. »|His|Her|Its|Their|His pour un garçon.
Comment dit-on « quinze » ?|fifteen|fifty|five|fourteen|Fifty veut dire cinquante.
« Where do you live? » demande…|où tu habites|quand tu viens|comment tu vas|ce que tu aimes|Where : où.
Quel mot désigne la cuisine ?|kitchen|bedroom|bathroom|garden|La pièce où l’on prépare les repas.
Comment dit-on « jeudi » ?|Thursday|Tuesday|Thirsty|Saturday|« Thirsty » veut dire assoiffé.
Complete: « We … two dogs. »|have got|has got|are got|is got|Avec we : have got.
Que veut dire « I’m hungry » ?|J’ai faim|J’ai soif|Je suis fatigué|Je suis en colère|Hungry : affamé.
Quel mot désigne une chambre ?|bedroom|bathroom|classroom|kitchen|Bed : lit.
Complete: « … is your name? »|What|Where|When|Who|What : quel.`,
    moyen: `
« Look! He … now. »|is running|runs|run|ran|Action en cours : be + verbe en -ing.
Question correcte :|Do you play football?|Play you football?|Does you play football?|You do play football?|Do + sujet + verbe.
Passé de « go » :|went|goed|gone|goes|Go est irrégulier.
« Yesterday we … at home. »|were|was|are|be|Were avec we.
Que veut dire « You mustn’t run here »|tu ne dois pas courir ici|tu peux courir ici|tu n’es pas obligé de courir|tu sais courir|Mustn’t exprime une interdiction.
Complete: « The book is … the table. » (sur)|on|in|under|at|On : sur.
O|Put the words in order.|My,brother,usually,plays,tennis
Complete: « He … TV every evening. »|watches|watch|watching|is watch|He : watches.
Négation de « They like fish » :|They don’t like fish.|They doesn’t like fish.|They not like fish.|They aren’t like fish.|Don’t + base verbale.
Passé de « make » :|made|maked|make|making|Make, made, made.
Complete: « … your sister play chess? »|Does|Do|Is|Are|Troisième personne du singulier.
« It’s half past three » signifie…|il est trois heures et demie|il est deux heures et demie|il est trois heures et quart|il est quatre heures moins le quart|Half past : et demie.
« Turn left » veut dire…|tourne à gauche|tourne à droite|va tout droit|arrête-toi|Left : gauche.
Complete: « There isn’t … milk. »|any|some|a|many|Any dans une phrase négative.
Complete: « My brother … football on Saturdays. »|plays|play|playing|is play|3e personne du singulier : -s.
Que veut dire « She is older than me » ?|Elle est plus âgée que moi|Elle est plus jeune que moi|Elle est aussi âgée que moi|Elle est la plus âgée|Older than : plus âgé que.
Passé de « have » :|had|haved|has|having|Have, had, had.
Complete: « There are … books on the desk. » (quelques)|some|any|a|much|Some dans une phrase affirmative.
« How much is it? » demande…|le prix|l’heure|l’âge|le chemin|How much : combien.`,
    difficile: `
Comparatif de « big » :|bigger than|more big than|biger than|the biggest of|La consonne double.
Superlatif de « good » :|the best|the goodest|the better|the most good|Good, better, the best.
« She doesn’t … coffee. »|like|likes|liking|liked|Après doesn’t, le verbe reste à la base.
« How … apples are there? »|many|much|long|old|Many avec ce qui se compte.
Passé de « see » :|saw|seed|seen|sees|See, saw, seen.
Que veut dire « I’m looking forward to the holidays »|j’ai hâte d’être en vacances|je cherche mes vacances|je reviens de vacances|je déteste les vacances|Look forward to : avoir hâte.
T|Sort the words.|Food:bread,cheese,apple|Clothes:shirt,shoes,coat|School:ruler,desk,timetable
Complete: « I … to London last year. »|went|go|have go|going|« Last year » appelle le prétérit.
Question correcte au passé :|Did you see the film?|Did you saw the film?|Do you saw the film?|Saw you the film?|Après did, base verbale.
Comparatif de « interesting » :|more interesting|interestinger|most interesting|interesting than|Adjectif long : more.
« You don’t have to come » veut dire…|tu n’es pas obligé de venir|tu ne dois pas venir|tu ne peux pas venir|tu n’es jamais venu|Absence d’obligation.
Complete: « We are going … visit a museum. »|to|for|at|of|Be going to + verbe.
Complete: « She is good … maths. »|at|in|on|to|Good at.
« Whose bag is this? » demande…|à qui est ce sac|où est ce sac|quel est ce sac|combien coûte ce sac|Whose : à qui.
Complete: « If it rains, we … at home. »|will stay|stayed|stays|staying|Après « if » + présent, on emploie will.
Passé de « buy » :|bought|buyed|brought|buys|« Brought » est le passé de « bring ».
Complete: « I have lived here … 2020. »|since|for|during|from|Since + point de départ.
Que veut dire « You should sleep » ?|Tu devrais dormir|Tu vas dormir|Tu peux dormir|Tu as dormi|Should exprime un conseil.
Complete: « This bag is …; I bought it yesterday. »|mine|my|me|I|Mine : le mien.`
  },
  emc: {
    facile: `
Qui représente les élèves de la classe au collège ?|les délégués|le professeur principal|le gestionnaire|les parents|Ils sont élus par les élèves.
Que signifie la laïcité à l’école publique ?|l’école est neutre et accueille chacun|une religion y est obligatoire|on ne peut rien croire|seuls les adultes ont des droits|Chacun est libre de croire ou non.
Quel document fixe les règles de vie du collège ?|le règlement intérieur|le bulletin scolaire|l’emploi du temps|le carnet de santé|Il précise droits et obligations.
Que faire face à un harcèlement ?|en parler à un adulte de confiance|se taire|répondre par des coups|partager les moqueries|Le 3018 peut aussi être appelé.
Quelle est la devise de la République ?|Liberté, Égalité, Fraternité|Travail et patience|Un pour tous|Paix et joie|Elle figure dans la Constitution.
Comment s’appelle la personne qui dirige un collège ?|le principal ou la principale|le maire|le préfet|le recteur|On parle de chef d’établissement.
Qu’est-ce que le respect ?|tenir compte de la dignité des autres|être toujours d’accord|obéir aux plus grands en tout|ne jamais parler|On peut respecter sans partager l’avis.
Quel emblème est un symbole de la République ?|le drapeau tricolore|un blason de club|une mascotte|un logo commercial|Bleu, blanc, rouge.
Que fête-t-on le 14 juillet ?|la fête nationale|la fin de l’année scolaire|la fête du travail|l’armistice de 1918|Elle rappelle 1789 et 1790.
Quel numéro d’urgence européen peut-on composer ?|112|3018 uniquement|118|000|Le 112 fonctionne dans toute l’Union européenne.
Trier ses déchets, c’est un geste…|de citoyenneté et de protection de l’environnement|obligatoire seulement pour les adultes célèbres|sans effet|interdit au collège|Chacun peut agir à son niveau.
Au collège, où trouve-t-on des livres et de l’aide pour chercher des informations ?|au CDI|à la vie scolaire|à l’infirmerie|au réfectoire|CDI : centre de documentation et d’information.
Que faire si l’on est témoin d’un accident ?|se protéger et alerter les secours|filmer sans rien faire|partir sans prévenir|déplacer le blessé à tout prix|Protéger, alerter, puis secourir selon ses capacités.
Quel personnage féminin représente la République française ?|Marianne|Jeanne d’Arc|Cléopâtre|Victoria|Son buste est souvent présent dans les mairies.
Quel est l’hymne national ?|La Marseillaise|Le Chant du départ|L’Hymne à la joie|La Parisienne|L’Hymne à la joie est l’hymne européen.`,
    moyen: `
Quel texte de 1789 affirme des droits fondamentaux ?|la Déclaration des droits de l’homme et du citoyen|le Code de la route|le traité de Rome|le règlement intérieur|Elle date d’août 1789.
Quelle convention protège les droits des enfants depuis 1989 ?|la Convention internationale des droits de l’enfant|la Convention de Genève|la Charte olympique|le Code civil|Elle a été adoptée par l’ONU.
Avant de partager une image choquante, il faut…|vérifier son origine|la partager vite|ajouter un commentaire|la recadrer|Une image peut être truquée ou sortie de son contexte.
Publier la photo d’un camarade demande…|son accord et celui de ses responsables|aucun accord|seulement de la flouter un peu|l’accord d’un inconnu|C’est le droit à l’image.
Qu’est-ce qu’une discrimination ?|traiter quelqu’un moins bien pour un critère interdit|donner une note|former des équipes au hasard|porter des lunettes|Origine, sexe ou handicap, par exemple.
Qui dirige la commune ?|le maire avec le conseil municipal|le préfet seul|le principal du collège|le député|Les conseillers municipaux sont élus.
Qu’est-ce qu’un préjugé ?|une idée toute faite avant de connaître|une loi|une note|une preuve|Il peut mener à la discrimination.
La liberté d’expression a-t-elle des limites ?|oui, l’injure et la diffamation sont interdites|non, aucune|oui, on ne peut jamais critiquer|seulement le week-end|La loi fixe ces limites.
Un mot de passe solide est…|long, unique et secret|son prénom|123456|partagé avec la classe|On ne le réutilise pas partout.
Qu’est-ce que la solidarité ?|aider et soutenir les autres|gagner seul|ignorer les difficultés|juger vite|Elle peut être individuelle ou collective.
En cas de cyberharcèlement, il faut d’abord…|garder les preuves et en parler à un adulte|répondre par des insultes|tout effacer sans rien dire|créer un faux compte|Les captures d’écran aident à agir.
Combien d’étoiles compte le drapeau européen ?|douze|vingt-sept|quinze|six|Le nombre ne dépend pas du nombre d’États membres.
Qu’est-ce qu’une association ?|un groupe de personnes réunies autour d’un projet sans chercher à partager des bénéfices|une entreprise qui partage ses profits|un tribunal|un parti obligatoire|En France, beaucoup relèvent de la loi de 1901.
Avant de s’inscrire sur un réseau social, il faut notamment…|connaître l’âge requis et protéger ses données|donner son mot de passe à ses amis|publier son adresse|accepter toutes les demandes|Avant 15 ans, des règles protègent les mineurs : parles-en à tes parents.
Une règle est juste notamment quand elle…|s’applique à tous de la même façon|favorise ses auteurs|reste secrète|change selon l’humeur|L’égalité devant la règle est essentielle.`,
    difficile: `
Qui vote les lois en France ?|le Parlement|le maire|le principal|le préfet|Assemblée nationale et Sénat.
Pourquoi le vote est-il secret ?|pour que chacun choisisse librement|pour aller plus vite|pour cacher le résultat|pour voter deux fois|Personne ne doit pouvoir faire pression.
Qu’est-ce que l’intérêt général ?|ce qui est bon pour l’ensemble de la société|l’avis du plus fort|le gain d’une seule personne|la mode du moment|Il dépasse les intérêts particuliers.
T|Droit ou obligation au collège ?|Droits:être respecté,s’exprimer,être protégé|Obligations:venir en cours,faire son travail,respecter le matériel
Comment s’appelle le texte fondamental de la Ve République ?|la Constitution de 1958|le Code civil|la charte du collège|le traité de Versailles|Elle organise les pouvoirs.
Qui fait respecter la loi en jugeant les litiges ?|les juges|les délégués de classe|les journalistes|les sondeurs|C’est l’autorité judiciaire.
Qu’est-ce que la présomption d’innocence ?|on est innocent tant que la culpabilité n’est pas établie|on est coupable dès qu’on est accusé|les enfants ne font jamais d’erreur|personne ne peut être jugé|C’est un principe de la justice.
À partir de quel âge vote-t-on en France ?|18 ans|16 ans|21 ans|15 ans|C’est l’âge de la majorité.
L’égalité entre les femmes et les hommes signifie…|les mêmes droits pour tous|les mêmes goûts pour tous|la même taille|des métiers réservés|La loi interdit les discriminations liées au sexe.
Une rumeur devient dangereuse quand…|on la répète sans vérifier|on la vérifie|on refuse de la partager|on cite une source fiable|Elle peut blesser des personnes.
Qui élit les députés ?|les citoyens|le Président|les maires seuls|les sénateurs|Ils sont élus au suffrage universel direct.
Depuis quelle année les Françaises ont-elles le droit de vote ?|1944|1789|1848|1981|L’ordonnance date du 21 avril 1944 ; premier vote en 1945.
Qu’est-ce que la séparation des pouvoirs ?|faire exercer les pouvoirs législatif, exécutif et judiciaire par des institutions distinctes|diviser le pays en deux|séparer les élèves par classe|interdire les élections|Elle évite la concentration du pouvoir.
Un engagement citoyen possible à ton âge est…|participer au conseil de la vie collégienne|voter aux élections nationales|devenir maire|siéger comme juge|Le CVC donne la parole aux élèves.`
  }
};
