# Site web SaytuMbay

Site vitrine de **SaytuMbay**, des solutions IoT pour l'agriculture, basé à Dakar au Sénégal.

| | |
|---|---|
| **En ligne** | https://saytumbay.com · https://www.saytumbay.com · https://saytumbay-site.vercel.app |
| **Code** | GitHub `raptor12-sudo/page-soutenance-`, branche **`saytumbay-site`** (la branche `main` est la page de soutenance, ne pas y toucher) |
| **Hébergement** | Vercel, équipe « tidianesow's projects », projet **`saytumbay-site`** |
| **Domaine** | `saytumbay.com`, DNS chez Cloudflare |
| **Langues** | Français (par défaut), anglais, wolof |
| **Contact affiché** | contact@saytumbay.com · +221 77 088 94 08 · Dakar, Sénégal |

---

> Source des informations sur l'activité : le **pitch deck SaytuMbay** (AgriTech intégrée, de l'étude à la maintenance, revenus par projet, prototype ESP32 testé, équipe de trois).

## 1. Plan du site

Chaque page existe en 3 langues : `/fr/…`, `/en/…` et `/wo/…`. Une adresse sans langue, comme `saytumbay.com/projets`, redirige vers la langue du navigateur (français par défaut).

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/fr` | Hero (photo en cercle, orbite), bandeau défilant « Capter · Transmettre · Alerter · Prouver », signification « saytu + mbay », le problème (photo et relevés d'exemple), comment ça marche (section épinglée en 4 étapes), **services SaytuMbay** (6 étapes, de l'étude à la maintenance) suivis de la **solution AgriSens** (suivre, être alerté, irriguer, décider), pour qui (cartes empilées à la verticale, institutions agricoles en priorité), formulaire de contact |
| Solution | `/fr/solution` | Les 4 étapes, la **solution AgriSens** (4 bénéfices), les **services SaytuMbay** (de l'étude à la maintenance) et « Travailler ensemble » (prestation, vente, contrat, suivi). Pas de fiche technique : le site est une landing page |
| Terrain | `/fr/terrain` | Prototype testé sur le terrain, premier pilote en préparation, photos, actualités |
| Projets | `/fr/projets` | 3 solutions déployables en pilote (kit de stockage connecté, stockage d'oignons, irrigation connectée et solaire), et le bouton « Proposer un site pilote » |
| À propos | `/fr/a-propos` | Présentation, cofondateurs (Tidiane Sow, CEO · Ibrahima Fall, CTO · Abdou Aziz Kandji, CPO) et publication HAL `hal-05571878v1` (COC'2026, Université Iba Der Thiam de Thiès) |
| Contact | `/fr/contact` | Formulaire « Devenir partenaire » et partenaires (Africonnect+, et Tau Ndaw Yi, l'incubateur de l'UCAD où SaytuMbay est incubé) |
| Mentions légales | `/fr/mentions-legales` | Éditeur, hébergeur, propriété intellectuelle, données personnelles (loi n° 2008-12, CDP), cookies, droit sénégalais |
| Investisseurs | `/fr/investisseurs` | Page **cachée** : absente du menu et non référencée par Google, accessible seulement par lien direct |
| Erreur 404 | toute adresse inconnue | « Cette parcelle est introuvable », aux couleurs de la charte |

---

## 2. Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| **Un texte du site** (titres, paragraphes, boutons, menu), dans les 3 langues | `src/i18n/dictionaries.ts`, dans les blocs `fr`, `en` et `wo` |
| **Les mentions légales** | `src/i18n/legal.ts` (français et anglais ; le wolof affiche le français) |
| **Les photos, crédits, équipe, réseaux sociaux, e-mail, téléphone, adresse** | `src/lib/content.ts` |
| **Une photo** | Déposer le fichier dans `public/assets/photos/` (format `.webp`, 1100 px de large conseillé), puis mettre à jour le chemin dans `content.ts` ou `dictionaries.ts` |
| **Un logo** | `public/assets/logo/` |
| **Un logo de partenaire** | `public/assets/partenaires/`, puis `src/app/[locale]/contact/page.tsx` |
| **Les couleurs ou les polices** | `src/app/globals.css`, bloc `@theme` |
| **Le menu** (ordre, pages affichées) | `src/i18n/config.ts` (`navKeys`), et les libellés dans `dictionaries.ts` (`nav`) |
| **Le pied de page** | `src/components/Footer.tsx` |

> Les projets, les actualités et les publics sont des listes dans `dictionaries.ts` (`prL`, `news`, `forL`). Pour en ajouter un, ajoutez une entrée dans chacune des 3 langues.

---

## 3. Charte graphique appliquée

| Élément | Valeur | Nom dans le code |
|---|---|---|
| Vert forêt | `#0F5A44` | `foret` |
| Sable (fond) | `#F4EFE6` | `sable` |
| Nuit (texte) | `#0B2E24` | `nuit` |
| Orange signal | `#EF6A22` | `signal` |
| Pierre | `#D9D2C5` | `pierre` |
| Ardoise | `#5B6660` | `ardoise` |
| Vert « normal » | `#2E9E63` | `normal` |
| Rouge « critique » | `#C8371D` | `critique` |
| Titres et textes | Sora 400 / 600 / 700 | `font-sans` |
| Mesures et données | IBM Plex Mono 400 / 500 | `font-mono` |

