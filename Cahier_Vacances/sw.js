importScripts('./js/version.js');
const CACHE_NAME = `cap-rentree-v${self.APP_VERSION}`;

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './bandeau-accueil.txt',
  './messages-partage.txt',
  './js/ui/partage.js',
  './js/ui/apk.js',
  './js/ui/demenagement.js',
  './css/partage.css',
  ...['qr.png', 'story.png', 'apercu.png', ...['facebook','messenger','twitter-x','whatsapp','telegram','linkedin','instagram','tiktok','envelope','chat-dots','share','link-45deg'].map(name => name + '.svg')].map(file => './assets/partage/' + file),
  './demarche.html',
  './questions.html',
  './mentions.html',
  './contact.html',
  './js/version.js',
  './js/stats.js',
  ...['ce1', 'ce2', 'cm1', 'cm2', '6e'].map((g) => `./niveaux/${g}.html`),
  './js/ui/contact.js',
  './js/ui/homeStudio.js',
  './css/extras.css',
  './js/engine/mistakes.js',
  './js/engine/grades.js',
  './js/engine/resume.js',
  './js/engine/flags.js',
  './js/engine/lessonRules.js',
  './js/ui/banners.js',
  './js/ui/keypad.js',
  './js/ui/slate.js',
  './js/ui/breakTimer.js',
  './css/pages.css',
  './css/fonts.css',
  './css/access.css',
  './js/ui/access.js',
  './js/ui/accessState.js',
  ...['fredoka-500', 'fredoka-600', 'fredoka-700', 'nunito-500', 'nunito-600', 'nunito-700', 'nunito-800', 'opendyslexic-400', 'opendyslexic-700'].map((f) => `./assets/fonts/${f}.woff2`),
  './manifest.json',
  './assets/icons/favicon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './js/storage/driveBackup.js',
  './js/storage/googleDrive.js',
  './js/ui/modalBackup.js',
  './js/ui/modalFile.js',
  './js/engine/programme.js',
  './js/engine/bank/donnees.js',
  './js/engine/bank/experts.js',
  './js/storage/sanitize.js',
  './js/engine/lessonMatch.js',
  './js/engine/lessons/experts.js',
  './js/engine/poemTimes.js',
  './js/ui/modes.js',
  './js/engine/bank/plus/index.js',
  './js/engine/bank/plus/ce1.js',
  './js/engine/ce1/index.js',
  './js/engine/ce1/tools.js',
  './js/engine/ce1/francais.js',
  './js/engine/ce1/maths.js',
  './js/engine/ce1/monde.js',
  './js/engine/ce1/quiz.js',
  './js/engine/lessons/ce1.js',
  './js/engine/bank/plus/ce2.js',
  './js/engine/bank/plus/cm1.js',
  './js/engine/bank/plus/cm2.js',
  './js/engine/bank/plus/sixieme.js',
  './js/engine/bank/plus/outils.js',
  './js/engine/doublons.js',
  './js/engine/doublonsListe.js',
  './js/engine/bank/plus/ce2b.js',
  './js/engine/bank/plus/cm1b.js', './js/engine/bank/plus/cm1c.js',
  './js/engine/bank/plus/cm2b.js',
  './js/engine/bank/plus/sixiemeb.js',
  './js/engine/bank/plus/mots.js',
  './js/engine/bank/plus/grammaire.js',
  './js/engine/bank/plus/matiere.js',
  './js/engine/bank/plus/suite-ce.js', './js/engine/bank/plus/suite-cm1.js', './js/engine/bank/plus/suite-cm2.js', './js/engine/bank/plus/suite-6e.js',
  './js/engine/puzzleModes.js',
  './js/ui/puzzleGames.js',
  './js/engine/lessons.js',
  './js/engine/lessons/sixieme.js',
  './js/engine/sixieme/index.js',
  './js/engine/sixieme/maths.js',
  './js/engine/sixieme/bank.js',
  './js/engine/geometryAdvanced.js',
  './js/engine/lessons/ce2.js',
  './js/engine/lessons/cm1.js',
  './js/engine/lessons/cm2.js',
  './js/engine/lessons/ateliers.js',
  './js/ui/lessonView.js',
  './js/ui/lessonFigures.js',
  './js/engine/histoireGeo.js',
  './css/explore.css',
  './js/engine/manips.js',
  './js/ui/manipGames.js',
  './js/engine/mapData.js',
  './js/engine/countries.js',
  './js/ui/flags.js',
  ...'ad ae af ag al am ao ar at au az ba bb bd be bf bg bh bi bj bn bo br bs bt bw by bz ca cd cf cg ch ci cl cm cn co cr cu cv cy cz de dj dk dm do dz ec ee eg er es et fi fj fm fr ga gb gd ge gh gm gn gq gr gt gw gy hn hr ht hu id ie il in iq ir is it jm jo jp ke kg kh ki km kn kp kr kw kz la lb lc li lk lr ls lt lu lv ly ma mc md me mg mh mk ml mm mn mr mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl ps pt pw py qa ro rs ru rw sa sb sc sd se sg si sk sl sm sn so sr ss st sv sy sz td tg th tj tl tm tn to tr tt tv tz ua ug us uy uz va vc ve vn vu ws ye za zm zw'.split(' ').map((c) => './assets/flags/' + c + '.png'),
  './js/engine/poemTexts.js',
  './js/ui/discoverKit.js',
  './js/ui/screenMaps.js',
  './js/ui/screenPoetry.js',
  './js/ui/screenLab.js',
  './js/ui/geoLab.js',
  './js/ui/constructions.js',
  './js/ui/physicsPlus.js',
  './js/ui/heatRocket.js',
  './js/ui/aiLab.js',
  './js/engine/originalPoems.js',
  './js/engine/geoShapes.js',
  './js/engine/geometry.js',
  './css/variables.css',
  './css/layout.css',
  './css/components.css',
  './css/quests.css',
  './css/game.css',
  './css/notebook.css',
  './css/opening.css',
  './css/finale.css',
  './js/ui/sessionFinale.js',
  './css/magic.css',
  './js/ui/adventureMap.js',
  './js/ui/season.js',
  './css/scene.css',
  './data/ce2.json',
  './data/cm1.json',
  './data/cm2.json',
  './js/app.js',
  './js/engine/newSubjects.js',
  './js/engine/englishVocab.js',
  './js/ui/newGames.js',
  './js/ui/music.js',
  './js/ui/english.js',
  './js/storage/saveManager.js',
  './js/engine/bank/index.js',

  './js/engine/bank/calcul.js',

  './js/engine/bank/francais.js',

  './js/engine/bank/sciences.js',

  './js/engine/bank/anglais.js',

  './js/engine/bank/emc.js',

  './js/engine/bank/musique.js',

  './js/engine/bank/arts.js',

  './js/engine/bank/sante.js',

  './js/engine/bank/nature.js',

  './js/engine/dataLoader.js',
  './js/engine/validators.js',
  './js/engine/quizEngine.js',
  './js/engine/levelEngine.js',
  './js/engine/rewardsEngine.js',
  './js/engine/questEngine.js',
  './js/engine/catalog.js',
  './js/ui/mascotArt.js',
  './js/engine/shopEngine.js',
  './js/ui/mascotRenderer.js',
  './js/ui/screenHome.js',
  './js/ui/screenHub.js',
  './js/ui/screenLevels.js',
  './js/ui/screenGame.js',
  './js/ui/screenSummary.js',
  './js/ui/screenTrophies.js',
  './js/ui/screenQuests.js',
  './js/ui/modalParent.js',
  './js/ui/notebookDecor.js',
  './js/ui/notebookTransition.js',
  './js/ui/exerciseNewTypes.js',
  './js/ui/studentModal.js',
  './js/ui/themeManager.js',
  './js/ui/soundManager.js',
  './js/ui/fx.js',
  './js/ui/worlds.js',
  './js/ui/miniGames.js',
  './js/engine/generators.js',
  './js/engine/bonusBank.js',
  './js/engine/dynamicQuestions.js',
  './js/ui/companion.js',
  './js/engine/corpus.js',
  './js/ui/speech.js',
  './js/ui/voices.js',
  './js/engine/extraFacts.js',
  './js/engine/garden.js',
  './js/ui/screenGarden.js',
  './js/ui/parentReport.js',
  ...['bell', 'flute', 'guitar', 'piano', 'violin'].flatMap((i) => ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'].map((n) => `./assets/sounds/${i}/${n}.mp3`)),
  './assets/sounds/drum/C3.mp3',
  ...'albatros allee automne boheme ciel cigale corbeau demain grenouille lievre lionrat mirabeau printemps raisins saadi saltimbanques semailles sensation'.split(' ').map((p) => `./assets/sounds/poemes/${p}.mp3`),
  ...'animals dog cat horse cow pig sheep hen duck rabbit fish bird mouse food apple banana strawberry bread cheese egg carrot milk water cake rice ice-cream school book pen pencil ruler bag chair scissors computer colours red blue green yellow orange purple black white brown weather sun rain snow wind cloud rainbow storm body head eye ear nose mouth hand foot tooth transport bike car bus train plane boat numbers one two three four five six seven eight nine ten'
    .split(' ').map((w) => `./assets/sounds/en/${w}.mp3`),
  ...'allegro adagio andante largo presto vivace moderato piano forte pianissimo fortissimo mezzo-forte mezzo-piano crescendo decrescendo diminuendo legato staccato pizzicato a-cappella tutti ostinato'
    .split(' ').map((w) => `./assets/sounds/it/${w}.mp3`)
];

