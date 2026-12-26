# Kit Google Ads – Recruter des coiffeuses et des boutiques sur Kitoko

**Objectif.** Faire venir des coiffeuses afro, des salons et des vendeuses de mèches sur Kitoko, pour qu'elles **créent leur compte, puis leur fiche ou leur boutique**.

**Page d'arrivée des annonces :** https://www.kitoko-afro.be/devenir-pro

---

## 1. Créer le compte (15 minutes)

1. Allez sur **ads.google.com** et connectez-vous avec votre compte Google, celui de Search Console.
2. Quand Google propose une campagne guidée (« mode Intelligent »), cliquez en bas sur **« Passer au mode Expert »**.
   Le mode Intelligent ne permet pas de choisir les mots-clés.
3. Choisissez **« Créer un compte sans campagne »**.
4. Réglez le pays sur **Belgique**, le fuseau horaire sur **Bruxelles** et la devise sur **Euro (EUR)**.
   La devise ne pourra plus être changée ensuite.
5. Ajoutez un moyen de paiement. Google facture seulement les clics.

## 2. Suivre les inscriptions (conversions)

Sans cette étape, Google ne sait pas quelles annonces amènent des inscriptions, et votre argent est moins bien utilisé.

1. Dans Google Ads, ouvrez **Objectifs → Conversions → + Nouvelle action de conversion → Site web**.
2. Saisissez `kitoko-afro.be`, puis choisissez **« Créer manuellement des actions de conversion »**.
3. Créez **3 actions**, toutes avec la catégorie **« Inscription »**, la valeur **« Ne pas utiliser de valeur »** et le comptage **« Une »** :

   | Nom de l'action                | Quand elle compte                                 |
   |--------------------------------|---------------------------------------------------|
   | Kitoko – Compte créé           | quelqu'un crée un compte                          |
   | Kitoko – Fiche coiffeuse       | une coiffeuse ou un salon enregistre sa fiche     |
   | Kitoko – Boutique ouverte      | une vendeuse ouvre sa boutique de mèches          |

4. Pour la mise en place, choisissez **« Utiliser Google Tag Manager »** ou **« Installer la balise vous-même »**. Google affiche alors :
   - un **identifiant** du type `AW-123456789`. Il est le même pour les 3 actions ;
   - une **étiquette** par action, du type `AbCdEfGhIjk`. Elle apparaît dans `send_to: 'AW-123456789/AbCdEfGhIjk'`.
5. **Envoyez-moi l'identifiant et les 3 étiquettes.** Je les placerai dans `lib/seo-pages.json`, dans la rubrique `ads`.
   Il vous restera à reconstruire le site (`npm run build:web`) et à le publier sur Netlify.

   Le site est déjà prêt : la balise Google n'est ajoutée que lorsque l'identifiant est renseigné, et chaque inscription est envoyée automatiquement à Google.

## 3. La campagne

| Réglage | Valeur |
|---|---|
| Type | **Réseau de Recherche**. Décochez « Réseau Display » et « Partenaires du Réseau de Recherche ». |
| Objectif | Prospects (inscriptions) |
| Zone | **Belgique**, option « Présence : personnes situées dans vos zones ciblées » |
| Langue | Français. Ajoutez Néerlandais plus tard si vous traduisez la page. |
| Budget | **7 € par jour** pour commencer, soit environ 210 € par mois |
| Enchères | Les 2 premières semaines : **« Maximiser les clics »**, avec un CPC maximum de **0,80 €**. Après **15 inscriptions** : passez à **« Maximiser les conversions »**. |
| Horaires | Tous les jours, de 8 h à 22 h |
| URL finale | `https://www.kitoko-afro.be/devenir-pro` |

### Groupe d'annonces 1 – Coiffeuses et salons

**Mots-clés.** Copiez-les tels quels : les guillemets font une **expression exacte** et les crochets un **mot-clé exact**.
```
"trouver des clientes coiffure"
"plus de clientes coiffeuse"
"comment avoir des clientes coiffure"
"coiffeuse afro indépendante"
"tresseuse indépendante"
"coiffeuse à domicile clientes"
"application rendez-vous coiffeuse"
"réservation en ligne salon de coiffure gratuit"
"agenda en ligne coiffeuse"
"inscrire mon salon de coiffure"
"référencer mon salon de coiffure"
"publicité salon de coiffure"
"salon de coiffure afro bruxelles"
[logiciel réservation coiffure gratuit]
[prise de rendez-vous coiffure en ligne]
```

