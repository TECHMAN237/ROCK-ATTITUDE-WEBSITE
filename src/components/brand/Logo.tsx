import { TILES } from "@/lib/tiles";
import { cn } from "@/lib/utils";

/** Les quatre dalles du logo, retracées depuis le logo officiel. */
export function LogoMark({
  className,
  highlight,
  title,
}: {
  className?: string;
  /** Met une dalle en avant, les autres s'estompent (repère de section). */
  highlight?: number;
  title?: string;
}) {
  return (
    <svg
      viewBox="-3 -3 251 134"
      className={cn("h-auto", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinejoin="round"
    >
      {TILES.map((tile, i) => (
        <path key={i} d={tile.d} opacity={highlight === undefined || highlight === i ? 1 : 0.22} />
      ))}
    </svg>
  );
}

/** Logo horizontal : dalles | ROCK / Atitude, comme sur les visuels de la marque. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={cn("w-11 sm:w-12", tone === "light" ? "text-white" : "text-rock")} />
      <span aria-hidden className={cn("h-9 w-px", tone === "light" ? "bg-white/30" : "bg-ink/15")} />
      {/* Logotype : couleurs de marque conservées (exemption WCAG 1.4.3 « logotypes »). */}
      <span data-logotype className="font-display leading-[0.95]">
        <span className="block text-[1.18rem] font-bold tracking-[0.015em] text-sand">ROCK</span>{" "}
        <span className={cn("block text-[1.02rem]", tone === "light" ? "text-white/80" : "text-logo-grey")}>Atitude</span>
      </span>
    </span>
  );
}
