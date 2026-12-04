import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description: "Mentions légales et politique de confidentialité du site Rock Atitude.",
  path: "/mentions-legales",
});

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: "Mentions légales", path: "/mentions-legales" },
];

// Liens dans le texte : soulignés en permanence (repérables sans la couleur, WCAG 1.4.1).
const link = "text-rock underline underline-offset-4 hover:decoration-2";

export default function LegalPage() {
  return (
    <>
      <PageHero crumbs={crumbs} label="Informations légales" tile={0} title="Mentions légales." />
      <section className="pb-28 lg:pb-36">
        <div className="container-x">
          <div className="max-w-3xl space-y-12 text-[1.05rem] leading-relaxed text-stone [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_p]:mt-4">
            <div>
              <h2>Éditeur du site</h2>
              <p>
                {site.legalName}
                <br />
                Bureaux : {site.offices.map((o) => `${o.city}, ${o.place}`).join(" ; ")} (Cameroun)
                <br />
                Téléphone :{" "}
                <a className={link} href={site.phone.href}>
                  {site.phone.international}
                </a>
                <br />
                E-mail :{" "}
                <a className={link} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            </div>

            <div>
              <h2>Hébergement</h2>
              <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).</p>
            </div>

            <div>
              <h2>Propriété intellectuelle</h2>
              <p>
                Le logo, les photographies et les vidéos présentés sur ce site appartiennent à {site.legalName}. Toute reproduction sans autorisation écrite est interdite.
              </p>
              {site.credit && <p>Conception et réalisation du site : {site.credit}.</p>}
            </div>

            <div>
              <h2>Données personnelles</h2>
              <p>
                Les informations saisies dans le formulaire de contact (nom, téléphone, e-mail, ville, message) servent uniquement à répondre à votre demande. Elles sont transmises par e-mail à {site.legalName} via le service d'envoi Resend, et ne sont ni revendues ni utilisées à des fins publicitaires.
              </p>
              <p>
                Pour demander l'accès, la rectification ou la suppression de vos données, écrivez à{" "}
                <a className={link} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2>Cookies et services tiers</h2>
              <p>
                Ce site ne dépose aucun cookie publicitaire ni de mesure d'audience. Les cartes Google Maps de la page Contact ne se chargent que si vous cliquez pour les afficher. Les liens WhatsApp et Facebook ouvrent ces services, soumis à leurs propres politiques de confidentialité.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
