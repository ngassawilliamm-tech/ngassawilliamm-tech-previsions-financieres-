// Mesure des inscriptions pour les publicités : Facebook/Instagram (pixel Meta), TikTok, Google Ads.
// Les identifiants se règlent dans lib/seo-pages.json → « pixels » et « ads » ; vides = rien n'est envoyé.
// La balise Google (gtag.js) est ajoutée aux pages par scripts/seo-postbuild.js.
import { Platform } from "react-native";
import cfg from "./seo-pages.json";

// kind : "inscription" (compte créé), "salon" (fiche coiffeuse enregistrée), "boutique" (boutique ouverte)
export function trackConversion(kind) {
  if (Platform.OS !== "web" || typeof window === "undefined") return;
  // Pixel Meta (Facebook / Instagram) et pixel TikTok, s'ils sont installés
  if (typeof window.fbq === "function") window.fbq("track", kind === "inscription" ? "CompleteRegistration" : "Lead", { content_name: kind });
  if (window.ttq && typeof window.ttq.track === "function") window.ttq.track(kind === "inscription" ? "CompleteRegistration" : "SubmitForm", { content_name: kind });
  if (typeof window.gtag !== "function") return;
  const label = cfg.ads?.conversions?.[kind];
  if (cfg.ads?.id && label) window.gtag("event", "conversion", { send_to: `${cfg.ads.id}/${label}` });
  window.gtag("event", kind === "inscription" ? "sign_up" : "generate_lead", { method: kind });
}
