# Site web SaytuMbay

Implémentation de la maquette **« SaytuMbay Site Web v3 »** (Claude Design) en site de production.

## Stack
- **Next.js 16** (App Router, React 19, Server Components) : 21 pages pré-générées en statique (7 pages × FR / EN / WO)
- **TypeScript** strict · **Tailwind CSS v4** (couleurs de la charte dans `src/app/globals.css`)
- **Motion** : apparitions (montée, titres flous, images zoom + recadrage), cascades, menu mobile, transitions de page, parallaxe souris. `prefers-reduced-motion` est respecté.
- **Zod** : validation du formulaire côté serveur
- Polices Sora + IBM Plex Mono **auto-hébergées** (@fontsource), images optimisées (AVIF/WebP via `next/image`)
- SEO : métadonnées par page, `hreflang`, sitemap, robots, manifest, données structurées Organization

## Démarrer
```bash
npm install
cp .env.example .env.local   # puis remplir
npm run dev                  # http://localhost:3000 → redirige vers /fr (ou /en selon le navigateur)
npm run build && npm start   # production
npm run lint && npm run typecheck
```

## Pages
| Route | Contenu |
|---|---|
| `/{fr,en,wo}` | Accueil : hero, étapes, saytu + mbay, problème, comment ça marche, pour qui |
| `/solution` · `/terrain` · `/projets` · `/a-propos` · `/contact` | Pages du menu |
| `/investisseurs` | Conservée mais **hors menu** et non indexée, comme demandé |

## Formulaire de contact
`POST /api/contact` : validation, pot de miel anti-robot, limite de 5 envois par 10 min et par IP. Configurez **au moins une** livraison :
- `CONTACT_WEBHOOK_URL` : reçoit le JSON (Make, Zapier, n8n, Google Sheets via Apps Script…)
- `RESEND_API_KEY` + `CONTACT_TO` (+ `CONTACT_FROM`, domaine vérifié chez Resend) : e-mail à l'équipe

Sans configuration, la production répond 503 et le visiteur voit « Envoi impossible ». En développement, la demande s'affiche dans la console.

## Modifier les contenus
- Textes (3 langues) : `src/i18n/dictionaries.ts`
- Photos, crédits, équipe, réseaux, coordonnées : `src/lib/content.ts`
- Logos et photos : `public/assets/`

## Déploiement
Vercel : importer le dépôt avec **Root Directory = `site`**, puis ajouter les variables d'environnement.

## À compléter avant la mise en ligne
- NINEA et RCCM dans le pied de page (`src/components/Footer.tsx`)
- Logos Tau Ndaw Yi et UCAD (cartes texte pour l'instant)
- Validation des statuts de projets par l'équipe
