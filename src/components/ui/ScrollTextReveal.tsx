"use client";

/**
 * Concept de « Text Reveal » — Magic UI (MIT, © Magic UI) et « ScrollReveal » — React Bits
 * (DavidHDev/react-bits, MIT + Commons Clause), réimplémenté avec GSAP ScrollTrigger :
 * chaque mot s'éclaire au fil du défilement.
 */
import { useRef } from "react";
import { gsap, MOTION_OK, useGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function ScrollTextReveal({
  text,
  highlight = [],
  className,
  as: Tag = "p",
}: {
  text: string;
  /** Mots (exacts) à colorer en vert de marque une fois révélés. */
  highlight?: string[];
  className?: string;
  as?: "p" | "h2";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, (mm) => {
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    });
  });

  const words = text.split(" ");
  return (
    <div ref={ref}>
      <Tag className={cn(className)}>
        <span className="sr-only">{text}</span>
        <span aria-hidden>
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              data-word
              className={cn(highlight.includes(w.replace(/[.,!?;:]/g, "")) && "text-rock")}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </Tag>
    </div>
  );
}
