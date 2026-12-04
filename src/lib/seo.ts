import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Service } from "@/content/services";
import { absoluteUrl } from "./utils";

export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    // L'objet openGraph d'une page remplace celui de la racine : l'image de partage doit donc être redonnée ici.
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [OG_IMAGE.url] },
  };
}

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} : ${site.tagline}`,
};

/** Entreprise locale (schema.org), avec ses deux bureaux. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": absoluteUrl("/#entreprise"),
    name: site.name,
    legalName: site.legalName,
    description: site.positioning,
    slogan: site.tagline,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/media/brand/logo-rock-atitude.jpg"),
    image: absoluteUrl("/opengraph-image"),
    telephone: site.phone.international.replace(/\s/g, ""),
    email: site.email,
    priceRange: "€€",
    areaServed: { "@type": "Country", name: "Cameroun" },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.offices[0].place,
      addressLocality: site.offices[0].city,
      addressCountry: "CM",
    },
    location: site.offices.map((o) => ({
      "@type": "Place",
      name: `${site.name} ${o.city}`,
      address: { "@type": "PostalAddress", streetAddress: o.place, addressLocality: o.city, addressCountry: "CM" },
    })),
    sameAs: [site.social.facebook, site.social.instagram].filter(Boolean),
    knowsAbout: [
      "Architecture paysagère",
      "Aménagement extérieur",
      "Cascade artificielle",
      "Mur d'eau",
      "Rochers artificiels",
      "Arbres artificiels",
      "Construction de piscine",
      "Entretien de piscine",
    ],
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.name,
    url: absoluteUrl(`/savoir-faire/${service.slug}`),
    areaServed: { "@type": "Country", name: "Cameroun" },
    provider: { "@id": absoluteUrl("/#entreprise") },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.name,
      itemListElement: service.offerings.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o.title, description: o.text },
      })),
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
