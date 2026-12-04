import { MapPin, Navigation, Phone } from "lucide-react";
import { mapsLink, site, whatsappLink } from "@/content/site";
import { TILES } from "@/lib/tiles";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Bureaux de Yaoundé et Douala, avec itinéraire et contacts directs. */
export function Offices({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby="bureaux-titre" className="relative overflow-hidden bg-sand-100 py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel tile={3}>Où nous trouver</SectionLabel>
            <RevealText
              as={Heading}
              id="bureaux-titre"
              text="Partout au Cameroun, depuis Yaoundé et Douala."
              className="mt-6 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.03] font-semibold tracking-[-0.035em]"
            />
          </div>
          <p className="text-[1.08rem] text-stone lg:col-span-4">Nous travaillons sur tout le territoire camerounais.</p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {site.offices.map((office, i) => (
            <Reveal as="li" key={office.id} delay={i * 0.1} className="group relative overflow-hidden rounded-lg bg-white p-8 sm:p-10">
              <span
                aria-hidden
                className="absolute -top-6 -right-6 size-40 bg-rock/8 transition-transform duration-700 ease-[var(--ease-stone)] group-hover:scale-110 group-hover:rotate-6"
                style={{ clipPath: TILES[i === 0 ? 2 : 3].clip }}
              />
              <p className="flex items-center gap-2 text-sm text-stone">
                <MapPin aria-hidden className="size-4 text-rock" /> Bureau
              </p>
              <h3 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-none font-semibold tracking-[-0.03em]">{office.city}</h3>
              <p className="mt-3 text-[1.08rem] text-stone">{office.place}</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem] font-medium">
                <a
                  href={mapsLink(office.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-rock underline-offset-4 hover:underline"
                >
                  <Navigation aria-hidden className="size-4" /> Itinéraire
                  <span className="sr-only"> vers le bureau de {office.city} (Google Maps, nouvel onglet)</span>
                </a>
                <a href={site.phone.href} className="inline-flex items-center gap-2 text-ink underline-offset-4 hover:underline">
                  <Phone aria-hidden className="size-4" /> {site.phone.display}
                </a>
                <a
                  href={whatsappLink(`Bonjour Rock Atitude, je souhaite contacter le bureau de ${office.city}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ink underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon className="size-4 text-whatsapp" /> WhatsApp
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
