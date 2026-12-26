// Page « Cookies » : ce que le site enregistre et comment changer d'avis
import { Text, View } from "react-native";
import { useTheme } from "../lib/theme";
import { Screen, Card, Body, Muted, Btn, Row } from "../components/ui";
import { Seo } from "../lib/seo";
import { openCookieChoice } from "../components/CookieBanner";

function Section({ title, children }) {
  const t = useTheme();
  return (
    <Card>
      <Text role="heading" aria-level={2} style={{ color: t.ink, fontWeight: "800", fontSize: 18 }}>{title}</Text>
      {children}
    </Card>
  );
}

export default function Cookies() {
  const t = useTheme();
  return (
    <Screen>
      <Seo title="Cookies et mesure d'audience" />
      <Text role="heading" aria-level={1} style={{ color: t.ink, fontSize: 30, fontWeight: "900" }}>Cookies</Text>
      <Body style={{ color: t.muted }}>Ce que Kitoko enregistre sur ton appareil, et pourquoi.</Body>

      <Section title="Indispensables (toujours actifs)">
        <Muted style={{ fontSize: 15, lineHeight: 22 }}>
          Ta connexion à ton compte, ton panier et ton choix concernant les cookies. Sans eux, le site ne peut pas fonctionner : ils ne servent ni à la publicité ni à te suivre sur d'autres sites.
        </Muted>
      </Section>

      <Section title="Mesure des publicités (seulement si tu acceptes)">
        <Muted style={{ fontSize: 15, lineHeight: 22 }}>
          Quand tu acceptes, le site charge le pixel Meta (Facebook / Instagram). Il indique à Kitoko combien de personnes arrivent par une publicité, les pages vues et combien créent un compte. Ton e-mail, ton téléphone et ton mot de passe ne sont jamais transmis. Meta peut utiliser ces informations selon ses propres règles de confidentialité. Détails dans la politique de confidentialité.
        </Muted>
        <Muted style={{ fontSize: 15, lineHeight: 22 }}>Si tu refuses, rien de tout cela n'est chargé, et le site fonctionne exactement de la même façon.</Muted>
      </Section>

      <Section title="Changer d'avis">
        <Muted style={{ fontSize: 15, lineHeight: 22 }}>Tu peux revoir ton choix à tout moment.</Muted>
        <Row><Btn small title="Modifier mon choix" onPress={openCookieChoice} /></Row>
      </Section>
    </Screen>
  );
}
