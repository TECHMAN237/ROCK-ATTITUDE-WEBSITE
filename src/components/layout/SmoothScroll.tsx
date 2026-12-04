"use client";

/**
 * Défilement fluide Lenis (darkroomengineering/lenis, licence MIT), synchronisé avec GSAP ScrollTrigger.
 * Désactivé si l'utilisateur demande moins d'animations ou économise ses données.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersLightMedia } from "@/lib/motion-prefs";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export const HEADER_OFFSET = 96;

/** Fait défiler jusqu'à une ancre, en douceur si Lenis est actif. */
export function scrollToHash(hash: string, lenis: Lenis | null, immediate = false) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const el = id ? document.getElementById(id) : null;
  if (!el) return false;
  if (lenis) lenis.scrollTo(el, { offset: -HEADER_OFFSET, immediate, duration: 1.2 });
  else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
  return true;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("hydrated");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || prefersLightMedia()) return;

    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: false });
    instance.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // Instance créée côté navigateur uniquement, puis partagée par contexte.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);
    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // À chaque changement de page : haut de page (ou ancre), puis recalcul des déclencheurs.
  useEffect(() => {
    const hash = window.location.hash;
    const id = window.setTimeout(() => {
      if (!(hash && scrollToHash(hash, lenis, true))) lenis?.scrollTo(0, { immediate: true });
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
