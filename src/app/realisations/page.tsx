import type { Metadata } from "next";
import { site, whatsappLink } from "@/content/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/page/PageHero";
import { ReelsGallery } from "@/components/reels/ReelsGallery";
import { Button } from "@/components/ui/Button";
import { FacebookIcon } from "@/components/ui/Icons";

export const metadata: Metadata = pageMetadata({
  title: "Réalisations en vidéo",
  description:
    "Piscines privées, cascades artificielles, rochers et chantiers : les réalisations de Rock Atitude au Cameroun, en vidéo.",
  path: "/realisations",
  keywords: ["réalisations piscine Cameroun", "cascade artificielle vidéo", "Rock Atitude chantiers"],
});

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: "Réalisations", path: "/realisations" },
];

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        label="Réalisations"
        tile={3}
        title="Nos chantiers, en vidéo."
        lead="Piscines privées, cascades artificielles, rochers reproduits et coulisses de chantier : nos réalisations telles que nous les partageons avec nos abonnés."
      />

      <section aria-label="Galerie vidéo" className="pb-28 lg:pb-36">
        <div className="container-x">
          <ReelsGallery />

          <div className="mt-24 flex flex-col gap-8 rounded-lg bg-mist p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-tight font-semibold tracking-[-0.03em]">
                Nos nouveaux chantiers sont publiés sur Facebook.
              </p>
              <p className="mt-3 text-stone">Plus de 4 700 personnes suivent déjà la page Rock Atitude.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 -skew-x-[8deg] items-center rounded-[5px] bg-[#1877f2] px-6 font-display text-[0.95rem] font-semibold text-white transition-colors hover:bg-forest"
              >
                <span className="inline-flex skew-x-[8deg] items-center gap-2.5">
                  <FacebookIcon className="size-4" /> Suivre la page
                </span>
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
              <Button href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")} external variant="whatsapp" whatsapp>
                Demander un devis
              </Button>
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
