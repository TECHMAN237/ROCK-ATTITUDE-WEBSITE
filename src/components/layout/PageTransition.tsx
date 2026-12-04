"use client";

/**
 * Transition de navigation : quatre dalles balaient l'écran en quinconce et dévoilent la nouvelle page.
 * Jouée à chaque navigation interne, jamais au premier chargement (l'écran d'intro s'en charge).
 */
import { useEffect, useState, type ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";

declare global {
  interface Window {
    __raHasNavigated?: boolean;
  }
}

const PANELS = ["bg-forest", "bg-rock", "bg-leaf", "bg-sand"];

export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [play] = useState(() => typeof window !== "undefined" && Boolean(window.__raHasNavigated));
  const [visible, setVisible] = useState(play);

  useEffect(() => {
    window.__raHasNavigated = true;
  }, []);

  return (
    <>
      {visible && !reduced && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] flex">
          {PANELS.map((color, i) => (
            <m.div
              key={color}
              className={`h-full flex-1 ${color} -mx-px origin-top -skew-x-[6deg] scale-x-110`}
              initial={{ y: "0%" }}
              animate={{ y: "-108%" }}
              transition={{ duration: 0.75, delay: 0.05 + i * 0.07, ease: [0.76, 0, 0.24, 1] }}
              onAnimationComplete={i === PANELS.length - 1 ? () => setVisible(false) : undefined}
            />
          ))}
        </div>
      )}
      {children}
    </>
  );
}
