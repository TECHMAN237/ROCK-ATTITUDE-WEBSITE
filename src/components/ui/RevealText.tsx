"use client";

/**
 * Adapté de « TextEffect » — Motion Primitives (ibelick/motion-primitives, licence MIT).
 * Révèle un titre mot à mot, chaque mot glissant hors d'un masque, à son entrée dans l'écran.
 */
import { m, type Variants } from "motion/react";
import { createElement, type ElementType } from "react";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  visible: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
};
const word: Variants = {
  hidden: { y: "105%" },
  visible: { y: "0%", transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
};

export function RevealText({
  text,
  as = "h2",
  id,
  className,
  stagger = 0.045,
  once = true,
}: {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  stagger?: number;
  once?: boolean;
}) {
  const words = text.split(" ");
  return createElement(
    as,
    { className, id },
    <>
      <span className="sr-only">{text}</span>
      <m.span
        aria-hidden
        className="inline"
        variants={container}
        custom={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "0px 0px -12% 0px" }}
      >
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.1em] align-top -mb-[0.1em]">
            <m.span className={cn("inline-block will-change-transform")} variants={word}>
              {w}
              {i < words.length - 1 ? " " : ""}
            </m.span>
          </span>
        ))}
      </m.span>
    </>,
  );
}
