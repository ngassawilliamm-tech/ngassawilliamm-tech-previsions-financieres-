// Après « expo export --platform web » : écrit le titre, la description, les mots-clés
// et l'aperçu de partage (Open Graph) directement dans chaque page HTML générée,
// pour que Google et WhatsApp/Facebook les lisent sans exécuter le site.
// Usage : node scripts/seo-postbuild.js [dossier]   (par défaut : dist)
const fs = require("fs");
const path = require("path");
const cfg = require("../lib/seo-pages.json");
const { cityPage, stylePage } = require("../lib/landing-content.js");

const dir = path.resolve(process.argv[2] || "dist");
const KEYWORDS = [
  "tresses africaines", "box braids", "knotless braids", "cornrows", "nattes collées", "locks", "twists",
  "fulani braids", "coiffeuse afro", "salon afro", "coiffure afro", "tresses Bruxelles", "box braids Bruxelles",
  "coiffeuse afro Bruxelles", "salon afro Matonge", "tresses Liège", "tresses Anvers", "tresses Charleroi",
  "tresses Namur", "tresses Gand", "coiffeuse à domicile", "mèches", "mèches X-pression",
  "mèches livraison Belgique", "réserver coiffeuse afro", "coiffure afro Belgique"
].join(", ");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function routeOf(file) {
  let r = "/" + path.relative(dir, file).replace(/\\/g, "/").replace(/\.html$/, "");
  r = r.replace(/\/\([^/]+\)/g, ""); // groupes comme (tabs)
  if (r === "/index" || r === "") r = "/";
  return r.replace(/\/index$/, "");
}

function walk(d, out = []) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (f.endsWith(".html")) out.push(p);
  }
  return out;
}

// Données lues par Google : le site et l'organisation Kitoko
const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite", "@id": cfg.siteUrl + "/#site", url: cfg.siteUrl, name: "Kitoko", inLanguage: "fr-BE",
      description: cfg.pages["/"].description,
      potentialAction: { "@type": "SearchAction", target: cfg.siteUrl + "/coiffeuses?q={recherche}", "query-input": "required name=recherche" }
    },
    {
      "@type": "Organization", "@id": cfg.siteUrl + "/#org", name: "Kitoko", url: cfg.siteUrl,
      logo: cfg.siteUrl + "/logo-kitoko.png", slogan: "Beauté · Style · Confiance",
      areaServed: { "@type": "Country", name: "Belgique" },
      knowsAbout: ["Tresses africaines", "Box braids", "Knotless braids", "Cornrows", "Locks", "Twists", "Mèches"],
      sameAs: Object.values(cfg.social || {})
    }
  ]
}).replace(/</g, "\\u003c");
const common = [
  `<meta name="theme-color" content="#7B1E48"/>`,
  `<meta name="google" content="notranslate"/>`,
  `<link rel="apple-touch-icon" href="/logo-kitoko.png"/>`,
  `<script type="application/ld+json">${jsonLd}</script>`
].join("");

// Pages « Coiffeuse afro à <ville> » et « <coiffure> en Belgique »
function landingOf(route) {
  let m = route.match(/^\/coiffeuse-afro\/([a-z0-9-]+)$/);
  if (m) return cityPage(m[1]);
  m = route.match(/^\/coiffure\/([a-z0-9-]+)$/);
  if (m) return stylePage(m[1]);
  return null;
}

function landingJsonLd(lp) {
  const crumbs = lp.crumbs.map((c, i) => ({
    "@type": "ListItem", position: i + 1, name: c.label, item: cfg.siteUrl + (c.href || lp.path)
  }));
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: crumbs },
      { "@type": "FAQPage", mainEntity: lp.faq.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a } })) }
    ]
  }).replace(/</g, "\\u003c");
}

