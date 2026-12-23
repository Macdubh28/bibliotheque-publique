// Bibliothèque Ghost — Service Worker · moteur hors connexion Ghost
// Fichier produit par generer.py : ne pas le modifier à la main.

const PREFIXE = 'bibliotheque-publique-';
const VERSION = '2872efd0';
const ATTENTE = 3000; // ms avant d'afficher la version enregistrée si le réseau est lent
const FICHIERS = [
  "./",
  "diogene-laerce-vies-zevort-1847-ariston.html",
  "diogene-laerce-vies-zevort-1847-chrysippe.html",
  "diogene-laerce-vies-zevort-1847-cleanthe.html",
  "diogene-laerce-vies-zevort-1847-denys.html",
  "diogene-laerce-vies-zevort-1847-herillus.html",
  "diogene-laerce-vies-zevort-1847-spherus.html",
  "diogene-laerce-vies-zevort-1847-zenon-logique.html",
  "diogene-laerce-vies-zevort-1847-zenon-morale.html",
  "diogene-laerce-vies-zevort-1847-zenon-physique.html",
  "diogene-laerce-vies-zevort-1847-zenon-vie.html",
  "diogene-laerce-vies-zevort-1847.html",
  "epictete-entretiens-courdaveaux-1862-1-01.html",
  "epictete-entretiens-courdaveaux-1862-1-02.html",
  "epictete-entretiens-courdaveaux-1862-1-03.html",
  "epictete-entretiens-courdaveaux-1862-1-04.html",
  "epictete-entretiens-courdaveaux-1862-1-05.html",
  "epictete-entretiens-courdaveaux-1862-1-06.html",
  "epictete-entretiens-courdaveaux-1862-1-07.html",
  "epictete-entretiens-courdaveaux-1862-1-08.html",
  "epictete-entretiens-courdaveaux-1862-1-09.html",
  "epictete-entretiens-courdaveaux-1862-1-10.html",
  "epictete-entretiens-courdaveaux-1862-1-11.html",
  "epictete-entretiens-courdaveaux-1862-1-12.html",
  "epictete-entretiens-courdaveaux-1862-1-13.html",
  "epictete-entretiens-courdaveaux-1862-1-14.html",
  "epictete-entretiens-courdaveaux-1862-1-15.html",
  "epictete-entretiens-courdaveaux-1862-1-16.html",
  "epictete-entretiens-courdaveaux-1862-1-17.html",
  "epictete-entretiens-courdaveaux-1862-1-18.html",
  "epictete-entretiens-courdaveaux-1862-1-19.html",
  "epictete-entretiens-courdaveaux-1862-1-20.html",
  "epictete-entretiens-courdaveaux-1862-1-21.html",
  "epictete-entretiens-courdaveaux-1862-1-22.html",
  "epictete-entretiens-courdaveaux-1862-1-23.html",
  "epictete-entretiens-courdaveaux-1862-1-24.html",
  "epictete-entretiens-courdaveaux-1862-1-25.html",
  "epictete-entretiens-courdaveaux-1862-1-26.html",
  "epictete-entretiens-courdaveaux-1862-1-27.html",
  "epictete-entretiens-courdaveaux-1862-1-28.html",
  "epictete-entretiens-courdaveaux-1862-1-29.html",
  "epictete-entretiens-courdaveaux-1862-1-30.html",
  "epictete-entretiens-courdaveaux-1862-2-01.html",
  "epictete-entretiens-courdaveaux-1862-2-02.html",
  "epictete-entretiens-courdaveaux-1862-2-03.html",
  "epictete-entretiens-courdaveaux-1862-2-04.html",
  "epictete-entretiens-courdaveaux-1862-2-05.html",
  "epictete-entretiens-courdaveaux-1862-2-06.html",
  "epictete-entretiens-courdaveaux-1862-2-07.html",
  "epictete-entretiens-courdaveaux-1862-2-08.html",
  "epictete-entretiens-courdaveaux-1862-2-09.html",
  "epictete-entretiens-courdaveaux-1862-2-10.html",
  "epictete-entretiens-courdaveaux-1862-2-11.html",
  "epictete-entretiens-courdaveaux-1862-2-12.html",
  "epictete-entretiens-courdaveaux-1862-2-13.html",
  "epictete-entretiens-courdaveaux-1862-2-14.html",
  "epictete-entretiens-courdaveaux-1862-2-15.html",
  "epictete-entretiens-courdaveaux-1862-2-16.html",
  "epictete-entretiens-courdaveaux-1862-2-17.html",
  "epictete-entretiens-courdaveaux-1862-2-18.html",
  "epictete-entretiens-courdaveaux-1862-2-19.html",
  "epictete-entretiens-courdaveaux-1862-2-20.html",
  "epictete-entretiens-courdaveaux-1862-2-21.html",
  "epictete-entretiens-courdaveaux-1862-2-22.html",
  "epictete-entretiens-courdaveaux-1862-2-23.html",
  "epictete-entretiens-courdaveaux-1862-2-24.html",
  "epictete-entretiens-courdaveaux-1862-2-25.html",
  "epictete-entretiens-courdaveaux-1862-2-26.html",
  "epictete-entretiens-courdaveaux-1862-3-01.html",
  "epictete-entretiens-courdaveaux-1862-3-02.html",
  "epictete-entretiens-courdaveaux-1862-3-03.html",
  "epictete-entretiens-courdaveaux-1862-3-04.html",
  "epictete-entretiens-courdaveaux-1862-3-05.html",
  "epictete-entretiens-courdaveaux-1862-3-06.html",
  "epictete-entretiens-courdaveaux-1862-3-07.html",
  "epictete-entretiens-courdaveaux-1862-3-08.html",
  "epictete-entretiens-courdaveaux-1862-3-09.html",
  "epictete-entretiens-courdaveaux-1862-3-10.html",
  "epictete-entretiens-courdaveaux-1862-3-11.html",
  "epictete-entretiens-courdaveaux-1862-3-12.html",
  "epictete-entretiens-courdaveaux-1862-3-13.html",
  "epictete-entretiens-courdaveaux-1862-3-14.html",
  "epictete-entretiens-courdaveaux-1862-3-15.html",
  "epictete-entretiens-courdaveaux-1862-3-16.html",
  "epictete-entretiens-courdaveaux-1862-3-17.html",
  "epictete-entretiens-courdaveaux-1862-3-18.html",
  "epictete-entretiens-courdaveaux-1862-3-19.html",
  "epictete-entretiens-courdaveaux-1862-3-20.html",
  "epictete-entretiens-courdaveaux-1862-3-21.html",
  "epictete-entretiens-courdaveaux-1862-3-22.html",
  "epictete-entretiens-courdaveaux-1862-3-23.html",
  "epictete-entretiens-courdaveaux-1862-3-24.html",
  "epictete-entretiens-courdaveaux-1862-3-25.html",
  "epictete-entretiens-courdaveaux-1862-3-26.html",
  "epictete-entretiens-courdaveaux-1862-4-01.html",
  "epictete-entretiens-courdaveaux-1862-4-02.html",
  "epictete-entretiens-courdaveaux-1862-4-03.html",
  "epictete-entretiens-courdaveaux-1862-4-04.html",
  "epictete-entretiens-courdaveaux-1862-4-05.html",
  "epictete-entretiens-courdaveaux-1862-4-06.html",
  "epictete-entretiens-courdaveaux-1862-4-07.html",
  "epictete-entretiens-courdaveaux-1862-4-08.html",
  "epictete-entretiens-courdaveaux-1862-4-09.html",
  "epictete-entretiens-courdaveaux-1862-4-10.html",
  "epictete-entretiens-courdaveaux-1862-4-11.html",
  "epictete-entretiens-courdaveaux-1862-4-12.html",
  "epictete-entretiens-courdaveaux-1862-4-13.html",
  "epictete-entretiens-courdaveaux-1862-lettre.html",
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
  "seneque-lettres-baillard-1861-lettre-001.html",
  "seneque-lettres-baillard-1861-lettre-002.html",
  "seneque-lettres-baillard-1861-lettre-003.html",
  "seneque-lettres-baillard-1861-lettre-004.html",
  "seneque-lettres-baillard-1861-lettre-005.html",
  "seneque-lettres-baillard-1861-lettre-006.html",
  "seneque-lettres-baillard-1861-lettre-007.html",
  "seneque-lettres-baillard-1861-lettre-008.html",
  "seneque-lettres-baillard-1861-lettre-009.html",
  "seneque-lettres-baillard-1861-lettre-010.html",
  "seneque-lettres-baillard-1861-lettre-011.html",
  "seneque-lettres-baillard-1861-lettre-012.html",
  "seneque-lettres-baillard-1861-lettre-013.html",
  "seneque-lettres-baillard-1861-lettre-014.html",
  "seneque-lettres-baillard-1861-lettre-015.html",
  "seneque-lettres-baillard-1861-lettre-016.html",
  "seneque-lettres-baillard-1861-lettre-017.html",
  "seneque-lettres-baillard-1861-lettre-018.html",
  "seneque-lettres-baillard-1861-lettre-019.html",
  "seneque-lettres-baillard-1861-lettre-020.html",
  "seneque-lettres-baillard-1861-lettre-021.html",
  "seneque-lettres-baillard-1861-lettre-022.html",
  "seneque-lettres-baillard-1861-lettre-023.html",
  "seneque-lettres-baillard-1861-lettre-024.html",
  "seneque-lettres-baillard-1861-lettre-025.html",
  "seneque-lettres-baillard-1861-lettre-026.html",
  "seneque-lettres-baillard-1861-lettre-027.html",
  "seneque-lettres-baillard-1861-lettre-028.html",
  "seneque-lettres-baillard-1861-lettre-029.html",
  "seneque-lettres-baillard-1861-lettre-030.html",
  "seneque-lettres-baillard-1861-lettre-031.html",
  "seneque-lettres-baillard-1861-lettre-032.html",
  "seneque-lettres-baillard-1861-lettre-033.html",
  "seneque-lettres-baillard-1861-lettre-034.html",
  "seneque-lettres-baillard-1861-lettre-035.html",
  "seneque-lettres-baillard-1861-lettre-036.html",
  "seneque-lettres-baillard-1861-lettre-037.html",
  "seneque-lettres-baillard-1861-lettre-038.html",
  "seneque-lettres-baillard-1861-lettre-039.html",
  "seneque-lettres-baillard-1861-lettre-040.html",
  "seneque-lettres-baillard-1861-lettre-041.html",
  "seneque-lettres-baillard-1861-lettre-042.html",
  "seneque-lettres-baillard-1861-lettre-043.html",
  "seneque-lettres-baillard-1861-lettre-044.html",
  "seneque-lettres-baillard-1861-lettre-045.html",
  "seneque-lettres-baillard-1861-lettre-046.html",
  "seneque-lettres-baillard-1861-lettre-047.html",
  "seneque-lettres-baillard-1861-lettre-048.html",
  "seneque-lettres-baillard-1861-lettre-049.html",
  "seneque-lettres-baillard-1861-lettre-050.html",
  "seneque-lettres-baillard-1861-lettre-051.html",
  "seneque-lettres-baillard-1861-lettre-052.html",
  "seneque-lettres-baillard-1861-lettre-053.html",
  "seneque-lettres-baillard-1861-lettre-054.html",
  "seneque-lettres-baillard-1861-lettre-055.html",
  "seneque-lettres-baillard-1861-lettre-056.html",
  "seneque-lettres-baillard-1861-lettre-057.html",
  "seneque-lettres-baillard-1861-lettre-058.html",
  "seneque-lettres-baillard-1861-lettre-059.html",
  "seneque-lettres-baillard-1861-lettre-060.html",
  "seneque-lettres-baillard-1861-lettre-061.html",
  "seneque-lettres-baillard-1861-lettre-062.html",
  "seneque-lettres-baillard-1861-lettre-063.html",
  "seneque-lettres-baillard-1861-lettre-064.html",
  "seneque-lettres-baillard-1861-lettre-065.html",
  "seneque-lettres-baillard-1861-lettre-066.html",
  "seneque-lettres-baillard-1861-lettre-067.html",
  "seneque-lettres-baillard-1861-lettre-068.html",
  "seneque-lettres-baillard-1861-lettre-069.html",
  "seneque-lettres-baillard-1861-lettre-070.html",
  "seneque-lettres-baillard-1861-lettre-071.html",
  "seneque-lettres-baillard-1861-lettre-072.html",
  "seneque-lettres-baillard-1861-lettre-073.html",
  "seneque-lettres-baillard-1861-lettre-074.html",
  "seneque-lettres-baillard-1861-lettre-075.html",
  "seneque-lettres-baillard-1861-lettre-076.html",
  "seneque-lettres-baillard-1861-lettre-077.html",
  "seneque-lettres-baillard-1861-lettre-078.html",
  "seneque-lettres-baillard-1861-lettre-079.html",
  "seneque-lettres-baillard-1861-lettre-080.html",
  "seneque-lettres-baillard-1861-lettre-081.html",
  "seneque-lettres-baillard-1861-lettre-082.html",
  "seneque-lettres-baillard-1861-lettre-083.html",
  "seneque-lettres-baillard-1861-lettre-084.html",
  "seneque-lettres-baillard-1861-lettre-085.html",
  "seneque-lettres-baillard-1861-lettre-086.html",
  "seneque-lettres-baillard-1861-lettre-087.html",
  "seneque-lettres-baillard-1861-lettre-088.html",
  "seneque-lettres-baillard-1861-lettre-089.html",
  "seneque-lettres-baillard-1861-lettre-090.html",
  "seneque-lettres-baillard-1861-lettre-091.html",
  "seneque-lettres-baillard-1861-lettre-092.html",
  "seneque-lettres-baillard-1861-lettre-093.html",
  "seneque-lettres-baillard-1861-lettre-094.html",
  "seneque-lettres-baillard-1861-lettre-095.html",
  "seneque-lettres-baillard-1861-lettre-096.html",
  "seneque-lettres-baillard-1861-lettre-097.html",
  "seneque-lettres-baillard-1861-lettre-098.html",
  "seneque-lettres-baillard-1861-lettre-099.html",
  "seneque-lettres-baillard-1861-lettre-100.html",
  "seneque-lettres-baillard-1861-lettre-101.html",
  "seneque-lettres-baillard-1861-lettre-102.html",
  "seneque-lettres-baillard-1861-lettre-103.html",
  "seneque-lettres-baillard-1861-lettre-104.html",
  "seneque-lettres-baillard-1861-lettre-105.html",
  "seneque-lettres-baillard-1861-lettre-106.html",
  "seneque-lettres-baillard-1861-lettre-107.html",
  "seneque-lettres-baillard-1861-lettre-108.html",
  "seneque-lettres-baillard-1861-lettre-109.html",
  "seneque-lettres-baillard-1861-lettre-110.html",
  "seneque-lettres-baillard-1861-lettre-111.html",
  "seneque-lettres-baillard-1861-lettre-112.html",
  "seneque-lettres-baillard-1861-lettre-113.html",
  "seneque-lettres-baillard-1861-lettre-114.html",
  "seneque-lettres-baillard-1861-lettre-115.html",
  "seneque-lettres-baillard-1861-lettre-116.html",
  "seneque-lettres-baillard-1861-lettre-117.html",
  "seneque-lettres-baillard-1861-lettre-118.html",
  "seneque-lettres-baillard-1861-lettre-119.html",
  "seneque-lettres-baillard-1861-lettre-120.html",
  "seneque-lettres-baillard-1861-lettre-121.html",
  "seneque-lettres-baillard-1861-lettre-122.html",
  "seneque-lettres-baillard-1861-lettre-123.html",
  "seneque-lettres-baillard-1861-lettre-124.html",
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
