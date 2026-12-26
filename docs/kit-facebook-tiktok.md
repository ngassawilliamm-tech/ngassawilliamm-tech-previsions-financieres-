# Kit publicité Facebook, Instagram et TikTok – Recruter coiffeuses et boutiques

**Objectif.** Faire inscrire des coiffeuses afro, des salons et des vendeuses de mèches sur Kitoko.

**Page d'arrivée des publicités :** https://www.kitoko-afro.be/devenir-pro

**Visuels prêts à l'emploi**, dans le dossier `marketing/` du projet :

| Fichier | Où l'utiliser |
|---|---|
| `facebook-coiffeuses-1080x1350.jpg` | Fil d'actualité Facebook et Instagram (coiffeuses) |
| `facebook-boutiques-1080x1350.jpg` | Fil d'actualité Facebook et Instagram (mèches) |
| `story-coiffeuses-1080x1920.jpg` | Stories et Reels Instagram/Facebook (coiffeuses) |
| `story-boutiques-1080x1920.jpg` | Stories et Reels (mèches) |
| `tiktok-coiffeuses-15s.mp4` | TikTok, Reels et Stories : vidéo de 13 s, sans musique. Ajoutez une musique depuis la bibliothèque commerciale de TikTok ou de Meta. |

Pour refaire les visuels (autres photos, autres textes), lancez : `python3 scripts/ad-visuals.py`.

---

## A. Facebook et Instagram (Meta)

### 1. Préparer le compte (une seule fois)

1. Allez sur **business.facebook.com**, puis créez un **portefeuille Business** au nom de « Kitoko ».
2. Ajoutez-y votre **page Facebook « Kitoko Afro »**. Reliez aussi votre compte Instagram si vous en avez un.
3. Allez dans **Gestionnaire d'événements → Connecter des sources de données → Web → Pixel Meta**.
   - Nom : « Kitoko site » ; site : `kitoko-afro.be`.
   - Choisissez **« Installer le code manuellement »**, puis **copiez le numéro du pixel** (15 à 16 chiffres).
4. **Envoyez-moi ce numéro.** Je le place dans le site, vous reconstruisez (`npm run build:web`) et vous publiez sur Netlify.
   Le site enverra alors automatiquement à Facebook :
   - **PageView** pour chaque visite ;
   - **CompleteRegistration** quand quelqu'un crée un compte ;
   - **Lead** quand une coiffeuse enregistre sa fiche ou qu'une vendeuse ouvre sa boutique.
5. Dans **Paramètres du portefeuille → Sécurité de la marque → Domaines**, ajoutez `kitoko-afro.be` et validez-le.
   Choisissez la méthode « Enregistrement TXT DNS » et ajoutez la ligne TXT chez OVH, dans la Zone DNS, comme pour Google.

### 2. Créer la campagne

Allez dans **Gestionnaire de publicités → + Créer**.

