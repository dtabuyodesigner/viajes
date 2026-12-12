/* Eslovenia 2026 — funcionamiento sin cobertura.
   Abre primero la copia instalada; las actualizaciones llegan con un SW nuevo.
   Sin red: sirve lo último que se guardó en el móvil. */

const CACHE = "eslovenia26-v29";
const ARCHIVOS = ["../img/icono-viajes-180.png", "../manifest.json", "../img/icono-viajes-192.png", "../img/icono-viajes-512.png", "../img/portada-viajes.webp", "./", "./index.html", "./datos.js", "../sync.js", "../assets/app.js", "./fotos/bled-osojnica.jpg", "../img/eslovenia-ilustrado.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith("eslovenia26-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La portada puede pedir que el nuevo tome el mando sin esperar
self.addEventListener("message", e => {
  if (e.data && e.data.tipo === "aplicar") self.skipWaiting();
  if (e.data?.tipo === "comprobar-offline" && e.ports?.[0]){
    e.waitUntil((async () => {
      try {
        const c = await caches.open(CACHE);
        const entradas = await Promise.all(ARCHIVOS.map(async a =>
          await c.match(new URL(a, self.registration.scope).href) ? null : a));
        e.ports[0].postMessage({ cache:CACHE, faltan:entradas.filter(Boolean) });
      } catch { e.ports[0].postMessage({ cache:CACHE, faltan:["almacenamiento no disponible"] }); }
    })());
  }
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    // La versión cambia al instalar el SW. La copia de esa versión abre
    // también en frío, sin esperar una red que iOS puede dejar pendiente.
    let cache;
    try {
      cache = await caches.open(CACHE);
      const guardado = await cache.match(e.request, { ignoreSearch:true });
      if (guardado) return guardado;
    } catch {}
    const ctrl = new AbortController();
    let corte;
    try {
      const res = await Promise.race([
        fetch(e.request, { signal:ctrl.signal }),
        new Promise((_, no) => { corte = setTimeout(() => {
          ctrl.abort(); no(new Error("La red no responde"));
        }, 4000); })
      ]);
      if (res && res.ok && cache){
        e.waitUntil(cache.put(e.request, res.clone()).catch(() => {}));
      }
      return res;
    } catch {
      // Nunca devolver el HTML de la app donde se espera JavaScript.
      if (e.request.destination === "document" || e.request.mode === "navigate"){
        let pagina;
        try { pagina = cache && await cache.match("./index.html"); } catch {}
        return pagina || new Response("<!doctype html><html lang=es><meta name=viewport content='width=device-width,initial-scale=1'><title>VIAJES sin conexión</title><p>Esta parte de VIAJES todavía no está guardada en este navegador. Abre la app con conexión antes de salir.</p></html>", { status:503, headers:{"Content-Type":"text/html; charset=utf-8"} });
      }
      return new Response("", { status:504, statusText:"sin conexión" });
    } finally { clearTimeout(corte); }
  })());
});
