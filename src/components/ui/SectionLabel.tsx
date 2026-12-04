import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

/** Repère de section : une dalle du logo s'allume, suivie d'un libellé court. */
export function SectionLabel({ children, tile = 0, tone = "dark", className }: { children: string; tile?: number; tone?: "dark" | "light"; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-display text-[0.95rem] font-medium", tone === "light" ? "text-sand-300" : "text-sand-700", className)}>
      <LogoMark highlight={tile} className={cn("w-9", tone === "light" ? "text-sand-300" : "text-rock")} />
      {children}
    </p>
  );
}
