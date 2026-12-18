const CACHE_NAME = 'legend27-v5-151-google-oauth-single-start';

const APP_SHELL = [
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './privacy-policy.html'
];

const ROOT = new URL('./', self.location).pathname;
const INDEX = ROOT + 'index.html';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Cache optional app-shell files without failing installation.
    await Promise.all(
      APP_SHELL.map(async (url) => {
        try {
          const response = await fetch(url, { cache: 'reload' });
          if (response.ok && !response.redirected) {
            await cache.put(url, response);
          }
        } catch (error) {
          // Optional file unavailable.
        }
      })
    );

    // The main application page is required.
    const page = await fetch(ROOT, { cache: 'no-store' });

    if (!page.ok || page.redirected) {
      throw new Error('Unable to load app page');
    }

    await cache.put(INDEX, page.clone());
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter((key) =>
          key.startsWith('legend27-') &&
          key !== CACHE_NAME
        )
        .map((key) => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

function isExcludedRequest(url) {
  const path = url.pathname;

  return (
    path === ROOT + 'owner' ||
    path.startsWith(ROOT + 'owner/') ||
    path.includes('/api/') ||
    path.includes('/auth/') ||
    path.includes('/rest/') ||
    path.includes('/functions/') ||
    path.includes('/storage/')
  );
}

function isStaticAsset(request, url) {
  const destination = request.destination;

  if (
    ['script', 'style', 'image', 'font', 'manifest'].includes(destination)
  ) {
    return true;
  }

  return /\.(js|css|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|webmanifest)$/i
    .test(url.pathname);
}

// Network-first for application navigation.
function networkFirstNavigation(event) {
  event.respondWith((async () => {
    try {
      const response = await fetch(event.request, {
        cache: 'no-store'
      });

      if (response.ok && !response.redirected) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(INDEX, response.clone()).catch(() => {});
      }

      return response;
    } catch (error) {
      const cache = await caches.open(CACHE_NAME);

      return (
        await cache.match(INDEX) ||
        await cache.match(ROOT) ||
        Response.error()
      );
    }
  })());
}

// Cache-first for static files, with background update.
function cacheFirstThenUpdate(event, request) {
  const update = (async () => {
    const response = await fetch(request, {
      cache: 'no-cache'
    });

    if (response.ok && !response.redirected) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone()).catch(() => {});
    }

    return response;
  })();

  event.waitUntil(update.catch(() => {}));

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    if (cached) return cached;

    try {
      return await update;
    } catch (error) {
      return Response.error();
    }
  })());
}

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (isExcludedRequest(url)) return;

  if (request.mode === 'navigate') {
    networkFirstNavigation(event);
    return;
  }

  if (isStaticAsset(request, url)) {
    cacheFirstThenUpdate(event, request);
  }
});
