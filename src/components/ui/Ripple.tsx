/**
 * Adapté de « Ripple » — Magic UI (magicuidesign/magicui, licence MIT, © Magic UI).
 * Ondes concentriques, comme une goutte dans un bassin.
 */
import { cn } from "@/lib/utils";

export function Ripple({ className, rings = 3 }: { className?: string; rings?: number }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {Array.from({ length: rings }).map((_, i) => (
        <span
          key={i}
          className="absolute inset-0 animate-ripple rounded-full border border-current"
          style={{ animationDelay: `${i * 1.05}s` }}
        />
      ))}
    </span>
  );
}
