import Image from "next/image";
import { images } from "@/content/media";
import { TILES } from "@/lib/tiles";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScrollTextReveal } from "@/components/ui/ScrollTextReveal";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { Reveal } from "@/components/ui/Reveal";

/** Faits vérifiables, relevés sur la page Facebook officielle. */
const facts = [
  { value: 2, label: "bureaux, à Yaoundé et à Douala" },
  { value: 4, label: "savoir-faire, de l'eau à la roche" },
  { value: 4700, suffix: "+", label: "abonnés suivent nos chantiers sur Facebook" },
];

export function Manifesto() {
  return (
    <section id="univers" aria-labelledby="univers-titre" className="relative py-28 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal as="figure" className="lg:sticky lg:top-32">
            <div className="relative aspect-[62/76] w-full max-w-[380px] overflow-hidden bg-forest" style={{ clipPath: TILES[0].clip }}>
              <Image
                src={images.giletChantier.src}
                alt={images.giletChantier.alt}
                fill
                sizes="(min-width: 1024px) 28vw, 80vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <figcaption className="mt-5 max-w-[340px] text-[0.95rem] text-stone">
              « Chez vous un site paradisiaque » : notre promesse, imprimée jusque sur nos gilets de chantier.
            </figcaption>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <SectionLabel tile={0}>L'univers Rock Atitude</SectionLabel>
          <h2 id="univers-titre" className="sr-only">
            L'univers Rock Atitude
          </h2>
          <ScrollTextReveal
            className="mt-8 font-display text-[clamp(1.75rem,3.5vw,3.2rem)] leading-[1.16] font-semibold tracking-[-0.03em] text-ink"
            text="Bienvenue dans l'univers de Rock Atitude, votre spécialiste en aménagements paysagers, aquatiques et reproduction artificielle de la nature au Cameroun. Donnez vie à vos rêves d'espaces uniques."
            highlight={["paysagers", "aquatiques", "artificielle", "nature"]}
          />

          <dl className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-6 lg:p-8">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <NumberTicker
                    value={f.value}
                    suffix={f.suffix}
                    className="block font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-none font-semibold tracking-[-0.04em] text-rock tabular-nums"
                  />
                  <span className="mt-3 block text-[0.97rem] text-stone">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
