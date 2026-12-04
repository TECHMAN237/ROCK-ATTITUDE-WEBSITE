"use client";

/**
 * Curseur « dalle », inspiré de TargetCursor / Crosshair — React Bits (MIT + Commons Clause).
 * Une petite pierre suit la souris, grandit sur les liens et affiche « Lire » sur les vidéos.
 * Le curseur natif reste visible (accessibilité) ; désactivé au tactile et en mouvement réduit.
 */
import { useEffect, useState } from "react";
import { AnimatePresence, m, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useMotionPrefs } from "@/lib/motion-prefs";
import { TILES } from "@/lib/tiles";

type Mode = "idle" | "link" | "media";

export function Cursor() {
  const fine = useFinePointer();
  const { reduced } = useMotionPrefs();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 36, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 420, damping: 36, mass: 0.6 });
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [shown, setShown] = useState(false);
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const media = target?.closest<HTMLElement>("[data-cursor]");
      if (media) {
        setMode("media");
        setLabel(media.dataset.cursor ?? "");
        return;
      }
      setMode(target?.closest("a, button, [role='button'], label, select") ? "link" : "idle");
    };
    const leave = () => setShown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === "media" ? 86 : mode === "link" ? 34 : 14;
  return (
    <m.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[95]"
      style={{ x: sx, y: sy }}
      animate={{ opacity: shown ? 1 : 0 }}
    >
      <m.div
        className="grid -translate-x-1/2 -translate-y-1/2 place-items-center"
        animate={{ width: size, height: size, rotate: mode === "link" ? 12 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <m.div
          className="absolute inset-0"
          style={{ clipPath: TILES[2].clip }}
          animate={{
            backgroundColor: mode === "media" ? "rgba(0,128,79,0.92)" : mode === "link" ? "rgba(170,137,98,0.35)" : "rgba(170,137,98,0.95)",
          }}
        />
        <AnimatePresence>
          {mode === "media" && label && (
            <m.span
              className="relative font-display text-[0.8rem] font-semibold text-white"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
            >
              {label}
            </m.span>
          )}
        </AnimatePresence>
      </m.div>
    </m.div>
  );
}
