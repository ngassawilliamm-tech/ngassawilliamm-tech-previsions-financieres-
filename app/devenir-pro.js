// Page « Devenir partenaire » : page d'arrivée des publicités (Google Ads, Facebook) pour les
// coiffeuses, salons et vendeuses de mèches. Un seul objectif : créer son compte et sa fiche.
import { Text, View } from "react-native";
import { Link, router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "../lib/icons";
import { useTheme, R } from "../lib/theme";
import { useAuth } from "../lib/auth";
import { Screen, Card, Row, Body, Muted, Btn, Eyebrow } from "../components/ui";
import { Seo } from "../lib/seo";
import { content } from "../lib/landing-content";

function H({ level = 2, children, size, color }) {
  const t = useTheme();
  const s = size ?? (level === 1 ? 36 : 24);
  return (
    <Text role="heading" aria-level={level} style={{ color: color || t.ink, fontSize: s, lineHeight: s * 1.15, fontWeight: "900", letterSpacing: -0.6 }}>
      {children}
    </Text>
  );
}

const BENEFITS = [
  { icon: "cash-outline", title: "100 % gratuit, sans commission", text: "Aucun abonnement, aucun pourcentage sur tes prestations. Tu gardes tout ce que tu gagnes." },
  { icon: "calendar-outline", title: "Des réservations en ligne", text: "Les clientes choisissent leur coiffure et demandent un créneau. Tu valides en un clic depuis « Mon espace »." },
  { icon: "search-outline", title: "Visible sur Google", text: `Ta fiche apparaît sur les pages « coiffeuse afro » de ${content.cities.length} villes belges et sur les pages de chaque coiffure.` },
  { icon: "star-outline", title: "Des avis qui te font grandir", text: "Après chaque rendez-vous, la cliente laisse un avis. Les meilleures coiffeuses passent en tête de liste." },
  { icon: "home-outline", title: "En salon, à domicile ou chez toi", text: "Que tu aies un salon ou que tu coiffes à domicile, ta fiche s'adapte à ta façon de travailler." },
  { icon: "cube-outline", title: "Mèches livrées au salon", text: "Les clientes peuvent faire livrer leurs mèches directement chez toi avant la séance : plus de retard." }
];

const STEPS = [
  { n: "1", title: "Crée ton compte", text: "Une adresse e-mail et un mot de passe. 30 secondes." },
  { n: "2", title: "Remplis ta fiche", text: "Nom, ville, quartier, coiffures proposées, en salon ou à domicile." },
  { n: "3", title: "Reçois des clientes", text: "Ta fiche est en ligne tout de suite. Tu valides les demandes de rendez-vous." }
];

const FAQ = [
  { q: "Est-ce vraiment gratuit ?", a: "Oui. L'inscription, la fiche et les réservations sont gratuites, sans commission sur tes prestations." },
  { q: "Je coiffe à domicile, sans salon. Je peux m'inscrire ?", a: "Oui. Choisis « À domicile » ou « Chez la coiffeuse » dans ta fiche : les clientes de ta ville te trouveront quand même." },
  { q: "Je vends des mèches. Comment ça marche ?", a: "Ouvre ta boutique, ajoute tes mèches (type, couleur, longueur, prix). Les clientes commandent et se font livrer chez elles ou au salon." },
  { q: "Combien de temps pour être en ligne ?", a: "Quelques minutes : dès que ta fiche est enregistrée, elle apparaît sur Kitoko." }
];

export default function DevenirPro() {
  const t = useTheme();
  const { user } = useAuth();
  const go = (next) => (user ? router.push(next) : router.push({ pathname: "/connexion", params: { mode: "inscription", next } }));

  return (
    <Screen>
      <Seo title="Coiffeuses afro et vendeuses de mèches : inscris-toi gratuitement" />

      <LinearGradient colors={["#7A1E48", "#4A0F2B"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: R.lg ?? 22, padding: 26, gap: 14 }}>
        <Text style={{ color: "#F3C969", fontWeight: "800", letterSpacing: 1.2, fontSize: 12, textTransform: "uppercase" }}>Pour les coiffeuses, salons et boutiques</Text>
        <H level={1} color="#FFFFFF">Reçois plus de clientes pour tes tresses, gratuitement.</H>
        <Body style={{ color: "#F5E9EF", fontSize: 17, lineHeight: 26 }}>
          Kitoko met en relation les clientes avec les coiffeuses afro de toute la Belgique : box braids, knotless, cornrows, locks, twists, tissage. Crée ta fiche en quelques minutes et commence à recevoir des réservations.
        </Body>
        <Row gap={10}>
          <Btn kind="gold" title="Inscrire mon salon / mon profil" onPress={() => go("/pro/salon")} />
          <Btn kind="ghost" title="Ouvrir ma boutique de mèches" onPress={() => go("/pro/boutique")} style={{ backgroundColor: "#FFFFFF" }} />
        </Row>
        <Muted style={{ color: "#E8D3DD" }}>Gratuit · Sans commission · Sans engagement</Muted>
      </LinearGradient>

      <View style={{ gap: 12 }}>
        <Eyebrow>Pourquoi Kitoko</Eyebrow>
        <H>Tout ce qu'il faut pour remplir ton agenda</H>
        <Row gap={12}>
          {BENEFITS.map((b) => (
            <Card key={b.title} style={{ flexGrow: 1, flexBasis: 300, maxWidth: 520 }}>
              <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: t.chip, alignItems: "center", justifyContent: "center" }}>
                <Ionicons name={b.icon} size={21} color={t.accent} />
              </View>
              <Text role="heading" aria-level={3} style={{ color: t.ink, fontWeight: "800", fontSize: 17 }}>{b.title}</Text>
              <Muted style={{ fontSize: 15, lineHeight: 22 }}>{b.text}</Muted>
            </Card>
          ))}
        </Row>
      </View>

      <View style={{ gap: 12 }}>
        <Eyebrow>Comment ça marche</Eyebrow>
        <H>En ligne en 3 étapes</H>
        <Row gap={12}>
          {STEPS.map((s) => (
            <Card key={s.n} style={{ flexGrow: 1, flexBasis: 220 }}>
              <Text style={{ color: t.accent, fontSize: 30, fontWeight: "900" }}>{s.n}</Text>
              <Text role="heading" aria-level={3} style={{ color: t.ink, fontWeight: "800", fontSize: 17 }}>{s.title}</Text>
              <Muted style={{ fontSize: 15, lineHeight: 22 }}>{s.text}</Muted>
            </Card>
          ))}
        </Row>
        <Row><Btn title="Je crée ma fiche maintenant" onPress={() => go("/pro/salon")} /></Row>
      </View>

      <View style={{ gap: 12 }}>
        <H>Questions fréquentes</H>
        {FAQ.map((q) => (
          <Card key={q.q}>
            <Text role="heading" aria-level={3} style={{ color: t.ink, fontWeight: "800", fontSize: 16 }}>{q.q}</Text>
            <Muted style={{ fontSize: 15, lineHeight: 22 }}>{q.a}</Muted>
          </Card>
        ))}
      </View>

      <Card highlight>
        <H size={22}>Prête à recevoir tes premières clientes ?</H>
        <Muted style={{ fontSize: 15 }}>Inscription gratuite en quelques minutes.</Muted>
        <Row>
          <Btn title="Inscrire mon salon / mon profil" onPress={() => go("/pro/salon")} />
          <Btn kind="ghost" title="Ouvrir ma boutique de mèches" onPress={() => go("/pro/boutique")} />
        </Row>
        <Muted style={{ fontSize: 13 }}>Tu cherches une coiffeuse ? <Link href="/coiffeuses" style={{ color: t.accent, fontWeight: "700" }}>Voir les coiffeuses</Link></Muted>
      </Card>
    </Screen>
  );
}