Les motifs de la charte utilisés sur le site : le contour géant coupé par le bord, l'orbite inclinée à 16°, la pastille orange (le capteur) et le losange en puce.

---

## 4. Formulaire de contact

Le formulaire est présent en bas de l'accueil et sur la page Contact.

- **Champs** : profil (coopérative, agro-industrie…), nom, organisation, e-mail ou WhatsApp, message.
- **Envoi** : le site appelle `POST /api/contact` (`src/app/api/contact/route.ts`), qui vérifie les données et envoie un e-mail via **Resend**.
- **Protections** : un champ caché piège les robots, et chaque adresse IP est limitée à 5 envois par 10 minutes.
- **Si l'envoi automatique échoue** : le visiteur voit deux boutons, « Envoyer sur WhatsApp » et « Envoyer par e-mail », avec son message déjà rempli. Aucune demande n'est perdue.

**Variables à régler dans Vercel** (Settings → Environment Variables) :

| Variable | Rôle | Valeur actuelle |
|---|---|---|
| `RESEND_API_KEY` | Clé Resend pour envoyer les e-mails | renseignée (chiffrée) |
| `CONTACT_TO` | Adresse qui reçoit les demandes | `contact@saytumbay.com` |
| `CONTACT_FROM` | Expéditeur (domaine vérifié chez Resend) | à ajouter : `SaytuMbay Site <site@saytumbay.com>` |
| `CONTACT_WEBHOOK_URL` | Facultatif : envoi aussi vers Make, Zapier ou Google Sheets | vide |
| `NEXT_PUBLIC_SITE_URL` | Adresse du site (pour le référencement) | `https://saytumbay.com` |

> ⚠️ Pour que les e-mails arrivent sur contact@saytumbay.com, le domaine `saytumbay.com` doit être **vérifié dans Resend** (Domains → Add domain, puis ajout des enregistrements DNS chez Cloudflare). Ajoutez ensuite `CONTACT_FROM` et redéployez.

---

## 5. Animations

| Animation | Où | Fichier |
|---|---|---|
| Défilement fluide (Lenis) | Tout le site | `src/components/motion.tsx` |
| Apparition au scroll (montée, titres flous, images zoomées) | Tout le site | `src/components/motion.tsx` |
| Barre de progression orange sous le menu | Tout le site | `src/components/scrub.tsx` (`ScrollProgress`) |
| Animations pilotées par le défilement (parallaxe, rotation) : hero, orbites, photos | Accueil, Projets, Terrain | `src/components/scrub.tsx` (`Scrub`) |
| Section épinglée « Comment ça marche » | Accueil | `src/components/scrub.tsx` (`HowScrub`) |
| Cartes empilées à la verticale « Pour qui » | Accueil | `src/components/scrub.tsx` (`ForWhoStack`) |
| Photos qui suivent la souris | Tout le site | `src/components/motion.tsx` et `globals.css` (`.parallax`) |

Toutes les animations se coupent si le visiteur a activé « réduire les animations » sur son appareil.

---

## 6. Organisation des fichiers

