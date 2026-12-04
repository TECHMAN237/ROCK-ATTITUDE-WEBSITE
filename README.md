# Rock Atitude — site vitrine

Site vitrine de **Rock atitude SARL** (Yaoundé et Douala, Cameroun) : aménagements paysagers, aquatiques et reproduction artificielle de la nature. Concept « Le chemin de pierres » : les quatre dalles du logo deviennent des fenêtres sur les vrais chantiers.

> Toutes les informations de l'entreprise proviennent de sa page Facebook publique. Détail des sources, concept et liste des éléments à obtenir du client : [docs/analyse-et-concept.md](docs/analyse-et-concept.md).

## Stack

| Rôle | Outil |
| --- | --- |
| Framework | Next.js 16.5 (App Router), React 19.3, TypeScript 5.9 |
| Styles | Tailwind CSS 4.3 (jetons dans `src/app/globals.css`) |
| Animations | GSAP 3.15 (ScrollTrigger, SplitText), Motion 14, Lenis 1.3 |
| Composants adaptés | Motion Primitives, Magic UI, React Bits, Aceternity UI (voir [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)) |
| Icônes | Lucide React |
| Formulaire | Route API Next.js + Resend |
| Tests | Playwright (bout en bout, ordinateur et mobile) |

## Installation et lancement local

Prérequis : Node.js 20.9 ou plus récent (Next.js le vérifie au lancement). Sur Vercel, la version de Node.js est celle des réglages du projet (*Settings → Build and Deployment → Node.js Version*) : `package.json` ne la fixe volontairement pas, pour éviter l'avertissement « Node.js Version Override ».

```bash
npm install
cp .env.example .env.local   # puis compléter les valeurs (voir ci-dessous)
npm run dev                  # http://localhost:3000
```

Version de production en local :

```bash
npm run build
npm run start
```

Contrôles qualité :

```bash
npm run lint
npm run typecheck
npm run build && npm run test:e2e   # sous Windows avec Edge : PW_CHANNEL=msedge npm run test:e2e
```

Sans `PW_CHANNEL`, Playwright utilise son propre Chromium (`npx playwright install chromium` la première fois).

La suite couvre, sur ordinateur et sur mobile (65 tests, dont 23 d'accessibilité) :

- le statut et le SEO de chaque page, et l'absence d'erreur dans la console ;
- tous les liens internes, ainsi que les liens WhatsApp, téléphone et Facebook ;
- la page 404, le sitemap, robots.txt, le manifeste, les icônes et l'image Open Graph ;
- les données structurées ;
- la galerie (filtres et visionneuse), le quiz, le formulaire (validation et repli WhatsApp) et l'API ;
- le menu mobile et le menu Savoir-faire ;
- le parcours complet avec toutes les animations, y compris la visibilité effective de chaque élément du hero ;
- un audit automatique WCAG 2.1 A et AA (axe-core) sur toutes les pages, le menu mobile, la visionneuse et le formulaire en erreur. Le logotype est exclu de la vérification de contraste, conformément à l'exemption « logotypes » du WCAG.

Sur une machine très chargée, certains tests peuvent dépasser leur délai. Relancez-les alors seuls : `npx playwright test --workers 1`.

Captures d'écran et mesure de performance : `CAPTURES=1 npx playwright test --grep @captures` (résultats dans `test-results/captures/`).

## Variables d'environnement

| Variable | Rôle | Obligatoire |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique, sans slash final (balises canoniques, sitemap, Open Graph) | Non sur Vercel, qui fournit l'adresse de production ; oui dès qu'un nom de domaine est relié |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com) pour envoyer les demandes du formulaire | Oui, pour activer l'e-mail |
| `CONTACT_TO_EMAIL` | Destinataire des demandes (par défaut : rockatitude0@gmail.com) | Non |
| `CONTACT_FROM_EMAIL` | Expéditeur, d'un domaine vérifié dans Resend | Non, mais recommandé |

**Formulaire sans clé Resend** : le site reste pleinement utilisable. Après validation, le visiteur voit l'étape « Plus qu'une étape » et envoie sa demande, déjà rédigée, sur WhatsApp en un clic. Avec la clé, la demande part par e-mail.

**Configurer Resend** :

1. Créer un compte Resend et une clé API.
2. Sans nom de domaine : avec l'expéditeur `onboarding@resend.dev`, Resend n'envoie qu'à l'adresse du compte Resend. Créez donc le compte avec `rockatitude0@gmail.com`.
3. Avec un nom de domaine : le vérifier dans Resend, puis utiliser par exemple `CONTACT_FROM_EMAIL="Rock Atitude <contact@votre-domaine.cm>"`.

