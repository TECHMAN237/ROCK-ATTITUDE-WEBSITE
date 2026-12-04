# Licences des composants tiers

Certains composants du site sont adaptés (réécrits et intégrés, non copiés tels quels) des bibliothèques ci-dessous. Chaque fichier concerné le signale dans son en-tête.

| Bibliothèque | Licence | Composants concernés |
| --- | --- | --- |
| [Motion Primitives](https://github.com/ibelick/motion-primitives) (ibelick) | MIT | `Magnetic`, `TextLoop`, `RevealText` (TextEffect), visionneuse `ReelsProvider` (MorphingDialog) |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT, © Magic UI | `Marquee`, `DotPattern`, `Ripple`, `Reveal` (BlurFade), `NumberTicker`, `ScrollTextReveal` (Text Reveal) |
| [React Bits](https://github.com/DavidHDev/react-bits) (DavidHDev) | MIT + Commons Clause | `Cursor` (inspiré de TargetCursor / Crosshair), `ScrollTextReveal` (ScrollReveal), grain (Noise) |
| [Aceternity UI](https://ui.aceternity.com) | Licence Aceternity (produits finis pour clients autorisés) | `TracingBeam`, `Lens`, `Spotlight`, cartes « focus » (Focus Cards) |
| [GSAP](https://gsap.com) + ScrollTrigger + SplitText | Licence standard GSAP (gratuite, usage commercial autorisé) | Hero, cartes empilées, défilement horizontal, intro |
| [Lenis](https://github.com/darkroomengineering/lenis) | MIT | Défilement fluide |
| [Motion](https://motion.dev) | MIT | Interactions, transitions, mises en page animées |
| [Lucide](https://lucide.dev) | ISC | Icônes |

Points d'attention :

- **React Bits (Commons Clause)** : interdiction de revendre ou redistribuer les composants eux-mêmes (par exemple en kit). Leur usage dans un site livré à un client est autorisé.
- **Aceternity UI** : interdiction de redistribuer les composants comme modèles ou kits sur une place de marché.
- **GSAP** : interdiction d'utiliser GSAP dans un outil concurrent de Webflow (constructeur visuel d'animations). Aucune restriction pour un site vitrine.

## Texte de la licence MIT (Motion Primitives, Magic UI, Lenis, Motion, React Bits hors Commons Clause)

```
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of
the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
