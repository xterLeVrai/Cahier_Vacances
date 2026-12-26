const CACHE_NAME = 'cap-rentree-v29';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './demarche.html',
  './mentions.html',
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
  './assets/icons/apple-touch-icon.png',
  './js/storage/driveBackup.js',
  './js/ui/modalBackup.js',
  './js/engine/programme.js',
  './js/engine/bank/donnees.js',
  './js/ui/modes.js',
  './js/engine/lessons.js',
  './js/engine/histoireGeo.js',
  './css/explore.css',
  './js/engine/manips.js',
  './js/ui/manipGames.js',
  './js/engine/mapData.js',
  './js/engine/poemTexts.js',
  './js/ui/discoverKit.js',
  './js/ui/screenMaps.js',
  './js/ui/screenPoetry.js',
  './js/ui/screenLab.js',
  './js/ui/geoLab.js',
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
  './js/engine/extraFacts.js',
  './js/engine/garden.js',
  './js/ui/screenGarden.js',
  './js/ui/parentReport.js',
  ...['bell', 'flute', 'guitar', 'piano', 'violin'].flatMap((i) => ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'].map((n) => `./assets/sounds/${i}/${n}.mp3`)),
  './assets/sounds/drum/C3.mp3',
  ...'animals dog cat horse cow pig sheep hen duck rabbit fish bird mouse food apple banana strawberry bread cheese egg carrot milk water cake rice ice-cream school book pen pencil ruler bag chair scissors computer colours red blue green yellow orange purple black white brown weather sun rain snow wind cloud rainbow storm body head eye ear nose mouth hand foot tooth transport bike car bus train plane boat numbers one two three four five six seven eight nine ten'
    .split(' ').map((w) => `./assets/sounds/en/${w}.wav`)
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Stratégie Network-First : toujours à jour en ligne, et fonctionne hors-ligne via le cache
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
