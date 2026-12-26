import { Tabs } from "expo-router";
import { Ionicons } from "../../lib/icons";
import { Platform, useWindowDimensions } from "react-native";
import { useTheme } from "../../lib/theme";
import { useActivity } from "../../lib/activity";
import { useScreenWidth } from "../../lib/useScreenWidth";
import { View } from "react-native";
import { SantaHat, XMAS, useChristmas } from "../../lib/christmas";

export default function TabsLayout() {
  const t = useTheme();
  const { pending } = useActivity();
  const { width } = useScreenWidth();
  const desktopWeb = Platform.OS === "web" && width >= 900;
  const xmas = useChristmas();
  // À Noël : bonnet de Père Noël sur l'icône de l'onglet ouvert
  const icon = (name) => ({ color, size, focused }) => (
    <View>
      <Ionicons name={name} color={xmas && focused ? XMAS.red : color} size={size} />
      {xmas && focused ? <SantaHat size={18} style={{ position: "absolute", top: -11, left: -6 }} /> : null}
    </View>
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: xmas ? XMAS.red : t.accent,
        tabBarInactiveTintColor: t.muted,
        tabBarStyle: desktopWeb
          ? { display: "none" }
          : { backgroundColor: t.surface, borderTopColor: t.line },
        headerShown: !desktopWeb,
        headerStyle: { backgroundColor: t.surface },
        headerTintColor: t.ink,
        headerTitleStyle: { fontWeight: "800" },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Accueil", headerShown: false, tabBarIcon: icon("home-outline") }} />
      <Tabs.Screen name="coiffeuses" options={{ title: "Coiffeuses", tabBarIcon: icon("cut-outline") }} />
      <Tabs.Screen name="meches" options={{ title: "Mèches", tabBarIcon: icon("bag-handle-outline") }} />
      <Tabs.Screen name="espace" options={{
        title: "Mon espace",
        tabBarIcon: icon("person-circle-outline"),
        tabBarBadge: pending ? pending : undefined,
        tabBarBadgeStyle: { backgroundColor: t.accent, color: t.accentInk }
      }} />
    </Tabs>
  );
}
