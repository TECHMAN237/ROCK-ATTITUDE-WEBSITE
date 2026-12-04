# Rock Atitude : analyse de la marque et concept du site

Relevé effectué le 04/12/2026 sur la page publique https://www.facebook.com/rockatitudeofficiel (bio, couverture, légendes et vidéos). Présentation visuelle du concept : https://claude.ai/artifact/1hdjKtcAY1FcfodHcSs5cK (privée, à partager depuis la page).

## Phase 1 : ce que dit la page Facebook

| Élément | Valeur relevée | Source |
| --- | --- | --- |
| Nom affiché | Rock atitude (logo « ROCK Atitude », un seul « t ») | Titre de la page, logo |
| Raison sociale | Rock atitude SARL | Légendes vidéo |
| Catégorie | Entreprise d'architecture paysagère | Fiche Facebook |
| Bio | « Spécialisée dans l'architecture paysager et la reproduction artificielle de la nature! » | Fiche Facebook |
| Positionnement | « votre spécialiste en aménagements paysager, aquatiques et reproduction artificielle de la nature au Cameroun » | Vidéo « CASCADE ARTIFICIELLE » |
| Prestations citées | cascade artificielle, mur d'eau, jet d'eau, fontaines de jardin rocheuses, arbres artificiels, construction / réalisation / réfection de piscine, entretien d'eau de piscine | Légendes vidéo |
| Signature | « Chez vous un site paradisiaque » | Gilets de chantier |
| Accroche | « Donnez vie à vos rêves d'espaces uniques ! De l'architecture paysagère au génie c… » (texte tronqué) | Visuel promotionnel |
| Téléphone / WhatsApp | 658 20 13 67 (wa.me/658201367) | Couverture, toutes les légendes |
| Second numéro | +237 658 288 757 | Un visuel promotionnel (non utilisé) |
| E-mail | rockatitude0@gmail.com | Fiche, couverture |
| Bureaux | Yaoundé, rond-point Longkak ; Douala, carrefour Santa Barbara à Bonamoussadi | Vidéo « CASCADE ARTIFICIELLE » |
| Adresse de la fiche | Carrefour Etoudi, Yaoundé | Fiche Facebook |
| Zone | « tout le territoire camerounais » | Vidéo « CASCADE ARTIFICIELLE » |
| Audience | 4 756 abonnés, 20 visites signalées, 0 avis | Fiche Facebook |
| Gamme de prix | €€ | Fiche Facebook |
| Couleurs du logo | vert #00804F, sable #AA8962, gris #808080 (mesurées) ; vert feuille #1B9143 (visuels) | Photo de profil, visuels |
| Typographie | Poppins (logo), DM Sans (visuels) | Lecture visuelle |

Médias réels récupérés : 6 vidéos publiques (dans `public/media/videos/`) et leurs premières images (dans `public/media/`). L'onglet Photos de la page est vide.

## Éléments manquants à obtenir du client

1. **Photos et vidéos originales en haute définition** des chantiers (aujourd'hui : vignettes de vidéos, environ 720 px). Il suffit de remplacer les fichiers de `public/media/` en gardant les mêmes noms.
2. **Logo vectoriel** (SVG, AI ou PDF). En attendant, les dalles sont retracées au pixel près (`src/lib/tiles.ts`).
3. **Adresse exacte à Yaoundé** : la fiche indique « Carrefour Etoudi », les vidéos « rond-point Longkak ».
4. **Second numéro** (658 288 757) : est-il encore actif ? Le site utilise uniquement le 658 20 13 67.
5. **Compte Instagram** : icône présente sur la couverture, compte introuvable. À ajouter dans `src/content/site.ts`.
6. **Génie civil** : l'accroche est tronquée. Faut-il ajouter ce métier ?
7. **Quiz « Vrai ou faux ? »** : confirmer que les trois décors montrés sont bien des reproductions.
8. **Mentions légales** : RCCM, NIU, nom du responsable de publication.
9. **Avis clients authentiques** : aucun n'est publié, donc aucune section témoignages (à créer s'ils sont fournis).
10. **Nom de domaine** : pour `NEXT_PUBLIC_SITE_URL` et l'expéditeur des e-mails du formulaire.

## Phase 2 : concept « Le chemin de pierres »

Les quatre dalles du logo évoquent des pas japonais. Le site fait marcher le visiteur sur ce chemin : chaque dalle est une fenêtre sur un vrai chantier, un métier, une étape. Elles forment tout le système graphique : masques d'images, écran de chargement, transitions de page, curseur, repères de section, favicon.

- **Palette** : blanc (fond de la couverture), vert Rock #00804F (action), vert forêt #0B4A33 (sections sombres), vert feuille #1B9143 (WhatsApp), sable #AA8962 (détails), encre #13201A (texte).
- **Typographies** : Poppins pour les titres (police du logo), DM Sans pour le texte (police des visuels).
- **Composants** : boutons inclinés comme les dalles, médias découpés selon les contours des dalles, trame de points reprise des visuels de la marque.
- **Images** : uniquement des visuels réels de l'entreprise (option A). Aucune photo d'archive présentée comme réalisation.

## Pages

- `/` : hero aux dalles-fenêtres, bandeau des prestations, manifeste, quatre savoir-faire en cartes empilées, quiz « Vrai ou faux ? », vidéos en défilement horizontal, méthode en quatre pas, bureaux.
- `/savoir-faire/[métier]` : quatre pages métier (SEO local).
- `/realisations` : galerie vidéo filtrable avec visionneuse.
- `/contact` : formulaire réel (Resend), WhatsApp, téléphone, cartes à la demande.
- `/mentions-legales` et page 404.
