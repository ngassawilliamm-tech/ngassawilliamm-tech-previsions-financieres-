// Politique de confidentialité (RGPD) : données collectées, pixel Meta, durée, droits.
import { Text } from "react-native";
import { Link } from "expo-router";
import { useTheme } from "../lib/theme";
import { Screen, Card, Body, Muted, Btn, Row } from "../components/ui";
import { Seo } from "../lib/seo";
import { openCookieChoice } from "../components/CookieBanner";
import pages from "../lib/seo-pages.json";

function S({ title, children }) {
  const t = useTheme();
  return (
    <Card>
      <Text role="heading" aria-level={2} style={{ color: t.ink, fontWeight: "800", fontSize: 18 }}>{title}</Text>
      {children}
    </Card>
  );
}
function P({ children }) {
  return <Muted style={{ fontSize: 15, lineHeight: 23 }}>{children}</Muted>;
}

// Responsable du traitement et contact (RGPD)
const RESPONSABLE = "William Carel Fonkeu Ngassa";
const CONTACT = "ngassawilliamm@gmail.com";

export default function Confidentialite() {
  const t = useTheme();
  const fb = pages.social?.facebook;
  return (
    <Screen>
      <Seo title="Politique de confidentialité" />
      <Text role="heading" aria-level={1} style={{ color: t.ink, fontSize: 30, fontWeight: "900" }}>Politique de confidentialité</Text>
      <Body style={{ color: t.muted }}>Dernière mise à jour : 27 décembre 2026</Body>

      <S title="Qui sommes-nous ?">
        <P>Kitoko (kitoko-afro.be) met en relation des clientes avec des coiffeuses afro et des boutiques de mèches en Belgique.</P>
        <P>Responsable du traitement : <Text style={{ fontWeight: "800" }}>{RESPONSABLE}</Text>, pour Kitoko (Belgique).</P>
        <P>Contact : <Link href={`mailto:${CONTACT}`} style={{ color: t.accent, fontWeight: "700", textDecorationLine: "underline" }}>{CONTACT}</Link></P>
      </S>

      <S title="Les données que nous utilisons">
        <P>• Ton compte : adresse e-mail et mot de passe (le mot de passe est chiffré, personne ne peut le lire).</P>
        <P>• Si tu es coiffeuse ou boutique : les informations de ta fiche (nom, ville, quartier, coiffures, prix, téléphone, Instagram, site, présentation), visibles publiquement sur Kitoko.</P>
        <P>• Tes réservations, commandes et avis, pour qu'ils fonctionnent et que la coiffeuse ou la boutique puisse y répondre.</P>
        <P>• Sur ton appareil : ta connexion, ton panier et ton choix concernant les cookies (indispensables au fonctionnement du site).</P>
      </S>

      <S title="Pixel Meta (Facebook et Instagram)">
        <P>Nous utilisons le pixel Meta pour savoir combien de personnes arrivent sur Kitoko grâce à nos publicités Facebook et Instagram, et combien créent un compte. Il n'est chargé <Text style={{ fontWeight: "800" }}>que si tu cliques « Accepter »</Text> dans le bandeau cookies.</P>
        <P>Ce qui est envoyé à Meta : les pages visitées (« PageView ») et la création d'un compte (« CompleteRegistration »), avec les informations techniques habituelles de ton navigateur (adresse IP, type d'appareil, cookies Meta).</P>
        <P><Text style={{ fontWeight: "800" }}>Ce qui n'est jamais envoyé</Text> : ton e-mail, ton téléphone, ton mot de passe, ni le contenu de tes réservations ou messages.</P>
        <P>Meta Platforms Ireland Ltd. traite ces données selon sa propre politique de confidentialité (facebook.com/privacy/policy) ; elles peuvent être transférées hors de l'Union européenne selon les garanties prévues par Meta. Si tu refuses, rien de tout cela n'est chargé et le site fonctionne de la même façon.</P>
      </S>

      <S title="Pourquoi et sur quelle base">
        <P>• Faire fonctionner ton compte, tes réservations et commandes : exécution du service que tu demandes.</P>
        <P>• Mesurer nos publicités (pixel Meta) : ton consentement, que tu peux retirer à tout moment.</P>
      </S>

      <S title="Combien de temps">
        <P>Les données de ton compte sont gardées tant que ton compte existe, puis supprimées sur demande. Ton choix concernant les cookies est gardé sur ton appareil jusqu'à ce que tu le changes. Les données du pixel sont conservées par Meta selon ses propres règles.</P>
      </S>

      <S title="Tes droits">
        <P>Tu peux demander à voir, corriger ou supprimer tes données, t'opposer à leur utilisation ou retirer ton consentement. Tu peux aussi porter plainte auprès de l'Autorité de protection des données (autoriteprotectiondonnees.be).</P>
        <P>Pour exercer tes droits, écris à <Link href={`mailto:${CONTACT}`} style={{ color: t.accent, fontWeight: "700", textDecorationLine: "underline" }}>{CONTACT}</Link>{fb ? <>, ou contacte-nous <Link href={fb} style={{ color: t.accent, fontWeight: "700", textDecorationLine: "underline" }}>via notre page Facebook Kitoko Afro</Link></> : null}. Nous répondons dans un délai d'un mois.</P>
      </S>

      <S title="Cookies">
        <P>Le détail des cookies est sur la page <Link href="/cookies" style={{ color: t.accent, fontWeight: "700", textDecorationLine: "underline" }}>Cookies</Link>.</P>
        <Row><Btn small title="Modifier mon choix de cookies" onPress={openCookieChoice} /></Row>
      </S>
    </Screen>
  );
}