**Titres** (15 titres, 30 caractères maximum chacun, longueurs vérifiées) :
```
Coiffeuse afro ? Inscris-toi
Plus de clientes en tresses
Fiche gratuite, 0 % commission
Réservations en ligne offertes
En salon ou à domicile
Box braids, knotless, locks
Visible dans 67 villes belges
Remplis ton agenda avec Kitoko
Inscription en 3 minutes
Kitoko – Beauté afro Belgique
Tresseuse indépendante ?
Bruxelles, Liège, Anvers…
Les clientes te trouvent
Avis clients et réservations
Gratuit et sans engagement
```

**Descriptions** (90 caractères maximum chacune) :
```
Crée ta fiche gratuite : les clientes de ta ville réservent leurs tresses en ligne.
Sans commission ni abonnement. En salon, à domicile ou chez toi. En ligne en 3 minutes.
Box braids, knotless, cornrows, locks : sois visible sur Google dans 67 villes belges.
Tu valides les rendez-vous en un clic et tu reçois des avis. Rejoins Kitoko aujourd'hui.
```

### Groupe d'annonces 2 – Vendeuses de mèches

**Mots-clés :**
```
"vendre des mèches"
"vendre mèches tresses"
"vendre des mèches en ligne"
"boutique de mèches"
"vendre produits cheveux afro"
"vendre perruques en ligne"
"boutique cosmétique afro en ligne"
[vendre mèches belgique]
```

**Titres :**
```
Vends tes mèches en ligne
Boutique de mèches gratuite
Mèches livrées au salon
0 € d'abonnement, 0 commission
X-pression, Kanekalon, kinky
Clientes partout en Belgique
Ouvre ta boutique en 5 min
Kitoko – Beauté afro Belgique
Vendeuse de mèches ?
Plus de commandes de mèches
Gratuit et sans engagement
Commandes reçues en direct
```

**Descriptions :**
```
Ajoute tes mèches, fixe tes prix : les clientes commandent et se font livrer au salon.
Boutique gratuite, sans commission. Vends tes mèches dans toute la Belgique.
X-pression, Kanekalon, afro kinky : touche les clientes qui réservent leurs tresses.
Ouvre ta boutique en 5 minutes et reçois tes commandes directement sur Kitoko.
```

### Mots-clés à exclure (« mots-clés à exclure » de la campagne)

Ils évitent de payer pour des personnes qui cherchent un emploi, une formation ou un tutoriel.
```
emploi
offre d'emploi
job
recrutement
salaire
formation
école
diplôme
cap coiffure
stage
tuto
tutoriel
comment faire
vidéo
youtube
pdf
modèle
photos
```

### Éléments à ajouter (« Composants »)

- **Liens annexes :**
  - « Inscrire mon salon » → `/pro/salon`
  - « Ouvrir ma boutique » → `/pro/boutique`
  - « Voir les coiffeuses » → `/coiffeuses`
  - « Questions fréquentes » → `/devenir-pro`
- **Accroches :** « 100 % gratuit », « Sans commission », « 67 villes », « En ligne en 3 min »
- **Extraits de site :**
  - Type « Services » : Box braids, Knotless, Cornrows, Locks, Twists, Tissage
- **Logo :** `assets/logo.png` ; **Nom de l'entreprise :** Kitoko

---

## 4. Suivi : les 4 premières semaines

| Quand | Quoi faire |
|---|---|
| Chaque jour, la 1ʳᵉ semaine | **Mots-clés → Termes de recherche** : ajoutez aux exclusions toute recherche hors sujet (emploi, clientes qui cherchent une coiffeuse…). |
| Après 1 semaine | Mettez en pause les mots-clés qui ont plus de 30 clics et 0 inscription. |
| Après 15 inscriptions | Enchères → **Maximiser les conversions**. |
| Chaque mois | Coût par inscription : à 5 € ou moins, c'est très bien ; au-delà de 15 €, il faut revoir les mots-clés. |

## 5. Conseil honnête

Les coiffeuses tapent rarement « trouver des clientes » dans Google. Il y a donc **peu de recherches** pour ce type de campagne. Elle restera petite, mais les personnes qui arrivent sont très intéressées.

Pour toucher **beaucoup** de tresseuses, les **publicités Facebook et Instagram** marchent souvent mieux. Elles permettent de cibler les personnes de Belgique qui s'intéressent aux tresses africaines, à la coiffure afro ou à l'entrepreneuriat, avec des photos de coiffures. La même page `/devenir-pro` sert de page d'arrivée, et le suivi des inscriptions fonctionnera aussi.

Pour **faire venir des clientes**, une deuxième campagne Google avec des mots-clés comme « box braids Bruxelles » ou « coiffeuse afro Liège », envoyant vers vos pages villes, marche très bien. On peut la préparer quand assez de salons sont inscrits.
