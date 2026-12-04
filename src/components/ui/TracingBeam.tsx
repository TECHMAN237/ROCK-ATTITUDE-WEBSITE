"use client";

/**
 * Adapté de « Tracing Beam » — Aceternity UI (ui.aceternity.com, licence Aceternity : usage autorisé
 * dans les produits finis livrés aux clients). Une ligne se trace au fil du défilement.
 */
import { useRef, type ReactNode } from "react";
import { m, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export function TracingBeam({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.5 });
  const height = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className={cn("relative pl-10 sm:pl-14", className)}>
      <div aria-hidden className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-line sm:left-[15px]">
        <m.div className="w-full origin-top bg-gradient-to-b from-rock via-leaf to-sand" style={{ height }} />
      </div>
      {children}
    </div>
  );
}
