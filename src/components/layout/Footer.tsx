import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { mapsLink, site, whatsappLink } from "@/content/site";
import { services } from "@/content/services";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { RevealText } from "@/components/ui/RevealText";
import { DotPattern } from "@/components/ui/DotPattern";
import { SmartLink } from "./SmartLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-forest-950 text-white">
      <DotPattern className="text-white/[0.06] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="container-x relative pt-24 pb-16 lg:pt-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-5 font-display text-sm text-sand-300">{site.tagline}</p>
            <RevealText
              as="p"
              text="Ensemble, donnons vie à vos projets."
              className="font-display text-[clamp(2.4rem,6vw,5.4rem)] leading-[1] font-semibold tracking-[-0.035em]"
            />
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button href="/contact" variant="light" arrow>
              Demander un devis
            </Button>
            <Button href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")} external variant="ghost-light" whatsapp>
              WhatsApp
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-white/12 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[0.97rem] leading-relaxed text-white/70">{site.positioning}</p>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:border-white hover:bg-white hover:text-forest"
            >
              <FacebookIcon className="size-4" /> Suivre nos chantiers sur Facebook
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>

          <nav aria-label="Savoir-faire" className="lg:col-span-3">
            <h2 className="font-display text-sm font-medium text-sand-300">Savoir-faire</h2>
            <ul className="mt-5 space-y-3 text-[0.97rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <SmartLink href={`/savoir-faire/${s.slug}`} className="text-white/80 transition-colors hover:text-white">
                    {s.name}
                  </SmartLink>
                </li>
              ))}
              <li>
                <SmartLink href="/realisations" className="text-white/80 transition-colors hover:text-white">
                  Réalisations en vidéo
                </SmartLink>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-medium text-sand-300">Contact</h2>
            <ul className="mt-5 space-y-3 text-[0.97rem]">
              <li>
                <a href={site.phone.href} className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                  <Phone aria-hidden className="size-4" /> {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all text-white/80 hover:text-white">
                  <Mail aria-hidden className="size-4 shrink-0" /> E-mail
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-medium text-sand-300">Nos bureaux</h2>
            <ul className="mt-5 space-y-4 text-[0.97rem]">
              {site.offices.map((o) => (
                <li key={o.id}>
                  <a
                    href={mapsLink(o.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex gap-2 text-white/80 hover:text-white"
                  >
                    <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                    <span>
                      <span className="font-semibold text-white">{o.city}</span>
                      <br />
                      {o.place}
                      <ArrowUpRight aria-hidden className="ml-1 inline size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="sr-only"> (itinéraire, nouvel onglet)</span>
                  </a>
                </li>
              ))}
              <li className="text-sm text-white/55">Interventions sur tout le territoire camerounais.</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/12 pt-8 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <SmartLink href="/mentions-legales" className="hover:text-white">
              Mentions légales
            </SmartLink>
            {site.credit && <span>Site conçu par {site.credit}</span>}
          </div>
        </div>
      </div>

      <LogoMark className="pointer-events-none relative -mb-[4%] w-full px-[4vw] text-white opacity-[0.05]" />
    </footer>
  );
}
