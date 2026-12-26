# Génère les visuels publicitaires (Facebook, Instagram, TikTok) à partir des photos du site.
# Usage : python3 scripts/ad-visuals.py   → fichiers dans marketing/
import os, subprocess, shutil, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda n: os.path.join(ROOT, "assets", "photos", n)
OUT = os.path.join(ROOT, "marketing")
os.makedirs(OUT, exist_ok=True)
FONT = "/usr/share/fonts/opentype/inter/"
def f(w, s): return ImageFont.truetype(FONT + {"black": "Inter-Black.otf", "bold": "Inter-Bold.otf", "semi": "Inter-SemiBold.otf", "xb": "Inter-ExtraBold.otf"}[w], s)

BORDEAUX, BORDEAUX2, GOLD, CREAM = (122, 30, 72), (74, 15, 43), (232, 181, 58), (250, 244, 240)
PHOTOS = ["femme-fulani-braids.jpg", "femme-box-braids.jpg", "femme-cornrows.jpg", "femme-twists.jpg",
          "femme-tresses-dorees.jpg", "femme-boho-braids.jpg", "femme-passion-twists.jpg", "femme-bob-braids.jpg", "femme-chignon-tresse.jpg"]
LOGO = Image.open(os.path.join(ROOT, "assets", "logo.png")).convert("RGBA")

def cover(img, w, h):
    r = max(w / img.width, h / img.height)
    im = img.resize((math.ceil(img.width * r), math.ceil(img.height * r)), Image.LANCZOS)
    x, y = (im.width - w) // 2, max(0, int((im.height - h) * 0.25))
    return im.crop((x, y, x + w, y + h))

