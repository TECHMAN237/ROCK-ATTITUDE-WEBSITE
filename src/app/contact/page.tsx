import type { Metadata } from "next";
import { Suspense } from "react";
import { Compass, Mail, MapPin, Phone } from "lucide-react";
import { mapsLink, site, whatsappLink } from "@/content/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/page/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Ripple } from "@/components/ui/Ripple";

export const metadata: Metadata = pageMetadata({
  title: "Contact et devis",
  description:
    "Demandez un devis à Rock Atitude : piscines, cascades artificielles, rochers et aménagement paysager. WhatsApp et téléphone au 658 20 13 67, bureaux à Yaoundé et Douala.",
  path: "/contact",
  keywords: ["devis piscine Yaoundé", "devis cascade artificielle", "contact Rock Atitude"],
});

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        label="Contact"
        tile={3}
        title="Parlons de votre projet."
        lead="Pour toute demande d'information ou de devis, écrivez-nous sur WhatsApp, appelez-nous ou remplissez le formulaire ci-dessous."
      />

      <section aria-label="Nous contacter" className="pb-28 lg:pb-36">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.7rem,2.6vw,2.3rem)] leading-tight font-semibold tracking-[-0.03em]">Formulaire de demande</h2>
            <div className="mt-8">
              <Suspense fallback={<div className="h-[640px] animate-pulse rounded-lg bg-mist" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>

          <aside aria-label="Contacts directs" className="space-y-6 lg:col-span-5">
            <a
              href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group on-dark relative block overflow-hidden rounded-lg bg-forest p-8 text-white"
            >
              <span className="relative grid size-14 place-items-center rounded-full bg-whatsapp">
                <Ripple className="text-leaf" />
                <WhatsAppIcon className="relative size-7" />
              </span>
              <span className="mt-6 block font-display text-2xl font-semibold">Le plus rapide : WhatsApp</span>
              <span className="mt-2 block text-white/75">{site.whatsapp.display}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-sand-300 group-hover:underline">
                Ouvrir la conversation
              </span>
              <span className="sr-only"> (nouvel onglet)</span>
            </a>

            <ul className="divide-y divide-line rounded-lg border border-line">
              <li>
                <a href={site.phone.href} className="flex items-center gap-4 p-6 transition-colors hover:bg-mist">
                  <Phone aria-hidden className="size-5 text-rock" />
                  <span>
                    <span className="block text-sm text-stone">Téléphone</span>
                    <span className="font-display text-lg font-semibold">{site.phone.international}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 p-6 transition-colors hover:bg-mist">
                  <Mail aria-hidden className="size-5 shrink-0 text-rock" />
                  <span className="min-w-0">
                    <span className="block text-sm text-stone">E-mail</span>
                    <span className="block font-display text-lg font-semibold break-all">{site.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 p-6">
                <Compass aria-hidden className="size-5 text-rock" />
                <span>
                  <span className="block text-sm text-stone">Zone d'intervention</span>
                  <span className="font-display text-lg font-semibold">{site.serviceArea}</span>
                </span>
              </li>
            </ul>

            {site.offices.map((office) => (
              <div key={office.id}>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <MapPin aria-hidden className="size-5 text-rock" /> {office.city}
                </h2>
                <p className="mt-1 text-stone">{office.place}</p>
                <div className="mt-4">
                  <MapEmbed query={office.mapsQuery} city={office.city} />
                </div>
                <a
                  href={mapsLink(office.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-medium text-rock underline-offset-4 hover:underline"
                >
                  Ouvrir l'itinéraire dans Google Maps<span className="sr-only"> (nouvel onglet)</span>
                </a>
              </div>
            ))}
          </aside>
        </div>
      </section>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
