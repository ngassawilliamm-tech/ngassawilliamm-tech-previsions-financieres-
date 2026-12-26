import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { trackRegistrationOnce } from "../lib/track";
import { supabase } from "../lib/supabase";
import { Screen, Title, Muted, Field, Btn, ErrorText, Row, Chip } from "../components/ui";
import { Seo, SITE_URL } from "../lib/seo";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Connexion par e-mail et mot de passe.
// ?mode=inscription&next=/pro/salon : arrivée depuis « Devenir partenaire » ou une publicité ;
// après inscription (ou après le lien de confirmation reçu par e-mail), on revient sur « next ».
// Les adresses de retour (SITE_URL/…) doivent être autorisées dans Supabase :
// Authentication → URL Configuration → Redirect URLs : https://www.kitoko-afro.be/**
export default function Connexion() {
  const params = useLocalSearchParams();
  const next = typeof params.next === "string" && params.next.startsWith("/") ? params.next : null;
  const back = SITE_URL + (next || "/");
  // Page construite d'avance en mode « connexion » : on bascule après l'affichage (sinon erreur React #418)
  const [mode, setMode] = useState("connexion");
  useEffect(() => { if (params.mode === "inscription") setMode("inscription"); }, [params.mode]);
  const done = () => (next ? router.replace(next) : router.canGoBack() ? router.back() : router.replace("/"));
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [password2, setPassword2] = useState("");
  const [err, setErr] = useState(""); const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false); const [resending, setResending] = useState(false);

  const switchTo = (m) => { setMode(m); setErr(""); setInfo(""); };

  async function submit() {
    setErr(""); setInfo("");
    const e = email.trim().toLowerCase();
    if (!EMAIL_RE.test(e)) return setErr("Indique une adresse e-mail valide.");
    if (password.length < 8) return setErr("Le mot de passe doit faire au moins 8 caractères.");
    if (mode === "inscription" && password !== password2) return setErr("Les deux mots de passe ne sont pas identiques.");
    setBusy(true);
    try {
      if (mode === "inscription") {
        const { data, error } = await supabase.auth.signUp({ email: e, password, options: { emailRedirectTo: back } });
        setBusy(false);
        if (error) {
          return setErr(error.message.includes("registered")
            ? "Un compte existe déjà avec cette adresse. Connecte-toi, ou renvoie le lien de confirmation."
            : "Le compte n'a pas pu être créé. Réessaie dans un instant.");
        }
        // Adresse déjà inscrite : Supabase répond sans erreur mais sans identité → pas un nouveau compte
        if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          setMode("connexion");
          return setErr("Un compte existe déjà avec cette adresse. Connecte-toi, ou renvoie le lien de confirmation.");
        }
        trackRegistrationOnce(data?.user?.id);
        if (!data.session) {
          setInfo("Compte créé ! Ouvre l'e-mail de confirmation (regarde aussi les courriers indésirables) et clique sur le lien : tu reviendras directement ici.");
          setMode("connexion");
          return;
        }
        done();
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: e, password });
        setBusy(false);
        if (error) {
          return setErr(error.message.includes("confirm")
            ? "Confirme d'abord ton adresse avec le lien reçu par e-mail (ou renvoie-le ci-dessous)."
            : "E-mail ou mot de passe incorrect.");
        }
        done();
      }
    } catch (e2) {
      setBusy(false);
      setErr("Une erreur est survenue. Vérifie ta connexion et réessaie.");
    }
  }

  async function resendConfirmation() {
    setErr(""); setInfo("");
    const e = email.trim().toLowerCase();
    if (!EMAIL_RE.test(e)) return setErr("Indique ton adresse e-mail avant de demander un nouveau lien.");
    setResending(true);
    try {
      const { error } = await supabase.auth.resend({ type: "signup", email: e, options: { emailRedirectTo: back } });
      setResending(false);
      if (error) return setErr("Le renvoi a échoué. Réessaie dans quelques instants.");
      setInfo("Un nouveau lien de confirmation a été envoyé. Regarde ta boîte e-mail et les courriers indésirables.");
    } catch (e2) {
      setResending(false);
      setErr("Impossible de renvoyer le lien pour le moment.");
    }
  }

  async function forgot() {
    setErr(""); setInfo("");
    const e = email.trim().toLowerCase();
    if (!EMAIL_RE.test(e)) return setErr("Indique d'abord ton adresse e-mail.");
    const { error } = await supabase.auth.resetPasswordForEmail(e, { redirectTo: SITE_URL + "/" });
    if (error) return setErr("Impossible d'envoyer le lien de récupération pour le moment.");
    setInfo("Si un compte existe, un e-mail pour changer le mot de passe vient d'être envoyé.");
  }

  return (
    <Screen>
      <Seo title="Connexion" noindex />
      <Title size={26}>{mode === "connexion" ? "Connexion à Kitoko" : "Créer mon compte"}</Title>
      <Row>
        <Chip label="J'ai un compte" active={mode === "connexion"} onPress={() => switchTo("connexion")} />
        <Chip label="Créer un compte" active={mode === "inscription"} onPress={() => switchTo("inscription")} />
      </Row>
      <Field label="Adresse e-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="prenom@exemple.be" />
      <Field label="Mot de passe (8 caractères minimum)" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
      {mode === "inscription" ? <Field label="Confirme le mot de passe" value={password2} onChangeText={setPassword2} secureTextEntry autoCapitalize="none" /> : null}
      <ErrorText>{err}</ErrorText>
      {info ? <Muted>{info}</Muted> : null}
      <Btn title={mode === "connexion" ? "Me connecter" : "Créer mon compte"} onPress={submit} loading={busy} />
      {mode === "connexion" ? (
        <>
          <Btn kind="ghost" title="Renvoyer l'e-mail de confirmation" onPress={resendConfirmation} loading={resending} />
          <Btn kind="ghost" title="Mot de passe oublié" onPress={forgot} />
        </>
      ) : null}
    </Screen>
  );
}