def grid(names, cols, rows, w, h, gap=8):
    canvas = Image.new("RGB", (w, h), BORDEAUX2)
    tw, th = (w - gap * (cols - 1)) // cols, (h - gap * (rows - 1)) // rows
    for i, n in enumerate(names[: cols * rows]):
        im = cover(Image.open(P(n)).convert("RGB"), tw, th)
        canvas.paste(im, ((i % cols) * (tw + gap), (i // cols) * (th + gap)))
    return canvas

def gradient(w, h, c1, c2):
    g = Image.new("RGB", (w, h), c1); d = ImageDraw.Draw(g)
    for y in range(h):
        t = y / max(1, h - 1); d.line([(0, y), (w, y)], fill=tuple(int(c1[k] + (c2[k] - c1[k]) * t) for k in range(3)))
    return g

def wrap(d, text, font, maxw):
    words, lines, cur = text.split(), [], ""
    for wd in words:
        t = (cur + " " + wd).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = wd
    lines.append(cur); return lines

def pill(d, x, y, text, font, bg, fg, padx=34, pady=20):
    tw = d.textlength(text, font=font); bb = font.getbbox("Ag"); th = bb[3] - bb[1]
    d.rounded_rectangle((x, y, x + tw + 2 * padx, y + th + 2 * pady), radius=(th + 2 * pady) // 2, fill=bg)
    d.text((x + padx, y + pady - bb[1]), text, font=font, fill=fg)
    return x + tw + 2 * padx, y + th + 2 * pady

def brand(im, x, y, size=64, color=(255, 255, 255)):
    lg = LOGO.resize((size, size), Image.LANCZOS); im.paste(lg, (x, y), lg)
    ImageDraw.Draw(im).text((x + size + 16, y + size * 0.12), "KITOKO", font=f("black", int(size * 0.62)), fill=color)

def panel(im, top, h, eyebrow, title, sub, cta, w=1080, pad=70):
    band = gradient(w, h, BORDEAUX, BORDEAUX2); im.paste(band, (0, top))
    d = ImageDraw.Draw(im)
    y = top + 56
    brand(im, pad, y, 60); y += 100
    d.text((pad, y), eyebrow.upper(), font=f("bold", 30), fill=GOLD); y += 56
    ft = f("black", 74)
    for line in wrap(d, title, ft, w - 2 * pad):
        d.text((pad, y), line, font=ft, fill=(255, 255, 255)); y += 84
    y += 14
    d.text((pad, y), sub, font=f("semi", 34), fill=(245, 225, 235)); y += 70
    pill(d, pad, y, cta, f("xb", 36), GOLD, (40, 14, 26))

def feed(name, photos, eyebrow, title, sub, cta):
    W, H = 1080, 1350
    im = Image.new("RGB", (W, H), CREAM)
    im.paste(grid(photos, 3, 2, W, 700), (0, 0))
    panel(im, 700, 650, eyebrow, title, sub, cta)
    im.save(os.path.join(OUT, name), quality=92); print("✓", name)

def story(name, photos, eyebrow, title, sub, cta):
    # 9:16 : texte dans la zone haute (TikTok/Reels cachent le bas et le côté droit)
    W, H = 1080, 1920
    im = Image.new("RGB", (W, H), BORDEAUX2)
    im.paste(grid(photos, 3, 3, W, 1180), (0, 740))
    panel(im, 0, 740, eyebrow, title, sub, cta)
    im.save(os.path.join(OUT, name), quality=92); print("✓", name)

def video(name, photos, lines, cta, seconds_per=1.6):
    # Diaporama 9:16 de ~15 s pour TikTok / Reels : photos en mouvement lent + phrases
    W, H, FPS = 1080, 1920, 30
    tmp = os.path.join(OUT, "_frames"); shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    n = 0
    seq = [(photos[i % len(photos)], lines[i] if i < len(lines) else None) for i in range(max(len(photos), len(lines)))]
    for idx, (ph, txt) in enumerate(seq):
        base = Image.open(P(ph)).convert("RGB")
        big = cover(base, int(W * 1.12), int(H * 1.12))
        frames = int(seconds_per * FPS)
        for k in range(frames):
            t = k / frames
            z = 1.0 + 0.06 * t
            cw, ch = int(W * 1.12 / z), int(H * 1.12 / z)
            x = int((big.width - cw) * (0.5 + 0.2 * (t - 0.5) * (1 if idx % 2 else -1))); y = int((big.height - ch) * 0.4)
            fr = big.crop((x, y, x + cw, y + ch)).resize((W, H), Image.LANCZOS)
            ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
            for yy in range(0, 900):
                od.line([(0, yy), (W, yy)], fill=(40, 8, 24, int(200 * (1 - yy / 900))))
            fr = Image.alpha_composite(fr.convert("RGBA"), ov)
            d = ImageDraw.Draw(fr)
            brand(fr, 70, 140, 62)
            if txt:
                a = min(1, t * 4)
                ft = f("black", 80); yy = 290
                for line in wrap(d, txt, ft, W - 200):
                    d.text((70, yy + int((1 - a) * 30)), line, font=ft, fill=(255, 255, 255, int(255 * a))); yy += 92
            fr.convert("RGB").save(os.path.join(tmp, f"{n:05d}.jpg"), quality=90); n += 1
    # carte de fin
    end = gradient(W, H, BORDEAUX, BORDEAUX2); d = ImageDraw.Draw(end)
    brand(end, 70, 160, 80)
    yy = 380
    for line in wrap(d, cta[0], f("black", 88), W - 160):
        d.text((70, yy), line, font=f("black", 88), fill=(255, 255, 255)); yy += 100
    d.text((70, yy + 20), cta[1], font=f("semi", 40), fill=(245, 225, 235))
    pill(d, 70, yy + 110, "kitoko-afro.be/devenir-pro", f("xb", 44), GOLD, (40, 14, 26))
    for k in range(int(3 * FPS)):
        end.save(os.path.join(tmp, f"{n:05d}.jpg"), quality=90); n += 1
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", str(FPS), "-i", os.path.join(tmp, "%05d.jpg"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", os.path.join(OUT, name)], check=True)
    shutil.rmtree(tmp); print("✓", name)

C = dict(eyebrow="Coiffeuses afro · Belgique", title="Reçois plus de clientes pour tes tresses",
         sub="Gratuit · Sans commission · 67 villes", cta="Inscris-toi sur kitoko-afro.be")
B = dict(eyebrow="Vendeuses de mèches", title="Vends tes mèches à toute la Belgique",
         sub="Boutique gratuite · Livraison au salon", cta="Ouvre ta boutique gratuitement")
feed("facebook-coiffeuses-1080x1350.jpg", PHOTOS[:6], **C)
feed("facebook-boutiques-1080x1350.jpg", PHOTOS[3:9], **B)
story("story-coiffeuses-1080x1920.jpg", PHOTOS, **C)
story("story-boutiques-1080x1920.jpg", PHOTOS[::-1], **B)
video("tiktok-coiffeuses-15s.mp4", PHOTOS[:6],
      ["Tu fais des tresses ?", "Box braids, knotless, locks…", "Les clientes te cherchent", "Réservations en ligne", "Gratuit, 0 % de commission", "Inscris-toi en 3 minutes"],
      ("Reçois plus de clientes", "Gratuit · Sans commission · 67 villes"))
