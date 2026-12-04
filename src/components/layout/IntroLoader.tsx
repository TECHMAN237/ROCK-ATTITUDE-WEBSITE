"use client";

/**
 * Écran de chargement (une fois par session) : les quatre dalles du logo se posent
 * une à une comme des pas japonais, puis le rideau se lève. Durée totale ≈ 1,4 s.
 */
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { TILES } from "@/lib/tiles";

export const INTRO_EVENT = "ra:intro-done";

declare global {
  interface Window {
    __raIntroDone?: boolean;
  }
}

function finish() {
  window.__raIntroDone = true;
  document.documentElement.classList.add("intro-seen");
  try {
    sessionStorage.setItem("ra-intro", "1");
  } catch {}
  window.dispatchEvent(new Event(INTRO_EVENT));
}

export function IntroLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (html.classList.contains("intro-seen") || reduce || !ref.current) {
      finish();
      // Le loader n'a rien à jouer : on le retire immédiatement après le montage.
      setGone(true);
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          finish();
          setGone(true);
        },
      });
      tl.from("[data-intro-tile]", { y: -46, rotate: -10, opacity: 0, duration: 0.55, stagger: 0.11, transformOrigin: "50% 100%" })
        .from("[data-intro-word]", { yPercent: 110, duration: 0.5, stagger: 0.06 }, "-=0.25")
        .to("[data-intro-inner]", { y: -24, opacity: 0, duration: 0.35, ease: "power2.in" }, "+=0.18")
        .to(ref.current, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "power4.inOut" }, "-=0.1");
    }, ref);
    return () => ctx.revert();
  }, []);

  if (gone) return null;

  return (
    <div
      ref={ref}
      className="intro-loader fixed inset-0 z-[100] grid place-items-center bg-white"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-hidden
    >
      <div data-intro-inner className="flex flex-col items-center gap-6">
        <svg viewBox="-3 -3 251 134" className="w-28 text-rock sm:w-36" fill="currentColor" stroke="currentColor" strokeWidth={4} strokeLinejoin="round">
          {TILES.map((t, i) => (
            <path key={i} d={t.d} data-intro-tile />
          ))}
        </svg>
        <div className="flex items-baseline gap-2 overflow-hidden font-display leading-none">
          <span data-intro-word className="inline-block text-2xl font-bold tracking-[0.02em] text-sand">ROCK</span>
          <span data-intro-word className="inline-block text-xl text-logo-grey">Atitude</span>
        </div>
      </div>
    </div>
  );
}
