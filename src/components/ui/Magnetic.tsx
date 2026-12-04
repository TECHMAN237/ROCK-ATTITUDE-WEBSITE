"use client";

/**
 * Adapté de « Magnetic » — Motion Primitives (ibelick/motion-primitives, licence MIT).
 * L'élément est attiré vers le pointeur quand celui-ci s'approche (souris uniquement).
 */
import { useRef, type ReactNode } from "react";
import { m, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useMotionPrefs } from "@/lib/motion-prefs";

export function Magnetic({
  children,
  intensity = 0.35,
  range = 90,
  className,
}: {
  children: ReactNode;
  intensity?: number;
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const { reduced } = useMotionPrefs();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const enabled = fine && !reduced;

  function onMove(e: React.MouseEvent) {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < range + Math.max(r.width, r.height) / 2) {
      x.set(dx * intensity);
      y.set(dy * intensity);
    }
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <m.span
      ref={ref}
      className={className ?? "inline-block"}
      style={enabled ? { x: sx, y: sy } : undefined}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </m.span>
  );
}
