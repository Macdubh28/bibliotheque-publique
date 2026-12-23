// Bibliothèque Ghost — Service Worker · moteur hors connexion Ghost
// Fichier produit par generer.py : ne pas le modifier à la main.

const PREFIXE = 'bibliotheque-publique-';
const VERSION = '1cdeb752';
const ATTENTE = 3000; // ms avant d'afficher la version enregistrée si le réseau est lent
const FICHIERS = [
  "./",
  "diogene-laerce-vies-zevort-1847.html",
  "epictete-entretiens-courdaveaux-1862.html",
  "epictete-manuel-guyau-1875-texte.html",
  "epictete-manuel-guyau-1875.html",
  "icones/icone-180.png",
  "icones/icone-192.png",
  "icones/icone-512.png",
  "index.html",
  "lexique-hegemonikon.html",
  "lexique-prosoche.html",
  "manifest.json",
  "marc-aurele-pensees-pierron-1843-livre-01.html",
  "marc-aurele-pensees-pierron-1843-livre-02.html",
  "marc-aurele-pensees-pierron-1843-livre-03.html",
  "marc-aurele-pensees-pierron-1843-livre-04.html",
  "marc-aurele-pensees-pierron-1843-livre-05.html",
  "marc-aurele-pensees-pierron-1843-livre-06.html",
  "marc-aurele-pensees-pierron-1843-livre-07.html",
  "marc-aurele-pensees-pierron-1843-livre-08.html",
  "marc-aurele-pensees-pierron-1843-livre-09.html",
  "marc-aurele-pensees-pierron-1843-livre-10.html",
  "marc-aurele-pensees-pierron-1843-livre-11.html",
  "marc-aurele-pensees-pierron-1843-livre-12.html",
  "marc-aurele-pensees-pierron-1843.html",
  "polices/cinzel-600.woff2",
  "polices/crimson-400-italic.woff2",
  "polices/crimson-400-normal.woff2",
  "polices/crimson-600-normal.woff2",
  "polices/garamond-grec-etendu.woff2",
  "polices/garamond-grec.woff2",
  "seneque-lettres-baillard-1861.html",
  "style.css"
];
const POLICES = []; // déjà dans le site

// ── Moteur ───────────────────────────────────────────────
const CACHE = PREFIXE + VERSION;
const CACHE_POLICES = PREFIXE + 'polices';
const HOTES_POLICES = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

const sansParametres = url => { const u = new URL(url); return u.origin + u.pathname; };
const lire = (nom, cle) => caches.open(nom).then(c => c.match(cle, { ignoreVary: true }));
const ranger = (nom, cle, rep) => caches.open(nom).then(c => c.put(cle, rep)).catch(() => {});

async function enregistrerFichiers() {
  const cache = await caches.open(CACHE);
  await Promise.allSettled(FICHIERS.map(f => cache.add(new Request(f, { cache: 'reload' }))));
}

async function enregistrerPolices() {
  for (const css of POLICES) {
    try {
      if (await lire(CACHE_POLICES, css)) continue;
      const rep = await fetch(css);
      if (!rep.ok) continue;
      const texte = await rep.clone().text();
      const latin = texte.split('/*').filter(b => b.trim().startsWith('latin */'));
      const urls = latin.map(b => (b.match(/url\((.*?)\)/) || [])[1]).filter(Boolean);
      const cache = await caches.open(CACHE_POLICES);
      await Promise.allSettled([...new Set(urls)].map(u => cache.add(u)));
      await cache.put(css, rep);
    } catch (e) { /* les polices sont un plus, jamais un blocage */ }
  }
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(enregistrerFichiers().then(enregistrerPolices));
});

// Ne supprime que les anciens caches de CETTE plateforme, jamais ceux des autres.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms
        .filter(n => n.startsWith(PREFIXE) && n !== CACHE && n !== CACHE_POLICES)
        .map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

function depuisReseau(e, cle) {
  // « no-cache » : demande toujours au serveur si le fichier a changé
  const demande = e.request.mode === 'navigate' ? fetch(e.request) : fetch(e.request, { cache: 'no-cache' });
  const reseau = demande.then(rep => {
    if (rep.ok && !rep.redirected) e.waitUntil(ranger(CACHE, cle, rep.clone()));
    return rep;
  });
  e.waitUntil(reseau.catch(() => {}));
  return reseau;
}

// Pages et réglages : le réseau d'abord, la version enregistrée s'il tarde ou manque.
async function reseauDabord(e, cle) {
  const reseau = depuisReseau(e, cle);
  const enregistre = await lire(CACHE, cle);
  if (enregistre) {
    const delai = new Promise(ok => setTimeout(ok, ATTENTE, enregistre));
    return Promise.race([reseau.catch(() => enregistre), delai]);
  }
  try { return await reseau; }
  catch (err) {
    const accueil = e.request.mode === 'navigate' && await lire(CACHE, self.registration.scope);
    return accueil || Response.error();
  }
}

// Styles, scripts, images : affichage immédiat, mise à jour en arrière-plan.
async function enregistreDabord(e, cle) {
  const enregistre = await lire(CACHE, cle);
  const reseau = depuisReseau(e, cle);
  return enregistre || reseau;
}

async function police(e) {
  const enregistre = await lire(CACHE_POLICES, e.request.url);
  if (enregistre) return enregistre;
  const rep = await fetch(e.request);
  if (rep.ok || rep.type === 'opaque') e.waitUntil(ranger(CACHE_POLICES, e.request.url, rep.clone()));
  return rep;
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (HOTES_POLICES.includes(url.origin)) return e.respondWith(police(e));
  if (url.origin !== self.location.origin) return; // YouTube et autres sites : accès direct
  const cle = sansParametres(url);
  const fraicheur = e.request.mode === 'navigate' || /\.(html|json)$/.test(url.pathname);
  e.respondWith(fraicheur ? reseauDabord(e, cle) : enregistreDabord(e, cle));
});
