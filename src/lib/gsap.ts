"use client";

import { useLayoutEffect, useEffect, type RefObject, type DependencyList } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Requête média standard : animations complètes seulement si l'utilisateur ne demande pas moins de mouvement. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Exécute des animations GSAP dans un contexte limité à `scope`, nettoyé au démontage.
 * Le callback reçoit un `gsap.matchMedia()` pour séparer mouvement complet et mouvement réduit.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, self: gsap.Context) => void,
  deps: DependencyList = [],
) {
  useIsoLayoutEffect(() => {
    if (!scope.current) return;
    const mm = gsap.matchMedia(scope.current);
    const ctx = gsap.context((self) => setup(mm, self), scope.current);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, deps);
}

export { gsap, ScrollTrigger, SplitText };
