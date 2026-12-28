import { Stack, router, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "../lib/icons";
import { Image, Platform, Pressable, Text, View, useWindowDimensions } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../lib/auth";
import { CartProvider, useCart } from "../lib/cart";
import { ActivityProvider, useActivity } from "../lib/activity";
import { useTheme } from "../lib/theme";
import { useScreenWidth } from "../lib/useScreenWidth";
import { cityPage, stylePage } from "../lib/landing-content";
import { LinearGradient } from "expo-linear-gradient";
import { Garland, SantaHat, Snow, XMAS, useChristmas } from "../lib/christmas";
import { SantaHopper } from "../components/SantaHopper";
import { CookieBanner } from "../components/CookieBanner";
import { trackPageView } from "../lib/track";
import { useEffect, useRef } from "react";

// Bouton du menu en version Noël : bonnet de Père Noël sur l'icône (au survol et sur la page
// ouverte), page ouverte en rouge Noël avec liseré doré
function XmasNavItem({ label, icon, href, active, t, badge }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      dataSet={{ perch: "nav" }}
      onPress={() => router.push(href)}
      style={({ pressed, hovered }) => ({
        borderRadius: 999,
        opacity: pressed ? 0.8 : 1,
        transform: [{ translateY: hovered && !active ? -2 : 0 }],
        transitionDuration: "160ms",
      })}
    >
      {({ hovered }) => (
        <View style={{
          flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 999,
          borderWidth: 1.5,
          borderColor: active ? XMAS.gold : hovered ? "#F0C9C9" : "transparent",
          backgroundColor: active ? XMAS.red : hovered ? "#FFF1F0" : "transparent",
          shadowColor: XMAS.red, shadowOpacity: active ? 0.35 : 0, shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
        }}>
          <Ionicons name={icon} size={18} color={active ? "#FFFFFF" : hovered ? XMAS.red : t.muted} />
          <Text style={{ color: active ? "#FFFFFF" : hovered ? XMAS.red : t.ink, fontWeight: active ? "800" : "700", fontSize: 14 }}>
            {label}
          </Text>
          {badge ? (
            <View style={{ minWidth: 19, height: 19, borderRadius: 10, paddingHorizontal: 5, backgroundColor: active ? XMAS.gold : XMAS.red, alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: "#FFFFFF", fontSize: 11, fontWeight: "800" }}>{badge}</Text>
            </View>
          ) : null}
          {active || hovered ? <SantaHat size={24} tilt={-22} style={{ position: "absolute", top: -14, left: -7 }} /> : null}
        </View>
      )}
    </Pressable>
  );
}

function DesktopNavItem({ label, icon, href, active, t, badge, xmas }) {
  if (xmas) return <XmasNavItem label={label} icon={icon} href={href} active={active} t={t} badge={badge} />;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={() => router.push(href)}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 14,
        paddingVertical: 11,
        borderRadius: 999,
        backgroundColor: active ? t.chip : "transparent",
        opacity: pressed ? 0.72 : 1,
      })}
    >
      <Ionicons name={icon} size={18} color={active ? t.accent : t.muted} />
      <Text style={{ color: active ? t.accent : t.ink, fontWeight: active ? "800" : "600", fontSize: 14 }}>
        {label}
      </Text>
      {badge ? (
        <View style={{ minWidth: 19, height: 19, borderRadius: 10, paddingHorizontal: 5, backgroundColor: t.accent, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: t.accentInk, fontSize: 11, fontWeight: "800" }}>{badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

function DesktopHeader({ t, pathname, pending, cartCount }) {
  const xmas = useChristmas();
  const links = [
    { label: "Accueil", href: "/", icon: "home-outline", match: pathname === "/" },
    { label: "Coiffeuses", href: "/coiffeuses", icon: "cut-outline", match: pathname.startsWith("/coiffeuses") || pathname.startsWith("/salon/") || pathname.startsWith("/reserver/") },
    { label: "Mèches", href: "/meches", icon: "bag-handle-outline", match: pathname.startsWith("/meches") || pathname.startsWith("/panier") },
    { label: "Mon espace", href: "/espace", icon: "person-circle-outline", match: pathname.startsWith("/espace") || pathname.startsWith("/connexion") || pathname.startsWith("/pro/"), badge: pending },
  ];

  return (
    <View style={{ backgroundColor: t.surface, borderBottomWidth: xmas ? 0 : 1, borderBottomColor: t.line, zIndex: 10 }}>
      {xmas ? <Snow count={22} height={130} /> : null}
      <View style={{ width: "100%", maxWidth: 1240, minHeight: 76, alignSelf: "center", paddingHorizontal: 28, paddingTop: xmas ? 46 : 0, paddingBottom: xmas ? 6 : 0, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace("/")}
          style={{ flexDirection: "row", alignItems: "center", gap: 10, minWidth: 150 }}
        >
          <View>
            <Image source={require("../assets/logo.png")} accessibilityLabel="Logo Kitoko" style={{ width: 38, height: 38, borderRadius: 9 }} />
            {xmas ? <SantaHat size={28} tilt={-20} style={{ position: "absolute", top: -17, left: -10 }} /> : null}
          </View>
          <View>
            <Text style={{ color: t.ink, fontSize: 21, fontWeight: "900", letterSpacing: -0.5 }}>KITOKO</Text>
            <Text style={{ color: xmas ? XMAS.red : t.muted, fontSize: 10, letterSpacing: 1.1, textTransform: "uppercase", fontWeight: xmas ? "800" : "400" }}>
              {xmas ? "Joyeuses fêtes · Beauté afro" : "Beauté afro en Belgique"}
            </Text>
          </View>
        </Pressable>

        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap", gap: 4, flex: 1 }}>
          {links.map((item) => (
            <DesktopNavItem
              key={item.href}
              label={item.label}
              icon={item.icon}
              href={item.href}
              t={t}
              active={item.match}
              xmas={xmas}
              badge={item.badge ? (item.badge > 9 ? "9+" : item.badge) : null}
            />
          ))}
          {xmas ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Panier"
              dataSet={{ perch: "nav" }}
              onPress={() => router.push("/panier")}
              style={({ pressed, hovered }) => ({ marginLeft: 6, borderRadius: 999, opacity: pressed ? 0.85 : 1, transform: [{ scale: hovered ? 1.05 : 1 }], transitionDuration: "160ms" })}
            >
              <LinearGradient
                colors={[XMAS.green, "#0E4A27"]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999, borderWidth: 1.5, borderColor: XMAS.gold }}
              >
                <Ionicons name="gift-outline" size={18} color="#FFFFFF" />
                <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "800" }}>Panier{cartCount ? ` · ${cartCount}` : ""}</Text>
              </LinearGradient>
              <SantaHat size={24} tilt={-22} style={{ position: "absolute", top: -14, left: -7 }} />
            </Pressable>
          ) : (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/panier")}
              style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 15, paddingVertical: 11, marginLeft: 4, borderRadius: 999, backgroundColor: t.accent, opacity: pressed ? 0.8 : 1 })}
            >
              <Ionicons name="cart-outline" size={18} color={t.accentInk} />
              <Text style={{ color: t.accentInk, fontSize: 14, fontWeight: "800" }}>Panier{cartCount ? ` · ${cartCount}` : ""}</Text>
            </Pressable>
          )}
        </View>
      </View>
      {xmas ? <Garland count={64} /> : null}
      {xmas ? <SantaHopper /> : null}
    </View>
  );
}