// Variables du fichier .env (clé publique Supabase), pour lire la liste des salons
function readEnv() {
  const env = { ...process.env };
  try {
    for (const line of fs.readFileSync(path.join(__dirname, "..", ".env"), "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {}
  return env;
}

// Salons et notes, lus dans Supabase (si joignable ; sinon la construction continue sans)
async function loadSalons() {
  const env = readEnv();
  const url = env.EXPO_PUBLIC_SUPABASE_URL, key = env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  const get = async (q) => {
    const res = await fetch(`${url}/rest/v1/${q}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  };
  try {
    const salons = await get("salons?select=id,name,city,area,address,phone,styles,price_from");
    let ratings = [];
    try { ratings = await get("salon_ratings?select=*"); } catch {}
    const byId = Object.fromEntries(ratings.map((r) => [r.salon_id, r]));
    return salons.filter((x) => /^[A-Za-z0-9-]+$/.test(String(x.id))).map((x) => ({ ...x, rating: byId[x.id] }));
  } catch (e) {
    console.warn("Référencement : salons non lus (" + e.message + "), pages de salons non générées");
    return [];
  }
}

function salonPage(sl) {
  const where = [sl.area, sl.city].filter(Boolean).join(", ");
  const styles = (sl.styles || []).slice(0, 5);
  const data = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: sl.name,
    url: cfg.siteUrl + "/salon/" + sl.id,
    image: cfg.siteUrl + cfg.image,
    address: { "@type": "PostalAddress", streetAddress: sl.address || undefined, addressLocality: sl.city || undefined, addressCountry: "BE" },
    telephone: sl.phone || undefined,
    priceRange: sl.price_from ? `À partir de ${sl.price_from} €` : undefined,
    knowsAbout: styles.length ? styles : undefined
  };
  if (sl.rating && Number(sl.rating.n_reviews) > 0) {
    data.aggregateRating = { "@type": "AggregateRating", ratingValue: Number(sl.rating.avg_stars), reviewCount: Number(sl.rating.n_reviews), bestRating: 5 };
  }
  return {
    title: `${sl.name} – coiffeuse afro${sl.city ? " à " + sl.city : ""} | Kitoko`,
    description: `${sl.name}${where ? " (" + where + ")" : ""} : ${styles.length ? styles.join(", ") : "tresses et coiffure afro"}. Avis des clientes et réservation en ligne sur Kitoko.`,
    jsonLd: JSON.stringify(data).replace(/</g, "\\u003c")
  };
}

const START = "<!--kitoko-seo-->", END = "<!--/kitoko-seo-->";

// Mesure des publicités : Google Ads, pixel Meta (Facebook/Instagram), pixel TikTok.
// RGPD : rien n'est chargé tant que le visiteur n'a pas cliqué « Accepter » dans le bandeau
// cookies (components/CookieBanner.js). Le choix est gardé dans localStorage « kitoko-consent ».
// Si aucun identifiant n'est réglé dans seo-pages.json (pixels, ads), rien n'est ajouté et
// le bandeau ne s'affiche pas.
function trackersTag() {
  const px = cfg.pixels || {};
  const ads = cfg.ads && cfg.ads.id;
  const parts = [];
  if (ads && /^(AW|G)-[A-Z0-9]+$/.test(ads)) {
    parts.push(`var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=${ads}';document.head.appendChild(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${ads}');`);
  }
  if (px.meta && /^\d{10,20}$/.test(px.meta)) {
    parts.push(`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,'${px.meta}');fbq('init','${px.meta}');fbq('track','PageView');`);
  }
  if (px.tiktok && /^[A-Z0-9]{10,30}$/.test(px.tiktok)) {
    parts.push(`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var s=d.createElement("script");s.type="text/javascript",s.async=!0,s.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(s,a)};ttq.load('${px.tiktok}');ttq.page();}(window,document,'ttq');`);
  }
  if (!parts.length) return "";
  // Après le lien de confirmation / mot de passe, l'adresse contient un jeton de connexion
  // (#access_token=… ou ?code=…). On attend que Supabase l'ait retiré de l'adresse avant de
  // charger les outils, pour ne jamais l'envoyer à Meta, TikTok ou Google.
  const load = `if(window.__kitokoTrackersOn)return;var sensible=function(){return /access_token|refresh_token|type=recovery|error_description/.test(location.hash)||/[?&]code=/.test(location.search)};var tries=0;var go=function(){if(sensible()&&tries++<40){setTimeout(go,250);return}if(sensible()){try{var q=location.search.replace(/([?&])code=[^&]*&?/,'$1').replace(/[?&]$/,'');history.replaceState(history.state,'',location.pathname+q)}catch(e){return}}if(window.__kitokoTrackersOn)return;window.__kitokoTrackersOn=true;${parts.join("")}};go();`;
  return `<script>window.kitokoTrackers=true;window.kitokoLoadTrackers=function(){${load}};try{if(localStorage.getItem('kitoko-consent')==='yes')window.kitokoLoadTrackers()}catch(e){}</script>`;
}

// Écrit les balises dans une page (en remplaçant celles d'une exécution précédente)
function writeHead(file, route, page, noindex, extraJsonLd) {
  const title = page ? page.title : "Kitoko";
  const desc = page ? page.description : cfg.pages["/"].description;
  const url = cfg.siteUrl + (route === "/" ? "/" : route);
  const img = cfg.siteUrl + cfg.image;
  const exact = !route.includes("[") && !noindex;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}"/>`,
    `<meta name="keywords" content="${esc(KEYWORDS)}"/>`,
    `<meta name="robots" content="${noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}"/>`,
    exact ? `<link rel="canonical" href="${esc(url)}"/>` : "",
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="Kitoko"/>`,
    `<meta property="og:locale" content="fr_BE"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(desc)}"/>`,
    exact ? `<meta property="og:url" content="${esc(url)}"/>` : "",
    `<meta property="og:image" content="${esc(img)}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${esc(title)}"/>`,
    `<meta name="twitter:description" content="${esc(desc)}"/>`,
    `<meta name="twitter:image" content="${esc(img)}"/>`,
    common,
    trackersTag(),
    extraJsonLd ? `<script type="application/ld+json">${extraJsonLd}</script>` : ""
  ].filter(Boolean).join("");
  let html = fs.readFileSync(file, "utf8");
  const i = html.indexOf(START), j = html.indexOf(END);
  if (i !== -1 && j !== -1) html = html.slice(0, i) + html.slice(j + END.length);
  html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/, "").replace(/<meta name="description"[^>]*>/, "");
  html = html.replace("<head>", "<head>" + START + tags + END);
  html = html.replace(/<html([^>]*)\slang="[^"]*"/, "<html$1").replace("<html", '<html lang="fr-BE"');
  fs.writeFileSync(file, html);
}