const isSound = (url) => url.includes('/sounds/');

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Indispensable : sans ces fichiers, l'application ne démarre pas hors ligne.
    // 'reload' évite de reprendre une ancienne copie gardée par le navigateur.
    await cache.addAll(ASSETS_TO_CACHE.filter((url) => !isSound(url)).map((url) => new Request(url, { cache: 'reload' })));
    // Les sons : repris de l'ancienne version si possible, un échec ne bloque rien
    await Promise.allSettled(ASSETS_TO_CACHE.filter(isSound).map(async (url) => {
      const old = await caches.match(url);
      return old ? cache.put(url, old) : cache.add(url);
    }));
  })());
});

// La nouvelle version attend que l'utilisateur touche « Recharger » (ou ferme l'application)
self.addEventListener('message', (event) => {
  if (event.data === 'activer') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// La copie gardée d'abord : ouverture immédiate. Chaque publication change CACHE_NAME.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // L'APK vient toujours du réseau et n'est pas gardé hors connexion
  if (new URL(request.url).pathname.endsWith('.apk')) return;
  // Les lectures partielles (sons sur iPad) passent par le réseau
  if (request.headers.has('range')) {
    event.respondWith(fetch(request).catch(async () => (await caches.match(request.url)) || Response.error()));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Une page ouverte avec des paramètres (?…) doit aussi s'ouvrir hors ligne
    const editable = ['./bandeau-accueil.txt', './messages-partage.txt'].find(path =>
      request.url.split('?')[0] === new URL(path, self.location.href).href);
    if (editable) {
      try {
        const fresh = await fetch(request, { cache: 'no-store' });
        if (fresh.ok) {
          await cache.put(editable, fresh.clone()).catch(() => {});
          return fresh;
        }
      } catch { /* Hors ligne : reprendre le dernier message disponible. */ }
      return (await cache.match(editable)) || Response.error();
    }
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return cached;
    const response = await fetch(request);
    if (response.status === 200 && response.type === 'basic') await cache.put(request, response.clone());
    return response;
  })());
});
