"use client";

/**
 * Adapté de « TextLoop » — Motion Primitives (ibelick/motion-primitives, licence MIT).
 * Fait défiler une liste de mots ; la liste complète reste lisible par les lecteurs d'écran.
 */
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { cn } from "@/lib/utils";
import { useMotionPrefs } from "@/lib/motion-prefs";

export function TextLoop({ words, interval = 2.4, className }: { words: string[]; interval?: number; className?: string }) {
  const [index, setIndex] = useState(0);
  const { reduced } = useMotionPrefs();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval * 1000);
    return () => window.clearInterval(id);
  }, [words.length, interval, reduced]);

  return (
    <span className={cn("relative inline-grid align-bottom", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="relative inline-block overflow-hidden pb-[0.08em] align-bottom">
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={words[index]}
            className="inline-block whitespace-nowrap"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {words[index]}
          </m.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
