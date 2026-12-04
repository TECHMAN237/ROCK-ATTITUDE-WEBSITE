"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** Économie de données ou réseau très lent : on évite vidéos automatiques et effets lourds. */
export function prefersLightMedia() {
  if (typeof navigator === "undefined") return false;
  const c = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  return Boolean(c?.saveData) || /(^|-)2g$/.test(c?.effectiveType ?? "");
}

export function useMotionPrefs() {
  const reduced = useReducedMotion();
  const [lightMedia, setLightMedia] = useState(false);
  useEffect(() => {
    // Lecture d'une API navigateur après le montage, pour garder un rendu serveur identique.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLightMedia(prefersLightMedia());
  }, []);
  return { reduced: Boolean(reduced), lightMedia };
}

/** Vrai sur un appareil avec souris (survol précis), faux sur tactile. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}
