import type { Metadata, Viewport } from "next";
import { DM_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Cursor } from "@/components/layout/Cursor";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

/** Poppins : la police du logo. DM Sans : celle des visuels promotionnels de la marque. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Aménagements paysagers, piscines et cascades au Cameroun`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Rock Atitude",
    "paysagiste Cameroun",
    "paysagiste Yaoundé",
    "piscine Yaoundé",
    "piscine Douala",
    "cascade artificielle",
    "mur d'eau",
    "rochers artificiels",
    "arbres artificiels",
    "aménagement extérieur",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#00804f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Avant le premier rendu : prépare les animations d'entrée sans flash, et saute l'intro déjà vue. */
const bootScript = `(function(){var d=document.documentElement;var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;try{if(sessionStorage.getItem('ra-intro'))d.classList.add('intro-seen')}catch(e){}if(r){d.classList.add('intro-seen')}else{d.classList.add('js-motion')}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${poppins.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="grain">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <Providers>
          <IntroLoader />
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <WhatsAppFab />
          <Cursor />
        </Providers>
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
