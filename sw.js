
const CACHE_NAME = 'legend27-v5-136-coach-icon-fix';

const APP_SHELL = [
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './privacy-policy.html'
];

const ROOT = new URL('./', self.location).pathname;
const INDEX = './index.html';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    await cache.addAll(
      APP_SHELL.map((url) => new Request(url, { cache: 'reload' }))
    );

    const page = await fetch('./', { cache: 'reload' });

    if (!page.ok) throw new Error('index ' + page.status);

    await cache.put(INDEX, page);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter((key) =>
          key.startsWith('legend27-') && key !== CACHE_NAME
        )
        .map((key) => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

function cacheFirstThenUpdate(event, key, url) {
  const cached = caches.open(CACHE_NAME)
    .then((cache) => cache.match(key));

  const fresh = (async () => {
    const response = await fetch(url, { cache: 'no-cache' });

    if (response.ok && !response.redirected) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(key, response.clone()).catch(() => {});
    }

    return response;
  })();

  event.waitUntil(fresh.catch(() => {}));

  event.respondWith(
    (async () => (await cached) || fresh)()
  );
}

// Navigation documents are network-first.
function networkFirstNavigation(event, key, url) {
  event.respondWith((async () => {
    try {
      const response = await fetch(url, { cache: 'no-store' });

      if (response.ok && !response.redirected) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(key, response.clone()).catch(() => {});
      }

      return response;
    } catch (error) {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(key)) || Response.error();
    }
  })());
}

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith(ROOT + 'owner')) return;

  if (request.mode === 'navigate') {
    if (
      url.pathname === ROOT ||
      url.pathname === ROOT + 'index.html'
    ) {
      networkFirstNavigation(event, INDEX, ROOT);
    } else {
      event.respondWith(
        fetch(request).catch(async () =>
          (await caches.match(request)) || Response.error()
        )
      );
    }

    return;
  }

  cacheFirstThenUpdate(event, request, request);
});
