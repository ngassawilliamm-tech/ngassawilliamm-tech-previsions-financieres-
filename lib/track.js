// Mesure des publicités : Facebook/Instagram (pixel Meta), TikTok, Google Ads.
// Les identifiants se règlent dans lib/seo-pages.json → « pixels » et « ads » ; vides = rien n'est envoyé.
// Les outils ne sont chargés qu'après « Accepter » dans le bandeau cookies (scripts/seo-postbuild.js) :
// tant qu'ils ne sont pas chargés, window.fbq / ttq / gtag n'existent pas et ces fonctions ne font rien.
// RÈGLE : ne jamais transmettre d'e-mail, de téléphone, de mot de passe ni de jeton — seulement
// le nom de l'événement et un type (« inscription », « salon », « boutique »).
import { Platform } from "react-native";
import cfg from "./seo-pages.json";

const web = () => Platform.OS === "web" && typeof window !== "undefined";

// Changement de page sans rechargement (navigation dans le site)
export function trackPageView() {
  if (!web()) return;
  if (typeof window.fbq === "function") window.fbq("track", "PageView");
  if (window.ttq && typeof window.ttq.page === "function") window.ttq.page();
  if (typeof window.gtag === "function") window.gtag("event", "page_view", { page_path: window.location.pathname });
}

// kind : "inscription" (compte créé), "salon" (fiche coiffeuse enregistrée), "boutique" (boutique ouverte)
export function trackConversion(kind) {
  if (!web()) return;
  if (typeof window.fbq === "function") window.fbq("track", kind === "inscription" ? "CompleteRegistration" : "Lead", { content_name: kind });
  if (window.ttq && typeof window.ttq.track === "function") window.ttq.track(kind === "inscription" ? "CompleteRegistration" : "SubmitForm", { content_name: kind });
  if (typeof window.gtag !== "function") return;
  const label = cfg.ads?.conversions?.[kind];
  if (cfg.ads?.id && label) window.gtag("event", "conversion", { send_to: `${cfg.ads.id}/${label}` });
  window.gtag("event", kind === "inscription" ? "sign_up" : "generate_lead", { method: kind });
}

// « CompleteRegistration » une seule fois par compte créé (même si la page est rechargée)
export function trackRegistrationOnce(userId) {
  if (!web() || !userId) return;
  const key = "kitoko-reg-" + userId;
  try { if (localStorage.getItem(key)) return; localStorage.setItem(key, "1"); } catch (e) {}
  trackConversion("inscription");
}
