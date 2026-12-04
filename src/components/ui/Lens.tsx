"use client";

/**
 * Adapté de « Lens » — Aceternity UI (ui.aceternity.com, licence Aceternity).
 * Une loupe suit la souris pour inspecter la texture d'un décor. Inactive au tactile.
 */
import { useState, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { useFinePointer, useMotionPrefs } from "@/lib/motion-prefs";

export function Lens({
  children,
  zoom = 2,
  size = 150,
  className,
}: {
  children: ReactNode;
  zoom?: number;
  size?: number;
  className?: string;
}) {
  const fine = useFinePointer();
  const { reduced } = useMotionPrefs();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const enabled = fine && !reduced;

  return (
    <div
      className={className ?? "relative h-full w-full overflow-hidden"}
      onMouseMove={(e) => {
        if (!enabled) return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setPos(null)}
    >
      {children}
      <AnimatePresence>
        {enabled && pos && (
          <m.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ clipPath: `circle(${size / 2}px at ${pos.x}px ${pos.y}px)` }}
          >
            <div
              className="absolute inset-0"
              style={{ transform: `scale(${zoom})`, transformOrigin: `${pos.x}px ${pos.y}px` }}
            >
              {children}
            </div>
            <div
              className="absolute rounded-full ring-2 ring-white/80"
              style={{ width: size, height: size, left: pos.x - size / 2, top: pos.y - size / 2 }}
            />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
