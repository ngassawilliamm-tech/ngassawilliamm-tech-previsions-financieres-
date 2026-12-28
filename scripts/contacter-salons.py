# Page marketing/contacter-salons.html : un bouton WhatsApp (message déjà écrit) par salon importé.
# Usage : python3 scripts/contacter-salons.py
import re, urllib.parse, html, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(ROOT, "supabase", "seed.sql"), encoding="utf-8").read()
rows = re.findall(r"\n  \('((?:[^']|'')*)', '(\w[\w-]*)', '((?:[^']|'')*)', (null|'(?:[^']|'')*'), (null|'(?:[^']|'')*'), '[^']*', (null|'(?:[^']|'')*'), (true|false), (null|'(?:[^']|'')*'), (null|'(?:[^']|'')*')", s)

def msg(name):
    return (f"Bonjour {name} 😊\n\n"
            "Toute l'équipe Kitoko vous souhaite de joyeuses fêtes et une belle année 2027 ! 🎄✨\n\n"
            "Kitoko est la nouvelle app pour trouver et réserver sa coiffeuse afro en Belgique. Votre salon y apparaît déjà, à partir de votre fiche Google publique.\n\n"
            "Créez votre espace gratuitement (0 % de commission) pour recevoir des réservations, compléter votre fiche et être visible sur Google :\n"
            "👉 https://www.kitoko-afro.be/devenir-pro\n\n"
            "Si vous préférez ne pas figurer sur Kitoko, répondez simplement « retirer » et nous supprimons votre fiche.\n\n"
            "Belles fêtes ! William – Kitoko")

items = []
for r in rows:
    name = r[0].replace("''", "'"); city = r[2]
    phone = r[5].strip("'") if r[5] != "null" else None
    ig = r[7].strip("'") if r[7] != "null" else None
    web = r[8].strip("'") if r[8] != "null" else None
    digits = re.sub(r"\D", "", phone) if phone else None
    mobile = bool(digits) and len(digits) == 11 and digits.startswith("324")  # portable belge : +32 4xx xx xx xx
    items.append((name, city, phone, digits, mobile, ig, web))
items.sort(key=lambda x: (not x[4], x[1], x[0]))

out = []
for name, city, phone, digits, mobile, ig, web in items:
    acts = []
    if mobile: acts.append(f'<a class="wa" target="_blank" href="https://wa.me/{digits}?text={urllib.parse.quote(msg(name))}">WhatsApp</a>')
    if phone: acts.append(f'<a class="tel" href="tel:+{digits}">Appeler</a>')
    if ig: acts.append(f'<a class="ig" target="_blank" href="https://instagram.com/{ig.lstrip("@")}">Instagram</a>')
    if web: acts.append(f'<a class="web" target="_blank" href="{html.escape(web)}">Site</a>')
    note = "" if mobile or not phone else " (fixe : appeler)"
    out.append(f'<tr><td><label><input type="checkbox"> <b>{html.escape(name)}</b></label><br><small>{html.escape(city)} · {html.escape(phone or "pas de téléphone")}{note}</small></td><td>{" ".join(acts) or "—"}</td></tr>')

nwa = sum(1 for i in items if i[4]); nfix = sum(1 for i in items if i[2] and not i[4])
generic = html.escape(msg("{nom du salon}")).replace("\n", "<br>")
page = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kitoko – contacter les salons</title>
<style>body{{font-family:system-ui,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;color:#211}}h1{{color:#7A1E48}}table{{width:100%;border-collapse:collapse}}td{{padding:10px 6px;border-bottom:1px solid #eee;vertical-align:middle}}a{{display:inline-block;margin:3px;padding:8px 12px;border-radius:99px;text-decoration:none;font-weight:700;font-size:14px}}.wa{{background:#25D366;color:#fff}}.tel{{background:#eee;color:#211}}.ig{{background:#E1306C;color:#fff}}.web{{background:#7A1E48;color:#fff}}.box{{background:#faf4f0;border-radius:12px;padding:14px;font-size:14px}}</style>
<h1>Contacter les salons importés</h1>
<p>{nwa} salons joignables sur WhatsApp, {nfix} par téléphone fixe. Un clic sur <b>WhatsApp</b> ouvre la conversation avec le message déjà écrit : vérifiez-le, puis envoyez. Cochez la case une fois le salon contacté.</p>
<table>{"".join(out)}</table>
<h2>Le message (pour Instagram, Facebook ou un appel)</h2><div class="box">{generic}</div>
</html>'''
open(os.path.join(ROOT, "marketing", "contacter-salons.html"), "w", encoding="utf-8").write(page)
print(f"{nwa} WhatsApp, {nfix} fixes, {sum(1 for i in items if not i[2])} sans téléphone")
