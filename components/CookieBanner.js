// Bandeau cookies (RGPD) : les outils de mesure des publicités (Google Ads, pixels Facebook
// et TikTok) ne se chargent qu'après « Accepter ». Le bandeau n'apparaît que si au moins un
// de ces outils est réglé (seo-pages.json → pixels / ads) ; sinon le site ne dépose aucun
// cookie de mesure et il n'y a rien à demander.
import { useEffect, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { Link } from "expo-router";
import { useTheme, R } from "../lib/theme";
import { useScreenWidth } from "../lib/useScreenWidth";

const KEY = "kitoko-consent";

// Rouvre le bandeau (lien « Cookies » en bas de page) pour changer d'avis
export function openCookieChoice() {
  if (Platform.OS !== "web" || typeof window === "undefined") return;
  try { localStorage.removeItem(KEY); } catch (e) {}
  window.dispatchEvent(new Event("kitoko-cookies"));
}

export function hasTrackers() {
  return Platform.OS === "web" && typeof window !== "undefined" && !!window.kitokoTrackers;
}

export function CookieBanner() {
  const t = useTheme();
  const { width } = useScreenWidth();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!hasTrackers()) return;
    const check = () => { try { setShow(!localStorage.getItem(KEY)); } catch (e) { setShow(false); } };
    check();
    window.addEventListener("kitoko-cookies", check);
    return () => window.removeEventListener("kitoko-cookies", check);
  }, []);

  if (!show) return null;
  const desktop = width >= 900;
  const choose = (yes) => {
    try { localStorage.setItem(KEY, yes ? "yes" : "no"); } catch (e) {}
    if (yes && typeof window.kitokoLoadTrackers === "function") window.kitokoLoadTrackers();
    if (!yes && window.__kitokoTrackersOn) window.location.reload(); // retire ce qui était chargé
    setShow(false);
  };

  return (
    <View
      role="dialog"
      aria-label="Cookies"
      style={{
        position: "fixed", zIndex: 70, left: desktop ? undefined : 10, right: desktop ? 24 : 10, bottom: desktop ? 24 : 90,
        width: desktop ? 420 : undefined, backgroundColor: t.surface, borderRadius: R.md, borderWidth: 1, borderColor: t.line,
        padding: 18, gap: 10, shadowColor: "#000", shadowOpacity: 0.18, shadowRadius: 24, shadowOffset: { width: 0, height: 8 }
      }}
    >
      <Text style={{ color: t.ink, fontWeight: "800", fontSize: 16 }}>🍪 Cookies</Text>
      <Text style={{ color: t.muted, fontSize: 14, lineHeight: 20 }}>
        Avec ton accord, Kitoko utilise le pixel Meta (Facebook / Instagram) pour savoir quelles publicités nous amènent de nouvelles coiffeuses et clientes. Ton e-mail et ton téléphone ne sont jamais transmis. Rien n'est chargé sans ton accord.{" "}
        <Link href="/confidentialite" style={{ color: t.accent, fontWeight: "700", textDecorationLine: "underline" }}>En savoir plus</Link>
      </Text>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Pressable onPress={() => choose(false)} accessibilityRole="button" style={{ flex: 1, paddingVertical: 11, borderRadius: R.pill, borderWidth: 1, borderColor: t.line, alignItems: "center" }}>
          <Text style={{ color: t.ink, fontWeight: "700" }}>Refuser</Text>
        </Pressable>
        <Pressable onPress={() => choose(true)} accessibilityRole="button" style={{ flex: 1, paddingVertical: 11, borderRadius: R.pill, backgroundColor: t.accent, alignItems: "center" }}>
          <Text style={{ color: t.accentInk, fontWeight: "800" }}>Accepter</Text>
        </Pressable>
      </View>
    </View>
  );
}
