/**
 * Adapté de « Marquee » — Magic UI (magicuidesign/magicui, licence MIT, © Magic UI).
 * Bandeau défilant en CSS pur, en pause au survol, figé si l'utilisateur demande moins d'animations.
 */
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Marquee({
  children,
  className,
  duration = 40,
  gap = "3rem",
  repeat = 3,
  reverse = false,
  label,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  gap?: string;
  repeat?: number;
  reverse?: boolean;
  label: string;
}) {
  return (
    <div
      role="marquee"
      aria-label={label}
      className={cn("group/marquee flex overflow-hidden", className)}
      style={{ "--marquee-duration": `${duration}s`, "--marquee-gap": gap, gap } as CSSProperties}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex shrink-0 animate-marquee items-center group-hover/marquee:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
          style={{ gap }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
