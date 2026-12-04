"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { LogoMark } from "@/components/brand/Logo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SmartLink } from "@/components/layout/SmartLink";
import { gsap, useGsap } from "@/lib/gsap";
import { SLAB_CLIPS } from "@/lib/tiles";
import { cn } from "@/lib/utils";

const tones = [
  { card: "bg-white text-ink border border-line", sub: "text-stone", mark: "text-rock", link: "text-rock" },
  { card: "on-dark bg-forest text-white", sub: "text-white/72", mark: "text-leaf", link: "text-sand-300" },
  { card: "bg-sand-100 text-ink", sub: "text-stone", mark: "text-rock", link: "text-rock-700" },
  { card: "on-dark bg-rock text-white", sub: "text-white", mark: "text-white", link: "text-white" },
];

/** Les quatre savoir-faire en cartes empilées : chaque carte recouvre la précédente, qui recule légèrement. */
export function Expertises() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (mm) => {
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (next) {
          gsap.to(card.querySelector("[data-stack-inner]"), {
            scale: 0.93,
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 140px", scrub: true },
          });
        }
        gsap.fromTo(
          card.querySelector("[data-stack-media]"),
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
  });

  return (
    <section ref={ref} id="savoir-faire" aria-labelledby="savoir-faire-titre" className="relative bg-mist py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel tile={1}>Savoir-faire</SectionLabel>
            <RevealText
              as="h2"
              text="Quatre savoir-faire, une même signature."
              className="mt-6 text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
            />
          </div>
          <p className="text-[1.1rem] text-stone lg:col-span-5">
            Comme les quatre pierres de notre logo, nos métiers se complètent : l'eau, la roche et le végétal réunis dans un même projet.
          </p>
        </div>

        <ol className="mt-16 space-y-6 lg:mt-20 lg:space-y-10">
          {services.map((s, i) => {
            const tone = tones[i];
            return (
              <li key={s.slug} data-stack-card className="lg:sticky" style={{ top: `${120 + i * 26}px` }}>
                <article
                  data-stack-inner
                  className={cn("grid origin-top overflow-hidden rounded-lg lg:min-h-[min(74vh,620px)] lg:grid-cols-12", tone.card)}
                >
                  <div className="flex flex-col p-7 sm:p-10 lg:col-span-7 lg:p-14">
                    <div className="flex items-center gap-4">
                      <LogoMark highlight={s.tile} className={cn("w-14", tone.mark)} />
                      <span className={cn("font-display text-sm tabular-nums", tone.sub)}>
                        Dalle {i + 1} sur 4
                      </span>
                    </div>
                    <h3 className="mt-8 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.04] font-semibold tracking-[-0.03em]">{s.name}</h3>
                    <p className={cn("mt-4 max-w-xl text-[1.08rem]", tone.sub)}>{s.summary}</p>
                    <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {s.offerings.map((o) => (
                        <li key={o.title} className="flex items-start gap-3 text-[0.98rem]">
                          <span aria-hidden className={cn("mt-2 size-2 shrink-0 rotate-12 bg-current", tone.mark)} />
                          {o.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-4 pt-10">
                      <SmartLink
                        href={`/savoir-faire/${s.slug}`}
                        className={cn("group inline-flex items-center gap-2 font-display font-semibold", tone.link)}
                      >
                        Découvrir {s.name.toLowerCase()}
                        <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </SmartLink>
                      <a
                        href={whatsappLink(s.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn("inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline", tone.sub)}
                      >
                        <WhatsAppIcon className="size-4" /> Devis sur WhatsApp
                        <span className="sr-only"> (nouvel onglet)</span>
                      </a>
                    </div>
                  </div>
                  <div className="relative min-h-[300px] overflow-hidden lg:col-span-5 lg:min-h-0">
                    <div className="absolute inset-3 overflow-hidden sm:inset-5" style={{ clipPath: i % 2 ? SLAB_CLIPS.cardAlt : SLAB_CLIPS.card }}>
                      <div data-stack-media className="absolute -inset-y-[10%] inset-x-0">
                        <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
