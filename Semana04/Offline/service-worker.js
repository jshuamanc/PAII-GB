const NOMBRE_CACHE = 'offline-cache-v1';
const URL_INDEX = new URL('index.html', self.registration.scope).href;
const URL_OFFLINE_JS = new URL('offline.js', self.registration.scope).href;

self.addEventListener('install', (evento) => {
    evento.waitUntil((async () => {
        const cache = await caches.open(NOMBRE_CACHE);
        await cache.addAll([URL_INDEX, URL_OFFLINE_JS]);
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (evento) => {
    evento.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (evento) => {
    const solicitud = evento.request;
    if (solicitud.method !== 'GET' || !solicitud.url.startsWith(self.registration.scope)) {
        return;
    }

    if (solicitud.mode === 'navigate') {
        evento.respondWith((async () => {
            const cache = await caches.open(NOMBRE_CACHE);
            try {
                const respuesta = await fetch(solicitud);
                if (respuesta.ok) {
                    await cache.put(URL_INDEX, respuesta.clone());
                }
                return respuesta;
            } catch {
                return await cache.match(URL_INDEX) || new Response(
                    'No hay conexión y no se encontró una página guardada.',
                    { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
                );
            }
        })());
        return;
    }

    evento.respondWith((async () => {
        const cache = await caches.open(NOMBRE_CACHE);
        try {
            const respuesta = await fetch(solicitud);
            if (respuesta.ok) {
                await cache.put(solicitud, respuesta.clone());
            }
            return respuesta;
        } catch {
            return await cache.match(solicitud) || new Response('', { status: 503 });
        }
    })());
});

self.addEventListener('message', (evento) => {
    if (!evento.data || evento.data.tipo !== 'VERIFICAR_CONEXION') {
        return;
    }

    const puerto = evento.ports[0];
    if (!puerto) {
        return;
    }

    evento.waitUntil((async () => {
        try {
            const respuesta = await fetch(URL_INDEX, { cache: 'no-store' });
            if (!respuesta.ok) {
                throw new Error('No se pudo comprobar la conexión.');
            }

            let cacheDisponible = true;
            try {
                const cache = await caches.open(NOMBRE_CACHE);
                await cache.put(URL_INDEX, respuesta.clone());
            } catch {
                cacheDisponible = Boolean(await caches.match(URL_INDEX));
            }

            puerto.postMessage({ estado: 'online', cacheDisponible });
        } catch {
            const paginaGuardada = await caches.match(URL_INDEX);
            puerto.postMessage({
                estado: 'offline',
                cacheDisponible: Boolean(paginaGuardada)
            });
        } finally {
            puerto.close();
        }
    })());
});
