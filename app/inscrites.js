// Toutes les coiffeuses et salons inscrits, du plus récent au plus ancien, avec la date
// d'adhésion. On y arrive en cliquant sur le nombre « salons et coiffeuses » de l'accueil.
import { useCallback, useMemo, useState } from "react";
import { Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { supabase } from "../lib/supabase";
import { useTheme, R } from "../lib/theme";
import { MODE_LABEL } from "../lib/constants";
import { NEW_DAYS, byNewest, isNewSalon, joinLabel, joinedAt } from "../lib/newcomers";
import { Screen, Card, Row, Avatar, Body, Muted, Chip, Loading, Empty } from "../components/ui";
import { Seo } from "../lib/seo";

function monthKey(p) {
  const d = joinedAt(p);
  return d ? d.toLocaleDateString("fr-BE", { month: "long", year: "numeric" }) : "Date inconnue";
}

export default function Inscrites() {
  const t = useTheme();
  const [salons, setSalons] = useState(null);
  const [onlyNew, setOnlyNew] = useState(false);

  useFocusEffect(useCallback(() => {
    supabase.from("salons").select("id,name,city,area,mode,verified,owner_id,created_at").then(({ data }) => {
      setSalons((data ?? []).slice().sort(byNewest));
    });
  }, []));

  const nNew = useMemo(() => (salons ?? []).filter((p) => isNewSalon(p)).length, [salons]);
  const list = useMemo(() => (salons ?? []).filter((p) => !onlyNew || isNewSalon(p)), [salons, onlyNew]);
  const groups = useMemo(() => {
    const m = new Map();
    list.forEach((p) => { const k = monthKey(p); if (!m.has(k)) m.set(k, []); m.get(k).push(p); });
    return [...m.entries()];
  }, [list]);

  return (
    <Screen>
      <Seo title="Coiffeuses inscrites" noindex />
      <Text role="heading" aria-level={1} style={{ color: t.ink, fontSize: 30, fontWeight: "900" }}>Coiffeuses inscrites</Text>

      {salons === null ? <Loading /> : (
        <>
          <Row gap={12}>
            <Card style={{ flexGrow: 1, flexBasis: 160 }}>
              <Text style={{ color: t.ink, fontSize: 34, fontWeight: "900" }}>{salons.length}</Text>
              <Muted>salons et coiffeuses au total</Muted>
            </Card>
            <Card style={{ flexGrow: 1, flexBasis: 160 }} highlight>
              <Text style={{ color: t.accent, fontSize: 34, fontWeight: "900" }}>{nNew}</Text>
              <Muted>nouvelles ces {NEW_DAYS} derniers jours</Muted>
            </Card>
          </Row>

          <Row>
            <Chip label={`Toutes (${salons.length})`} active={!onlyNew} onPress={() => setOnlyNew(false)} />
            <Chip label={`Nouvelles (${nNew})`} active={onlyNew} onPress={() => setOnlyNew(true)} />
          </Row>

          {!list.length ? (
            <Empty title={onlyNew ? "Pas de nouvelle inscrite ce mois-ci" : "Aucune coiffeuse pour l'instant"} text="Les coiffeuses qui s'inscrivent apparaissent ici avec leur date d'adhésion." />
          ) : groups.map(([month, items]) => (
            <View key={month} style={{ gap: 10 }}>
              <Text role="heading" aria-level={2} style={{ color: t.muted, fontWeight: "800", fontSize: 13, letterSpacing: 1, textTransform: "uppercase" }}>
                {month} · {items.length} {items.length > 1 ? "adhésions" : "adhésion"}
              </Text>
              {items.map((p) => (
                <Card key={p.id} onPress={() => router.push(`/salon/${p.id}`)}>
                  <Row wrap={false} gap={12}>
                    <Avatar name={p.name} size={44} />
                    <View style={{ flex: 1, gap: 2 }}>
                      <Row gap={6}>
                        <Body style={{ fontWeight: "800", fontSize: 16 }}>{p.name}</Body>
                        {isNewSalon(p) ? (
                          <View style={{ backgroundColor: t.accent, paddingHorizontal: 8, paddingVertical: 2, borderRadius: R.pill }}>
                            <Text style={{ color: t.accentInk, fontSize: 11, fontWeight: "800" }}>Nouvelle</Text>
                          </View>
                        ) : null}
                      </Row>
                      <Muted>{[p.area, p.city].filter(Boolean).join(" · ")}{p.mode ? ` · ${MODE_LABEL[p.mode] || ""}` : ""}</Muted>
                      <Text style={{ color: t.ink, fontSize: 13, fontWeight: "600" }}>{joinLabel(p)}</Text>
                    </View>
                  </Row>
                </Card>
              ))}
            </View>
          ))}
        </>
      )}
    </Screen>
  );
}
