// Mesure des inscriptions pour Google Ads (et Google Analytics si ajouté plus tard).
// Les identifiants se règlent dans lib/seo-pages.json → « ads » ; tant qu'ils sont vides, rien n'est envoyé.
// La balise Google (gtag.js) est ajoutée aux pages par scripts/seo-postbuild.js.
import { Platform } from "react-native";
import cfg from "./seo-pages.json";

// kind : "inscription" (compte créé), "salon" (fiche coiffeuse enregistrée), "boutique" (boutique ouverte)
export function trackConversion(kind) {
  if (Platform.OS !== "web" || typeof window === "undefined" || typeof window.gtag !== "function") return;
  const label = cfg.ads?.conversions?.[kind];
  if (cfg.ads?.id && label) window.gtag("event", "conversion", { send_to: `${cfg.ads.id}/${label}` });
  window.gtag("event", kind === "inscription" ? "sign_up" : "generate_lead", { method: kind });
}
