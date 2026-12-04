"use client";

/**
 * Adapté de « NumberTicker » — Magic UI (magicuidesign/magicui, licence MIT, © Magic UI).
 * Le nombre défile jusqu'à sa valeur à l'entrée dans l'écran. Valeur finale rendue côté serveur (SEO, sans JS).
 */
import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { useMotionPrefs } from "@/lib/motion-prefs";

export function NumberTicker({ value, className, suffix = "" }: { value: number; className?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const { reduced } = useMotionPrefs();
  const format = (n: number) => `${Math.round(n).toLocaleString("fr-FR")}${suffix}`;

  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
