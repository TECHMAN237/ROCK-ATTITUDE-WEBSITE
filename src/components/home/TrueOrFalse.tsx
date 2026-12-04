"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { RotateCcw } from "lucide-react";
import { quiz } from "@/content/services";
import { SLAB_CLIPS } from "@/lib/tiles";
import { cn } from "@/lib/utils";
import { Lens } from "@/components/ui/Lens";
import { Spotlight } from "@/components/ui/Spotlight";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";

type Answer = "naturel" | "artificiel";

/** Signature interactive : le visiteur devine si le décor est naturel ou reproduit. */
export function TrueOrFalse() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const answered = Object.keys(answers).length;
  const score = Object.values(answers).filter((a) => a === "artificiel").length;
  const finished = answered === quiz.length;

  return (
    <section id="vrai-ou-faux" aria-labelledby="vrai-ou-faux-titre" className="on-dark relative overflow-hidden bg-forest-950 text-white">
      <Spotlight className="py-28 lg:py-36">
        <div className="container-x relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel tile={2} tone="light">
                Notre signature
              </SectionLabel>
              <RevealText
                as="h2"
                text="Vrai ou faux ?"
                className="mt-6 text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[1.12rem] text-white/75">
                Rock Atitude reproduit la nature : rochers, reliefs, troncs. Observez chaque décor de près, puis faites votre choix.
              </p>
              <p className="mt-3 hidden text-sm text-white/50 lg:block">Survolez une image pour l'inspecter à la loupe.</p>
            </div>
          </div>

          <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {quiz.map((q, i) => {
              const answer = answers[q.id];
              return (
                <m.li
                  key={q.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                  className={cn(i === 1 && "md:mt-16")}
                >
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden bg-forest" style={{ clipPath: i % 2 ? SLAB_CLIPS.cardAlt : SLAB_CLIPS.card }}>
                      <Lens zoom={2.2} size={160}>
                        <div className="relative aspect-[4/5]">
                          <Image src={q.image.src} alt={q.image.alt} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
                        </div>
                      </Lens>
                      <AnimatePresence>
                        {answer && (
                          <m.div
                            className={cn(
                              "absolute inset-0 z-20 flex flex-col justify-end p-6",
                              answer === "artificiel" ? "bg-rock/88" : "bg-sand-700/90",
                            )}
                            initial={{ clipPath: "inset(100% 0 0 0)" }}
                            animate={{ clipPath: "inset(0% 0 0 0)" }}
                            exit={{ clipPath: "inset(100% 0 0 0)" }}
                            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                          >
                            <p className="font-display text-[2.6rem] leading-none font-semibold tracking-tight">
                              {answer === "artificiel" ? "Bien vu !" : "Raté !"}
                            </p>
                            <p className="mt-3 text-white/90">{q.reveal}</p>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <figcaption className="mt-6">
                      <p className="font-display text-lg leading-snug font-semibold">{q.question}</p>
                      <div className="mt-4 flex gap-3" role="group" aria-label={`Réponse : ${q.question}`}>
                        {(["naturel", "artificiel"] as const).map((choice) => (
                          <button
                            key={choice}
                            type="button"
                            aria-pressed={answer === choice}
                            disabled={Boolean(answer)}
                            onClick={() => setAnswers((a) => ({ ...a, [q.id]: choice }))}
                            className={cn(
                              "-skew-x-[8deg] rounded-[5px] px-5 py-2.5 font-display text-sm font-semibold capitalize transition-colors",
                              answer === choice
                                ? "bg-white text-forest"
                                : "shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.4)] hover:bg-white/10 disabled:opacity-40",
                            )}
                          >
                            <span className="inline-block skew-x-[8deg]">{choice === "naturel" ? "Naturel" : "Reproduit"}</span>
                          </button>
                        ))}
                      </div>
                    </figcaption>
                  </figure>
                </m.li>
              );
            })}
          </ul>

          <div aria-live="polite" className="mt-16 min-h-[3.5rem]">
            <AnimatePresence>
              {finished && (
                <m.div
                  className="flex flex-col gap-6 border-t border-white/15 pt-10 md:flex-row md:items-center md:justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-tight font-semibold">
                    {score} sur {quiz.length}. <span className="text-sand-300">Tout était reproduit.</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button href="/savoir-faire/reproduction-artificielle-nature" variant="light" arrow>
                      La reproduction artificielle
                    </Button>
                    <button
                      type="button"
                      onClick={() => setAnswers({})}
                      className="inline-flex items-center gap-2 px-3 py-3 text-sm text-white/70 hover:text-white"
                    >
                      <RotateCcw aria-hidden className="size-4" /> Rejouer
                    </button>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Spotlight>
    </section>
  );
}
