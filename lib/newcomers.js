// Nouvelles inscrites : une coiffeuse est « nouvelle » pendant 30 jours après son inscription
// (colonne salons.created_at, remplie automatiquement par Supabase).
export const NEW_DAYS = 30;

export function joinedAt(p) {
  return p?.created_at ? new Date(p.created_at) : null;
}

export function isNewSalon(p, now = Date.now()) {
  const d = joinedAt(p);
  return !!d && now - d.getTime() < NEW_DAYS * 86400000;
}

// « 27 décembre 2026 »
export function joinDate(p) {
  const d = joinedAt(p);
  return d ? d.toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" }) : "";
}

// « Inscrite le 27 décembre 2026 » (ou « Ajoutée par l'équipe… » pour un salon importé sans compte)
export function joinLabel(p) {
  const d = joinDate(p);
  if (!d) return "";
  return p.owner_id ? `Inscrite le ${d}` : `Ajoutée par Kitoko le ${d}`;
}

export function byNewest(a, b) {
  return (joinedAt(b)?.getTime() || 0) - (joinedAt(a)?.getTime() || 0);
}
