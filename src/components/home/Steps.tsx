import { steps } from "@/content/services";
import { LogoMark } from "@/components/brand/Logo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { TracingBeam } from "@/components/ui/TracingBeam";
import { Reveal } from "@/components/ui/Reveal";

/** Comment se déroule un projet : quatre pas, comme les quatre pierres du logo. */
export function Steps() {
  return (
    <section aria-labelledby="methode-titre" className="py-28 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel tile={1}>Comment ça se passe</SectionLabel>
            <RevealText
              as="h2"
              id="methode-titre"
              text="Quatre pas jusqu'à votre site paradisiaque."
              className="mt-6 text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.03] font-semibold tracking-[-0.035em]"
            />
            <p className="mt-6 max-w-md text-[1.08rem] text-stone">
              Un chemin simple, pierre après pierre, du premier message à l'entretien.
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <TracingBeam>
            <ol className="space-y-14 lg:space-y-20">
              {steps.map((step, i) => (
                <Reveal as="li" key={step.title} className="relative">
                  <span aria-hidden className="absolute top-1.5 -left-10 grid size-6 place-items-center rounded-full bg-white ring-2 ring-rock sm:-left-14 sm:size-8">
                    <span className="size-2 rotate-12 bg-rock sm:size-2.5" />
                  </span>
                  <LogoMark highlight={i} className="w-16 text-rock" />
                  <h3 className="mt-5 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight font-semibold">
                    <span className="sr-only">Étape {i + 1} : </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[1.06rem] text-stone">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </TracingBeam>
        </div>
      </div>
    </section>
  );
}
