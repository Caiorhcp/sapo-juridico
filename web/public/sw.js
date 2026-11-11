// Service worker do S.A.P.O.: guarda o site, o modelo e o OCR para funcionar sem internet.
// Só a consulta ao Datajud (/api/*) depende de conexão.
const CACHE = "sapo-v2";
// Páginas guardadas já na instalação: o analisador e a página inicial nos três idiomas
const PAGES = ["/analisar", "/", "/en", "/es"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(PAGES.map((p) => fetch(p).then((res) => cacheable(res) && c.put(p, res)).catch(() => {}))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    // Página: rede primeiro (versão nova quando online), cache quando offline
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (cacheable(res)) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(url.pathname, copy)); // sem a query: /analisar?exemplo=1 usa a mesma página
          }
          return res;
        })
        .catch(() => caches.match(url.pathname).then((hit) => hit ?? caches.match("/analisar"))),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    // Arquivos com hash no nome nunca mudam: cache primeiro
    event.respondWith(caches.match(request).then((hit) => hit ?? fetchAndCache(request)));
    return;
  }

  // Modelo, OCR, fontes: responde do cache e atualiza em segundo plano
  event.respondWith(
    caches.match(request).then((hit) => {
      const fresh = fetchAndCache(request).catch(() => hit);
      return hit ?? fresh;
    }),
  );
});

// Redirecionamento (ex.: / → /en pelo idioma) não pode ser servido como resposta de navegação
function cacheable(res) {
  return res.ok && !res.redirected;
}

async function fetchAndCache(request) {
  const res = await fetch(request);
  if (cacheable(res)) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(request, copy));
  }
  return res;
}
