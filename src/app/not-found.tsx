import type { Metadata } from "next";
import { LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[86svh] items-center overflow-hidden pt-32 pb-20">
      <LogoMark highlight={1} className="pointer-events-none absolute -right-[10vw] bottom-0 w-[70vw] max-w-[900px] text-rock opacity-[0.08]" />
      <div className="container-x relative">
        <p className="font-display text-sm font-medium text-sand-700">Erreur 404</p>
        <h1 className="mt-6 max-w-[14ch] text-[clamp(2.8rem,7vw,6rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
          Ce chemin de pierres s'arrête ici.
        </h1>
        <p className="mt-6 max-w-lg text-[1.12rem] text-stone">
          La page demandée n'existe pas ou a été déplacée. Reprenez le chemin depuis l'accueil, ou écrivez-nous directement.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" arrow>
            Retour à l'accueil
          </Button>
          <Button href={whatsappLink()} external variant="outline" whatsapp>
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
