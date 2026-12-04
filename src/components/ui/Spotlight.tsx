"use client";

/**
 * Inspiré de « Spotlight » — Aceternity UI (licence Aceternity) et « MagicCard » — Magic UI (MIT).
 * Un halo de lumière suit la souris sur les sections sombres. Variables CSS : aucun rendu React par mouvement.
 */
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Spotlight({ children, className, color = "rgba(170,137,98,.16)" }: { children: ReactNode; className?: string; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--sx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{ background: `radial-gradient(520px circle at var(--sx, 70%) var(--sy, 20%), ${color}, transparent 65%)` }}
      />
      {children}
    </div>
  );
}
