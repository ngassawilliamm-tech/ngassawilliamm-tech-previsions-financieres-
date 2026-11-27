// Référencement (Google, partages WhatsApp / Facebook / Instagram).
//
// Description, mots-clés, aperçus de partage, données Google et plan du site sont écrits
// dans les pages HTML par scripts/seo-postbuild.js (npm run build:web), à partir de
// lib/seo-pages.json et lib/landing-content.js. Ce composant ne gère que le titre de
// l'onglet quand on navigue dans le site.
// L'adresse du site est dans lib/seo-pages.json (« siteUrl ») ; si elle change, la
// modifier aussi dans public/robots.txt.
import Head from "expo-router/head";

import pages from "./seo-pages.json";

// Adresse définie dans lib/seo-pages.json (utilisée aussi par scripts/seo-postbuild.js)
export const SITE_URL = pages.siteUrl;
export const SITE_NAME = "Kitoko";

export const DEFAULT_TITLE = "Kitoko – Tresses africaines, box braids et coiffeuses afro en Belgique";

// Titre de l'onglet quand on navigue dans le site. Les autres balises (description,
// mots-clés, aperçu de partage) sont écrites dans les pages HTML par
// scripts/seo-postbuild.js, pour que Google les lise directement.
export function Seo({ title, noindex }) {
  const fullTitle = title ? `${title} | Kitoko` : DEFAULT_TITLE;
  return (
    <Head>
      <title>{fullTitle}</title>
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
    </Head>
  );
}
