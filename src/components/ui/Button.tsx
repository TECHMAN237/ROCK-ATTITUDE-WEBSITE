import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";
import { WhatsAppIcon } from "./Icons";

type Variant = "primary" | "whatsapp" | "outline" | "light" | "ghost-light";

const variants: Record<Variant, string> = {
  primary: "bg-rock text-white hover:bg-forest",
  whatsapp: "bg-whatsapp text-white hover:bg-forest",
  outline: "bg-transparent text-ink shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-ink hover:text-white",
  light: "bg-white text-forest hover:bg-sand-100",
  "ghost-light": "bg-transparent text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.55)] hover:bg-white hover:text-forest",
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Icône WhatsApp à gauche du libellé. */
  whatsapp?: boolean;
  /** Flèche à droite du libellé. */
  arrow?: boolean;
  magnetic?: boolean;
};

type Props =
  | (Common & { href: string; external?: boolean; type?: never; onClick?: never; disabled?: never })
  | (Common & { href?: undefined; external?: never; type?: "button" | "submit"; onClick?: () => void; disabled?: boolean });

/**
 * Bouton « dalle » : légèrement incliné comme les pierres du logo.
 * Le texte est redressé pour rester parfaitement lisible.
 */
export function Button(props: Props) {
  const { children, variant = "primary", className, whatsapp, arrow, magnetic = true } = props;
  const classes = cn(
    "group/btn relative inline-flex min-h-12 -skew-x-[8deg] items-center justify-center rounded-[5px] px-6 py-3 font-display text-[0.95rem] font-semibold transition-[background-color,color,box-shadow,transform] duration-300 ease-[var(--ease-stone)] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
  const inner = (
    <span className="inline-flex skew-x-[8deg] items-center gap-2.5">
      {whatsapp && <WhatsAppIcon className="size-[1.15em]" />}
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-[1.05em] transition-transform duration-300 ease-[var(--ease-stone)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
      )}
    </span>
  );

  let el: ReactNode;
  if (props.href !== undefined) {
    el = props.external ? (
      <a href={props.href} className={classes} target="_blank" rel="noopener noreferrer">
        {inner}
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
    ) : (
      <Link href={props.href} className={classes}>
        {inner}
      </Link>
    );
  } else {
    el = (
      <button type={props.type ?? "button"} onClick={props.onClick} disabled={props.disabled} className={classes}>
        {inner}
      </button>
    );
  }

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
