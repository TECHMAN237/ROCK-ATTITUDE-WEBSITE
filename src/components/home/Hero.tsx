"use client";

import { useRef } from "react";
import { site, whatsappLink } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { TextLoop } from "@/components/ui/TextLoop";
import { DotPattern } from "@/components/ui/DotPattern";
import { FacebookIcon } from "@/components/ui/Icons";
import { INTRO_EVENT } from "@/components/layout/IntroLoader";
import { gsap, MOTION_OK, SplitText, useGsap } from "@/lib/gsap";
import { HeroTiles } from "./HeroTiles";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      const root = ref.current!;
      const title = root.querySelector<HTMLElement>("h1")!;
      const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "hero-line" });
      gsap.set(split.lines, { yPercent: 105 });
      gsap.set("[data-hero-tile]", { opacity: 0, y: 70, rotate: -4 });
      gsap.set("[data-hero-tile-inner]", { scale: 1.35 });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.set("[data-hero]", { opacity: 1 })
        .to(split.lines, { yPercent: 0, duration: 1.2, stagger: 0.09 }, 0)
        // fromTo et non from : le CSS anti-flash a déjà mis l'opacité à 0, un from() animerait de 0 vers 0.
        .fromTo("[data-hero-fade]", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.35)
        .to("[data-hero-tile]", { opacity: 1, y: 0, rotate: 0, duration: 1.3, stagger: 0.11, ease: "power4.out" }, 0.1)
        .to("[data-hero-tile-inner]", { scale: 1.08, duration: 1.8, stagger: 0.11, ease: "power3.out" }, 0.1);

      const play = () => tl.play();
      if (window.__raIntroDone || document.documentElement.classList.contains("intro-seen")) play();
      else window.addEventListener(INTRO_EVENT, play, { once: true });

      // Profondeur au défilement : les dalles s'écartent, le texte s'efface en douceur.
      const spread = [-60, 40, -20, 70];
      gsap.utils.toArray<HTMLElement>("[data-hero-tile]").forEach((el, i) => {
        gsap.to(el, {
          yPercent: spread[i] / 4,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
        });
      });
      gsap.to("[data-hero-copy]", {
        y: -60,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });

      return () => {
        window.removeEventListener(INTRO_EVENT, play);
        split.revert();
      };
    });
  });

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden pt-[calc(env(safe-area-inset-top,0px)+104px)] pb-14 lg:min-h-[100svh] lg:pt-[140px]">
      <DotPattern className="text-sand/35 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_62%)]" />

      <div className="container-x relative grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        <div data-hero-copy className="lg:col-span-6">
          <p data-hero data-hero-fade className="font-display text-[0.95rem] font-medium text-sand-700">
            Aménagements paysagers, aquatiques et reproduction artificielle de la nature
          </p>
          <h1
            id="hero-title"
            data-hero
            className="mt-6 text-[clamp(2.7rem,11.5vw,4.4rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink lg:text-[clamp(3.4rem,5.4vw,5.3rem)]"
          >
            Chez vous, un site <span className="text-rock">paradisiaque.</span>
          </h1>
          <p data-hero data-hero-fade className="mt-7 max-w-[34rem] text-[1.12rem] leading-relaxed text-stone">
            Nous réalisons vos{" "}
            <TextLoop
              className="font-semibold text-ink"
              words={["piscines", "cascades artificielles", "murs d'eau", "rochers artificiels", "aménagements paysagers"]}
            />
            <br className="hidden sm:block" /> partout au Cameroun, depuis Yaoundé et Douala.
          </p>
          <div data-hero data-hero-fade className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/contact" arrow>
              Demander un devis
            </Button>
            <Button href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")} external variant="outline" whatsapp>
              WhatsApp
            </Button>
          </div>
          <a
            data-hero
            data-hero-fade
            href={site.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 text-sm text-stone transition-colors hover:text-rock"
          >
            <FacebookIcon className="size-4 text-rock" />
            Plus de 4 700 personnes suivent nos chantiers sur Facebook
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </div>

        <div className="relative lg:col-span-6 lg:-mr-[4vw] xl:-mr-[6vw]">
          <HeroTiles />
        </div>
      </div>

      <div aria-hidden className="container-x relative mt-12 hidden items-center gap-4 lg:flex">
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="absolute inset-0 animate-scroll-cue bg-rock" />
        </span>
        <span className="font-display text-xs text-stone">Faites défiler</span>
      </div>
    </section>
  );
}