```
site/
├── public/assets/            Images servies telles quelles
│   ├── logo/                 Logos SaytuMbay (webp) et icône d'application (png)
│   ├── photos/               Photos du site (webp)
│   └── partenaires/          Logos des partenaires
├── src/
│   ├── app/
│   │   ├── [locale]/         Une page par dossier, pour /fr, /en et /wo
│   │   │   ├── layout.tsx    Structure commune : en-tête, pied de page, polices, données Google
│   │   │   ├── page.tsx      Accueil
│   │   │   ├── solution/ terrain/ projets/ a-propos/ contact/
│   │   │   ├── investisseurs/       Page cachée
│   │   │   ├── mentions-legales/
│   │   │   ├── not-found.tsx        Page 404
│   │   │   ├── [...rest]/           Envoie toute adresse inconnue vers la 404
│   │   │   └── template.tsx         Transition entre les pages
│   │   ├── api/contact/route.ts     Réception du formulaire
│   │   ├── globals.css              Couleurs, polices, styles généraux
│   │   ├── sitemap.ts robots.ts manifest.ts   Référencement et application mobile
│   ├── components/
│   │   ├── Header.tsx Footer.tsx    En-tête (menu, langues, menu mobile) et pied de page
│   │   ├── ContactForm.tsx          Formulaire
│   │   ├── Photo.tsx                Image avec crédit et animation
│   │   ├── motion.tsx scrub.tsx     Animations
│   │   ├── ui.tsx icons.tsx Band.tsx    Boutons, titres de section, icônes, bandeau orange
│   │   └── home/                    Sections de l'accueil
│   ├── i18n/
│   │   ├── config.ts                Langues, adresses des pages, menu
│   │   ├── dictionaries.ts          Tous les textes (fr / en / wo)
│   │   └── legal.ts                 Mentions légales
│   ├── lib/
│   │   ├── content.ts               Photos, équipe, coordonnées, réseaux
│   │   ├── seo.ts                   Titres et descriptions pour Google
│   │   └── contact-schema.ts        Règles de validation du formulaire
│   └── proxy.ts                     Redirection vers la bonne langue
├── .env.example                     Modèle des variables d'environnement
└── package.json                     Dépendances et commandes
```

---

## 7. Technologies

- **Next.js 16** (React 19) : pages générées à l'avance, donc rapides et bien référencées.
- **TypeScript** : code vérifié.
- **Tailwind CSS 4** : mise en page aux couleurs de la charte.
- **Motion** et **Lenis** : animations et défilement fluide.
- **Zod** : vérification des données du formulaire.
- Polices **Sora** et **IBM Plex Mono** hébergées sur le site lui-même.
- Images converties automatiquement en AVIF ou WebP.
- **Référencement** : titres et descriptions par page, liens entre les 3 langues, plan du site (`/sitemap.xml`), `robots.txt` et fiche « Organisation » pour Google.

---

## 8. Travailler sur le site

```bash
npm install                 # installer (une seule fois)
cp .env.example .env.local  # puis remplir les variables
npm run dev                 # aperçu sur http://localhost:3000
npm run build               # vérifier la compilation
npm run lint && npm run typecheck   # vérifier le code
```

**Mettre en ligne** : poussez sur la branche `saytumbay-site`, puis lancez un déploiement de production du projet `saytumbay-site` dans Vercel.

> Pour que chaque push soit déployé **automatiquement**, installez l'application Vercel sur le compte GitHub `raptor12-sudo` : https://github.com/apps/vercel.

---

## 9. Reste à faire

- [ ] Vérifier le domaine `saytumbay.com` dans Resend, puis ajouter `CONTACT_FROM`.
- [ ] Installer l'application Vercel sur GitHub `raptor12-sudo`, pour le déploiement automatique.
- [ ] Ajouter le logo de Tau Ndaw Yi (affiché en texte pour l'instant).
- [ ] Remplacer les photos Unsplash par de vraies photos de terrain SaytuMbay.
- [ ] Faire valider par l'équipe la durée de conservation des données (3 ans).
- [ ] Faire relire les textes en wolof. Les nouveaux contenus de la page Solution (AgriSens, irrigation) sont encore en français dans la version wolof.
- [ ] Vérifier sur https://hal.science/hal-05571878v1 le titre et l'événement de la publication.
- [ ] Changer la clé Resend, qui a été partagée dans une conversation.
