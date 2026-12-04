/**
 * Adapté de « DotPattern » — Magic UI (magicuidesign/magicui, licence MIT, © Magic UI).
 * Trame de points, reprise des visuels promotionnels de la marque.
 */
import { useId } from "react";
import { cn } from "@/lib/utils";

export function DotPattern({
  className,
  gap = 22,
  radius = 1.3,
}: {
  className?: string;
  gap?: number;
  radius?: number;
}) {
  const id = useId();
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={gap / 2} cy={gap / 2} r={radius} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