(async () => {
  const indexable = [];
  let n = 0;
  for (const file of walk(dir)) {
    const route = routeOf(file);
    if (/^\/salon\/(?!\[)/.test(route)) continue; // pages de salons créées plus bas
    const lp = landingOf(route);
    const page = lp ? { title: lp.title, description: lp.description } : cfg.pages[route];
    const noindex = cfg.noindex.includes(route) || !page;
    writeHead(file, route, page, noindex, lp ? landingJsonLd(lp) : "");
    if (!noindex && !route.includes("[")) indexable.push({ route, prio: route === "/" ? "1.0" : lp ? "0.8" : "0.9" });
    n++;
  }

  // Une vraie page par salon (titre, description, aperçu de partage et fiche Google propres),
  // copiée du modèle salon/[id].html ; l'app charge ensuite le salon depuis l'adresse
  const salons = await loadSalons();
  const tpl = path.join(dir, "salon", "[id].html");
  let made = 0;
  if (fs.existsSync(tpl)) {
    for (const sl of salons) {
      const route = `/salon/${sl.id}`;
      const file = path.join(dir, "salon", `${sl.id}.html`);
      fs.copyFileSync(tpl, file);
      const sp = salonPage(sl);
      writeHead(file, route, sp, false, sp.jsonLd);
      indexable.push({ route, prio: "0.7" });
      made++;
    }
  }

  // Copies sans crochets des pages à identifiant (règles de public/_redirects,
  // Netlify / Cloudflare Pages)
  for (const [from, to] of [["reserver/[id].html", "reserver/page.html"], ["avis/[bookingId].html", "avis/page.html"]]) {
    const f = path.join(dir, from);
    if (fs.existsSync(f)) fs.copyFileSync(f, path.join(dir, to));
  }

  // Page « introuvable » servie pour les adresses inconnues (Vercel, Netlify, Cloudflare)
  const nf = path.join(dir, "+not-found.html");
  if (fs.existsSync(nf)) fs.copyFileSync(nf, path.join(dir, "404.html"));

  // Plan du site
  const today = new Date().toISOString().slice(0, 10);
  const unique = [...new Map(indexable.map((u) => [u.route, u])).values()]
    .sort((a, b) => b.prio.localeCompare(a.prio) || a.route.localeCompare(b.route));
  const urls = unique.map((u) => `  <url><loc>${cfg.siteUrl}${u.route === "/" ? "/" : u.route}</loc><lastmod>${today}</lastmod><priority>${u.prio}</priority></url>`);
  fs.writeFileSync(path.join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
  moveNodeModulesAssets();
  console.log(`Référencement : ${n} pages mises à jour, ${made} pages de salons créées, plan du site avec ${urls.length} adresses dans ${dir}`);
})();

// Netlify (dépôt par glisser-déposer) ignore les dossiers nommés « node_modules » :
// les polices des icônes (assets/node_modules/@expo/...) n'étaient pas envoyées et les
// icônes s'affichaient en petits carrés. On les déplace dans assets/lib/ et on met à jour
// les adresses dans les fichiers du site.
function moveNodeModulesAssets() {
  const from = path.join(dir, "assets", "node_modules");
  if (!fs.existsSync(from)) return;
  // Tous les fichiers vont à plat dans assets/icons/ (noms déjà uniques grâce à leur empreinte),
  // sans sous-dossiers : certains hébergeurs ignorent des dossiers comme node_modules, lib ou build.
  const files = walkAll(from);
  const map = {};
  for (const f of files) {
    const rel = path.relative(from, f).replace(/\\/g, "/");
    const name = path.basename(f);
    fs.mkdirSync(path.join(dir, "assets", "icons"), { recursive: true });
    fs.renameSync(f, path.join(dir, "assets", "icons", name));
    map["/assets/node_modules/" + rel] = "/assets/icons/" + name;
  }
  fs.rmSync(from, { recursive: true, force: true });
  let changed = 0;
  for (const f of walkAll(dir)) {
    if (!/\.(js|html|css|json)$/.test(f)) continue;
    let s = fs.readFileSync(f, "utf8");
    if (!s.includes("/assets/node_modules/")) continue;
    for (const [o, n] of Object.entries(map)) s = s.split(o).join(n);
    fs.writeFileSync(f, s);
    changed++;
  }
  console.log(`Icônes : ${files.length} fichiers rangés dans assets/icons (${changed} fichiers mis à jour)`);
}

function walkAll(d, out = []) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walkAll(p, out);
    else out.push(p);
  }
  return out;
}