## Déploiement sur Vercel

1. Pousser le dépôt sur GitHub (branche `refonte-premium`, ou `main` après fusion).
2. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt. Vercel détecte Next.js : aucun réglage de build n'est nécessaire.
3. Pour l'envoi par e-mail, dans *Settings → Environment Variables*, ajouter `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL`. Sans ces variables, le formulaire transmet les demandes par WhatsApp.
4. Déployer, puis dans *Settings → Domains* relier le nom de domaine et mettre à jour `NEXT_PUBLIC_SITE_URL`. Redéployer.
5. Après la mise en ligne : déclarer le sitemap (`/sitemap.xml`) dans Google Search Console et créer la fiche Google Business Profile des deux bureaux.

En ligne de commande : `npx vercel` puis `npx vercel --prod`.

Le fichier `vercel.json` impose le préréglage Next.js. Sans lui, un projet Vercel créé quand le dépôt contenait l'ancien site statique garderait le préréglage « Other » : Vercel servirait alors le dossier `public/` sans exécuter Next.js, et toutes les pages répondraient 404.

## Modifier le contenu

| Contenu | Fichier |
| --- | --- |
| Coordonnées, bureaux, réseaux, signature, crédit agence | `src/content/site.ts` |
| Les quatre métiers, étapes, quiz « Vrai ou faux ? » | `src/content/services.ts` |
| Photos et vidéos (réalisations) | `src/content/media.ts` + fichiers dans `public/media/` |

Pour passer aux photos HD : remplacer les fichiers de `public/media/` en gardant leurs noms, puis ajuster `width` et `height` dans `src/content/media.ts`. Pour ajouter une vidéo : déposer le MP4 (H.264, idéalement moins de 5 Mo) dans `public/media/videos/` et ajouter une entrée au tableau `reels`.

## Structure

```
src/
  app/                 pages (App Router), API contact, sitemap, robots, manifest, icônes, image Open Graph
  components/
    brand/             logo vectorisé (dalles retracées)
    layout/            en-tête, menu mobile, pied de page, intro, transitions, curseur, Lenis
    home/              sections de l'accueil
    reels/             cartes vidéo, galerie filtrable, visionneuse
    contact/           formulaire, carte à la demande
    page/              en-tête des pages intérieures, fil d'Ariane
    ui/                primitives animées (Motion Primitives, Magic UI, React Bits, Aceternity)
  content/             toutes les données éditables
  lib/                 GSAP, géométrie des dalles, SEO, validation du formulaire
public/media/          visuels et vidéos réels de l'entreprise
tests/e2e/             tests Playwright
```

## Performance et accessibilité

Mesures sur l'accueil, en production locale, sur un mobile simulé (4G lente à 1,6 Mbit/s, latence de 150 ms, processeur ralenti ×4) :

| Indicateur | Mesure | Seuil « bon » de Google |
| --- | --- | --- |
| LCP (élément : le titre) | 2,0 à 2,5 s | ≤ 2,5 s |
| CLS | 0 | ≤ 0,1 |
| JavaScript au chargement | environ 300 Ko compressés | aucun seuil officiel |
| Poids total au chargement | environ 530 Ko, hors vidéos | aucun seuil officiel |

Le JavaScript vient pour l'essentiel de React et Next.js (environ 120 Ko), de GSAP avec Lenis (environ 60 Ko) et de Motion (environ 60 Ko). Motion est chargé en mode `LazyMotion`. Pour réduire encore ce poids, il faudrait renoncer à l'une des deux bibliothèques d'animation, toutes deux demandées dans le cahier des charges.

- Images servies en AVIF/WebP responsives par `next/image`. Vidéos chargées seulement quand elles sont visibles, jamais en mode économie de données.
- Polices auto-hébergées par `next/font`, sans requête externe au chargement.
- `prefers-reduced-motion` : intro, défilement fluide, parallaxes et vidéos automatiques sont désactivés, et le contenu reste complet.
- Navigation au clavier : lien d'évitement, focus visibles, menus et visionneuse fermables avec Échap, focus restitué.
- Plans d'accès Google Maps intégrés et chargés en différé. Aucun cookie de suivi.

## Historique

La version précédente (prototype statique) est conservée sur la branche `main` et le tag `v1-initial`.
