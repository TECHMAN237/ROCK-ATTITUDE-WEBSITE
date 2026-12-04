import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { DotPattern } from "@/components/ui/DotPattern";
import { RevealText } from "@/components/ui/RevealText";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SmartLink } from "@/components/layout/SmartLink";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-stone">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-ink">
                  {item.name}
                </span>
              ) : (
                <>
                  <SmartLink href={item.path} className="hover:text-rock">
                    {item.name}
                  </SmartLink>
                  <ChevronRight aria-hidden className="size-3.5" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** En-tête des pages intérieures : fil d'Ariane, repère de dalle, titre révélé mot à mot. */
export function PageHero({
  crumbs,
  label,
  tile = 0,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  label: string;
  tile?: number;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-[calc(env(safe-area-inset-top,0px)+120px)] pb-16 lg:pt-[160px] lg:pb-24">
      <DotPattern className="text-sand/30 [mask-image:radial-gradient(ellipse_at_85%_20%,black,transparent_60%)]" />
      <LogoMark highlight={tile} className="pointer-events-none absolute top-24 -right-[8vw] hidden w-[42vw] max-w-[620px] text-rock opacity-[0.07] lg:block" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <SectionLabel tile={tile} className="mt-10">
          {label}
        </SectionLabel>
        <RevealText
          as="h1"
          text={title}
          className="mt-6 max-w-[16ch] text-[clamp(2.7rem,6.6vw,6rem)] leading-[0.99] font-semibold tracking-[-0.04em]"
        />
        {lead && <div className="mt-8 max-w-2xl text-[1.15rem] leading-relaxed text-stone">{lead}</div>}
        {children && <div className="mt-10 flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </section>
  );
}