| Réglage | Valeur |
|---|---|
| Objectif | **Prospects**. Tant que le pixel n'est pas installé : **Trafic**. |
| Lieu de conversion | Site web, événement **CompleteRegistration** |
| Budget | **7 € par jour**, au niveau de la campagne |
| Lieu | **Belgique**. Ou, pour commencer : Bruxelles + 40 km, Liège, Anvers, Charleroi, Namur, Gand. |
| Âge | 20 – 50 ans |
| Langue | Français |
| Ciblage détaillé (centres d'intérêt) | Tresses africaines (Box braids), Coiffure afro, Coiffeur, Salon de coiffure, Extensions de cheveux, Perruque, Entrepreneuriat, Travailleur indépendant |
| Placements | **Advantage+** (automatique) |
| Identité | Page Facebook Kitoko Afro et compte Instagram |

> Meta propose souvent l'audience « Advantage+ ». Gardez vos centres d'intérêt comme **suggestions** : Meta trouvera de lui-même les bonnes personnes une fois les premières inscriptions arrivées.

### 3. Les publicités : 2 publicités dans le même ensemble

**Publicité 1 – Coiffeuses**
- Visuels : `facebook-coiffeuses-1080x1350.jpg` pour le fil, `story-coiffeuses-1080x1920.jpg` pour les Stories et Reels. Ou la vidéo `tiktok-coiffeuses-15s.mp4`.
- **Texte principal** (proposez-en 3, Meta testera) :
  1. `Tu fais des tresses ? 💇🏾‍♀️ Box braids, knotless, cornrows, locks… Des clientes de toute la Belgique cherchent leur coiffeuse sur Kitoko. Crée ta fiche gratuite en 3 minutes : 0 % de commission, réservations en ligne, avis clients.`
  2. `Coiffeuse afro en salon ou à domicile ? Kitoko t'apporte des clientes : ta fiche apparaît dans 67 villes belges et les clientes réservent directement. 100 % gratuit, sans abonnement. 👉 Inscris-toi maintenant.`
  3. `Remplis ton agenda pendant les fêtes 🎄 Inscris ton salon ou ton profil de tresseuse sur Kitoko : gratuit, sans commission, et visible sur Google.`
- **Titre** : `Reçois plus de clientes, gratuitement`
- **Description** : `Gratuit · Sans commission · 67 villes`
- **Bouton** : **S'inscrire**
- **URL** : `https://www.kitoko-afro.be/devenir-pro?utm_source=facebook&utm_medium=paid&utm_campaign=recrutement`

**Publicité 2 – Vendeuses de mèches**
- Visuels : `facebook-boutiques-1080x1350.jpg` et `story-boutiques-1080x1920.jpg`
- **Texte principal** :
  1. `Tu vends des mèches ? 🛍️ X-pression, Kanekalon, afro kinky… Ouvre ta boutique gratuite sur Kitoko : les clientes qui réservent leurs tresses commandent chez toi et se font livrer au salon.`
  2. `Boutique de mèches en ligne, gratuite et sans commission. Ajoute tes produits, fixe tes prix, reçois les commandes de toute la Belgique. 👉 Ouvre ta boutique en 5 minutes.`
- **Titre** : `Vends tes mèches à toute la Belgique`
- **Bouton** : **En savoir plus**
- **URL** : même adresse, en terminant par `utm_campaign=boutiques`

---

## B. TikTok

### 1. Préparer le compte

1. Allez sur **ads.tiktok.com** et créez un compte publicitaire : pays **Belgique**, devise **EUR**, fuseau horaire **Bruxelles**.
2. Ouvrez **Outils → Événements → Événements Web → Configurer → Pixel TikTok → Installer le code manuellement**.
   **Copiez l'identifiant du pixel** : des lettres majuscules et des chiffres, comme `CABC123…`.
3. **Envoyez-moi cet identifiant.** Je le place dans le site, vous reconstruisez et vous publiez.
   Le site enverra **CompleteRegistration** (compte créé) et **SubmitForm** (fiche ou boutique enregistrée).

### 2. Créer la campagne

| Réglage | Valeur |
|---|---|
| Objectif | **Conversions sur le site web**, événement CompleteRegistration. Tant que le pixel n'est pas installé : **Trafic**. |
| Budget | **20 € par jour** : c'est le minimum de TikTok par groupe d'annonces. Testez 5 à 7 jours, puis arrêtez ou continuez selon les résultats. |
| Lieu | Belgique |
| Âge | 18 – 44 ans |
| Langue | Français |
| Centres d'intérêt | Beauté et soins personnels → Soins des cheveux ; Mode ; Petites entreprises |
| Comportements | A interagi avec des vidéos de **coiffure** et de **beauté** au cours des 15 derniers jours |
| Placement | TikTok uniquement |

### 3. La publicité

- **Vidéo** : `tiktok-coiffeuses-15s.mp4`. Ajoutez une musique tendance depuis la **bibliothèque commerciale** de TikTok, sinon la publicité risque d'être refusée.
- **Texte** (100 caractères maximum) : `Tu fais des tresses ? Reçois des clientes gratuitement sur Kitoko 💇🏾‍♀️ 0 % commission`
- **Bouton** : **S'inscrire**
- **URL** : `https://www.kitoko-afro.be/devenir-pro?utm_source=tiktok&utm_medium=paid&utm_campaign=recrutement`

> **Ce qui marche le mieux sur TikTok** : une **vraie** vidéo filmée au téléphone. Par exemple, une coiffeuse qui tresse et dit en 10 secondes « Je reçois mes clientes grâce à Kitoko, c'est gratuit ». Publiez-la sur votre compte TikTok, puis faites-en une publicité avec **Spark Ads**. Ces vidéos coûtent souvent 2 à 3 fois moins cher par inscription.

---

## C. Suivi

| Quand | Quoi regarder |
|---|---|
| Après 3 jours | Le **taux de clics** doit dépasser 1 %. En dessous, changez de visuel ou de texte. |
| Après 7 jours | Le **coût par inscription** : 3 à 8 €, c'est bien. Au-delà de 15 €, il faut changer de visuel ou d'audience. |
| Chaque semaine | Coupez la publicité la moins bonne et doublez le budget de la meilleure. |

## D. Bandeau cookies (RGPD) – en place

Le site demande l'accord des visiteurs (« Accepter » / « Refuser ») **avant** de charger les pixels Facebook et TikTok et la balise Google Ads. Si le visiteur refuse, rien n'est chargé.

- Le bandeau n'apparaît **que lorsqu'au moins un identifiant de pixel est rempli** : sans outil de mesure, il n'y a rien à demander.
- La page **www.kitoko-afro.be/cookies** explique ce qui est enregistré.
- Le lien « Gérer mes cookies », en bas de l'accueil, permet de changer d'avis.

Les visiteurs qui refusent ne sont pas comptés : les chiffres des pixels seront donc un peu en dessous de la réalité. C'est normal.
