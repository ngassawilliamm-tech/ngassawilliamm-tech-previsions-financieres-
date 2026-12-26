// Liens vers les réseaux sociaux de Kitoko (adresses dans lib/seo-pages.json → « social »).
// Pour ajouter Instagram ou TikTok : ajouter "instagram": "https://…" dans ce fichier.
import { Linking, Pressable, Text } from "react-native";
import { Ionicons } from "../lib/icons";
import { useTheme, R } from "../lib/theme";
import { Row } from "./ui";
import pages from "../lib/seo-pages.json";

const NETWORKS = {
  facebook: { label: "Facebook", icon: "logo-facebook", color: "#1877F2" },
  instagram: { label: "Instagram", icon: "logo-instagram", color: "#E1306C" },
  tiktok: { label: "TikTok", icon: "logo-tiktok", color: "#111111" },
  whatsapp: { label: "WhatsApp", icon: "logo-whatsapp", color: "#25D366" }
};

export function SocialLinks() {
  const t = useTheme();
  const links = Object.entries(pages.social || {}).filter(([k, url]) => NETWORKS[k] && url);
  if (!links.length) return null;
  return (
    <Row gap={10}>
      {links.map(([k, url]) => (
        <Pressable
          key={k}
          onPress={() => Linking.openURL(url)}
          accessibilityRole="link"
          accessibilityLabel={`Kitoko sur ${NETWORKS[k].label}`}
          href={url}
          style={({ pressed }) => ({
            flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 14, paddingVertical: 9,
            borderRadius: R.pill, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, opacity: pressed ? 0.8 : 1
          })}
        >
          <Ionicons name={NETWORKS[k].icon} size={18} color={NETWORKS[k].color} />
          <Text style={{ color: t.ink, fontWeight: "700" }}>Suivez-nous sur {NETWORKS[k].label}</Text>
        </Pressable>
      ))}
    </Row>
  );
}
