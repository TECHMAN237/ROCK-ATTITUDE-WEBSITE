import { LogoMark } from "@/components/brand/Logo";
import { Marquee } from "@/components/ui/Marquee";

/** Prestations citées dans les publications de l'entreprise. */
const items = [
  "Piscines sur mesure",
  "Cascades artificielles",
  "Murs d'eau",
  "Jets d'eau",
  "Fontaines rocheuses",
  "Rochers artificiels",
  "Arbres artificiels",
  "Aménagement paysager",
  "Entretien de l'eau",
];

export function ServicesMarquee() {
  return (
    <div className="relative -rotate-[1.2deg] bg-rock py-5 text-white shadow-[0_20px_50px_-30px_rgba(0,128,79,.6)]">
      <Marquee label={`Nos prestations : ${items.join(", ")}`} duration={46} gap="2.5rem">
        {items.map((item) => (
          <span key={item} className="flex items-center gap-10 font-display text-[clamp(1.2rem,2.2vw,1.9rem)] font-semibold whitespace-nowrap">
            {item}
            <LogoMark className="w-9 text-white/45" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