// PageView à chaque changement de page sans rechargement (la 1re page est comptée au chargement du pixel)
function usePageViews(pathname) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    trackPageView();
  }, [pathname]);
}

function Nav() {
  const t = useTheme();
  const pathname = usePathname();
  usePageViews(pathname);
  const { pending } = useActivity();
  const cart = useCart();
  const { width } = useScreenWidth();
  const desktopWeb = Platform.OS === "web" && width >= 900;

  const header = {
    headerStyle: { backgroundColor: t.surface },
    headerTintColor: t.ink,
    headerTitleStyle: { fontWeight: "800" },
    contentStyle: { backgroundColor: t.bg },
    headerBackTitle: "Retour",
    headerShown: !desktopWeb,
    // Titre d'en-tête en texte simple : le seul titre principal (h1) de chaque page
    // est celui de son contenu (important pour Google)
    headerTitle: ({ children }) => (
      <Text numberOfLines={1} style={{ color: t.ink, fontWeight: "800", fontSize: 17 }}>{children}</Text>
    ),
  };

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <StatusBar style={t.dark ? "light" : "dark"} />
      {desktopWeb ? <DesktopHeader t={t} pathname={pathname} pending={pending} cartCount={cart.count} /> : null}
      <Stack screenOptions={header}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="salon/[id]" options={{ title: "Salon" }} />
        <Stack.Screen name="reserver/[id]" options={{ title: "Prendre rendez-vous", presentation: "modal" }} />
        <Stack.Screen name="panier" options={{ title: "Mon panier", presentation: "modal" }} />
        <Stack.Screen name="avis/[bookingId]" options={{ title: "Mon avis", presentation: "modal" }} />
        <Stack.Screen name="connexion" options={{ title: "Connexion", presentation: "modal" }} />
        <Stack.Screen name="pro/salon" options={{ title: "Mon salon" }} />
        <Stack.Screen name="devenir-pro" options={{ title: "Devenir partenaire" }} />
        <Stack.Screen name="cookies" options={{ title: "Cookies" }} />
        <Stack.Screen name="confidentialite" options={{ title: "Confidentialité" }} />
        <Stack.Screen name="inscrites" options={{ title: "Coiffeuses inscrites" }} />
        <Stack.Screen name="pro/boutique" options={{ title: "Ma boutique de mèches" }} />
        <Stack.Screen name="coiffeuse-afro/[ville]" options={({ route }) => ({ title: "Coiffeuse afro à " + (cityPage(String(route.params?.ville))?.city || "…") })} />
        <Stack.Screen name="coiffure/[style]" options={({ route }) => ({ title: stylePage(String(route.params?.style))?.h1 || "Coiffure afro" })} />
      </Stack>
      {Platform.OS === "web" ? <CookieBanner /> : null}
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ActivityProvider>
          <CartProvider>
            <Nav />
          </CartProvider>
        </ActivityProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
