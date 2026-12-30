/*! coi-serviceworker — enables Cross-Origin Isolation (COOP/COEP) for SharedArrayBuffer on static hosts like GitHub Pages */
if (typeof window === 'undefined') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (ev) => ev.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', (ev) => {
    const req = ev.request;
    if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') return;
    ev.respondWith(
      fetch(req)
        .then((res) => {
          if (res.status === 0) return res;
          const headers = new Headers(res.headers);
          headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
          headers.set('Cross-Origin-Opener-Policy', 'same-origin');
          if (!headers.has('Cross-Origin-Resource-Policy')) {
            headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
          }
          return new Response(res.body, {
            status: res.status,
            statusText: res.statusText,
            headers,
          });
        })
        .catch((err) => {
          console.error('[coi-sw] fetch failed:', err);
          return fetch(req);
        }),
    );
  });
} else {
  (() => {
    if (window.crossOriginIsolated) {
      try { sessionStorage.removeItem('coiReloaded'); } catch {}
      return;
    }
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    const swUrl = new URL('./coi-serviceworker.js', window.location.href).href;
    navigator.serviceWorker
      .register(swUrl)
      .then((reg) => {
        const reloadOnce = () => {
          try {
            if (sessionStorage.getItem('coiReloaded')) return;
            sessionStorage.setItem('coiReloaded', '1');
          } catch {}
          window.location.reload();
        };
        if (reg.active && !navigator.serviceWorker.controller) {
          reloadOnce();
        } else if (reg.installing) {
          reg.installing.addEventListener('statechange', (e) => {
            if (e.target && e.target.state === 'activated') reloadOnce();
          });
        } else if (reg.waiting) {
          reloadOnce();
        }
      })
      .catch((err) => console.warn('[coi-sw] registration failed:', err));
  })();
}
