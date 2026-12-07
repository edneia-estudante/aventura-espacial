const CACHE_PREFIX = 'aventura-espacial-';
const CACHE = `${CACHE_PREFIX}v8`;
const FILES = [
  './', './index.html', './styles.css', './app.js',
  './js/data.js', './js/engine.js', './js/ui.js', './js/platform.js',
  './manifest.webmanifest', './icone.svg',
  ...['musica', 'acerto', 'erro', 'tempo-esgotado', 'derrota', 'vitoria'].map(name => `./sons/${name}.mp3`),
  ...['tela-inicial', 'narrativa-1', 'narrativa-2', 'narrativa-3', 'narrativa-4',
    'narrativa-5', 'narrativa-6', 'narrativa-7', 'acerto', 'erro', 'tempo-esgotado',
    'nivel-1-vitoria', 'nivel-1-derrota', 'nivel-2-vitoria', 'nivel-2-derrota',
    'nivel-3-vitoria', 'nivel-3-derrota', 'pistas', 'desafio-final', 'vitoria-final',
    'derrota-final', 'creditos'].map(name => `./assets/telas-e-narrativa/${name}.webp`),
  ...['mapa-sol.png', 'mapa-estrela.png', 'mapa-estrela-alfa.png', 'mapa-asteroide.png',
    'mapa-astronauta.svg', 'mapa-lua.png'].map(name => `./assets/icones-malha-quadriculada-e-mapa/${name}`),
  ...['luz-apagada.svg', 'luz-acesa-coral.png', 'luz-acesa-amarela.png', 'luz-acesa-verde.svg',
    'luz-acesa-azul.svg'].map(name => `./assets/componentes-interface/${name}`),
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  // A nova versão assume o controle depois que as abas da versão anterior fecharem.
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try { return await fetch(event.request); }
    catch {
      if (event.request.mode === 'navigate') return await cache.match('./index.html');
      return Response.error();
    }
  })());
});
