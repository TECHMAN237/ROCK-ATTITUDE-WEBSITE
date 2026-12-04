"use client";

import { useRef } from "react";
import { reels } from "@/content/media";
import { whatsappLink } from "@/content/site";
import { gsap, useGsap } from "@/lib/gsap";
import { ReelsProvider } from "@/components/reels/ReelsProvider";
import { ReelCard } from "@/components/reels/ReelCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/Logo";

/** Réalisations en vidéo : défilement horizontal épinglé sur ordinateur, glissement natif au tactile. */
export function ReelsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGsap(ref, (mm) => {
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current!;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });
  });

  return (
    <section ref={ref} id="realisations" aria-labelledby="realisations-titre" className="relative overflow-hidden bg-white py-24 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <ReelsProvider reels={reels} scope="accueil">
        <div
          ref={trackRef}
          className="focus-group flex snap-x snap-mandatory scroll-px-[max(5vw,20px)] items-center gap-6 overflow-x-auto px-[max(5vw,20px)] pb-6 [scrollbar-width:none] lg:gap-10 motion-safe:lg:snap-none motion-safe:lg:overflow-visible motion-safe:lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          <div className="w-[min(440px,82vw)] shrink-0 snap-start pr-4 lg:pr-10">
            <SectionLabel tile={3}>Réalisations</SectionLabel>
            <h2 id="realisations-titre" className="mt-6 text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
              Nos chantiers, en vidéo.
            </h2>
            <p className="mt-6 text-[1.08rem] text-stone">
              Piscines, cascades, rochers : nos réalisations telles que nous les partageons sur notre page. Touchez une vidéo pour la lire.
            </p>
            <div className="mt-9">
              <Button href="/realisations" variant="outline" arrow>
                Toutes les réalisations
              </Button>
            </div>
          </div>

          {reels.map((reel) => (
            <ReelCard key={reel.id} reel={reel} className="w-[min(300px,72vw)] shrink-0 snap-start lg:w-[clamp(250px,20vw,310px)]" />
          ))}

          <div className="on-dark flex aspect-[9/16] w-[min(300px,72vw)] shrink-0 snap-start flex-col justify-between bg-forest p-8 text-white lg:w-[clamp(250px,20vw,310px)]">
            <LogoMark className="w-16 text-leaf" />
            <div>
              <p className="font-display text-2xl leading-tight font-semibold">Votre projet sera le prochain ?</p>
              <div className="mt-6">
                <Button href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")} external variant="light" whatsapp>
                  Parlons-en
                </Button>
              </div>
            </div>
          </div>
        </div>
      </ReelsProvider>
    </section>
  );
}
