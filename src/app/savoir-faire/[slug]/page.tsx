import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getService, services } from "@/content/services";
import { reels } from "@/content/media";
import { whatsappLink } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { SLAB_CLIPS, TILES } from "@/lib/tiles";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/page/PageHero";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ReelsProvider } from "@/components/reels/ReelsProvider";
import { ReelCard } from "@/components/reels/ReelCard";
import { SmartLink } from "@/components/layout/SmartLink";
import { Offices } from "@/components/home/Offices";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/savoir-faire/${service.slug}`,
    keywords: service.seo.keywords,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = reels.filter((r) => service.reelIds.includes(r.id));
  const others = services.filter((s) => s.slug !== service.slug);
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: "Savoir-faire", path: "/#savoir-faire" },
    { name: service.name, path: `/savoir-faire/${service.slug}` },
  ];

  return (
    <>
      <PageHero crumbs={crumbs} label={service.name} tile={service.tile} title={service.title} lead={service.intro}>
        <Button href={`/contact?prestation=${service.slug}`} arrow>
          Demander un devis
        </Button>
        <Button href={whatsappLink(service.whatsappMessage)} external variant="outline" whatsapp>
          WhatsApp
        </Button>
      </PageHero>

      <section aria-labelledby="prestations-titre" className="pb-28 lg:pb-36">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden bg-forest" style={{ clipPath: SLAB_CLIPS.card }}>
              <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover" priority />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            {service.quote && (
              <figure className="border-l-2 border-sand pl-6 lg:pl-8">
                <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">
                  « {service.quote.text} »
                </blockquote>
                <figcaption className="mt-4 text-sm text-stone">{service.quote.source}</figcaption>
              </figure>
            )}

            <h2 id="prestations-titre" className="mt-14 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight font-semibold tracking-[-0.03em] first:mt-0">
              Ce que nous réalisons
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {service.offerings.map((o, i) => (
                <Reveal as="li" key={o.title} delay={i * 0.06} className="group rounded-lg border border-line bg-white p-6 transition-colors hover:border-rock">
                  <span aria-hidden className="block size-7 bg-rock transition-transform duration-500 group-hover:rotate-6" style={{ clipPath: TILES[i % 4].clip }} />
                  <h3 className="mt-5 text-lg leading-snug font-semibold">{o.title}</h3>
                  <p className="mt-2 text-[0.98rem] text-stone">{o.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="videos-titre" className="on-dark bg-forest-950 py-28 text-white lg:py-36">
          <div className="container-x">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <SectionLabel tile={service.tile} tone="light">
                  En vidéo
                </SectionLabel>
                <RevealText
                  as="h2"
                  id="videos-titre"
                  text="Sur nos chantiers."
                  className="mt-6 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.03] font-semibold tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <SmartLink href="/realisations" className="group inline-flex items-center gap-2 font-display font-semibold text-sand-300">
                  Toutes les réalisations
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </SmartLink>
              </div>
            </div>
            <ReelsProvider reels={related} scope={`service-${service.slug}`}>
              <ul className="focus-group mt-14 grid gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {related.map((reel) => (
                  <li key={reel.id} className="[&_p]:text-white/70">
                    <ReelCard reel={reel} />
                  </li>
                ))}
              </ul>
            </ReelsProvider>
          </div>
        </section>
      )}

      <section aria-labelledby="autres-titre" className="py-28 lg:py-36">
        <div className="container-x">
          <h2 id="autres-titre" className="text-[clamp(1.8rem,3vw,2.6rem)] leading-tight font-semibold tracking-[-0.03em]">
            Nos autres savoir-faire
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <SmartLink
                  href={`/savoir-faire/${s.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line p-7 transition-colors hover:border-rock hover:bg-mist"
                >
                  <LogoMark highlight={s.tile} className="w-14 text-rock" />
                  <span className="mt-6 font-display text-xl font-semibold group-hover:text-rock">{s.name}</span>
                  <span className="mt-2 text-[0.97rem] text-stone">{s.summary}</span>
                  <ArrowUpRight aria-hidden className="mt-6 size-5 text-rock transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Offices />

      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
