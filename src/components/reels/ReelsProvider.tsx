"use client";

/**
 * Visionneuse vidéo inspirée de « MorphingDialog » — Motion Primitives (ibelick/motion-primitives, MIT) :
 * la carte se transforme en lecteur plein écran (layoutId partagé).
 * Clavier : Échap pour fermer, flèches pour naviguer. Le focus revient sur la carte d'origine.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { formatDuration, reelCategories, type Reel } from "@/content/media";
import { whatsappLink, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FacebookIcon } from "@/components/ui/Icons";
import { SLAB_CLIPS } from "@/lib/tiles";
import { useLenis } from "@/components/layout/SmoothScroll";

type Ctx = { open: (id: string, trigger?: HTMLElement | null) => void; scope: string };
const ReelsContext = createContext<Ctx | null>(null);

export function useReels() {
  const ctx = useContext(ReelsContext);
  if (!ctx) throw new Error("useReels doit être utilisé dans <ReelsProvider>");
  return ctx;
}

export function ReelsProvider({ reels, scope, children }: { reels: Reel[]; scope: string; children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const index = reels.findIndex((r) => r.id === activeId);
  const active = index >= 0 ? reels[index] : null;

  const open = useCallback((id: string, trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? (document.activeElement as HTMLElement | null);
    setActiveId(id);
  }, []);
  const close = useCallback(() => setActiveId(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setActiveId(reels[(index + dir + reels.length) % reels.length].id),
    [index, reels],
  );

  useEffect(() => {
    if (!active) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [active, close, step, lenis]);

  useEffect(() => {
    if (activeId === null) triggerRef.current?.focus({ preventScroll: true });
  }, [activeId]);

  const value = useMemo(() => ({ open, scope }), [open, scope]);
  const category = active ? reelCategories.find((c) => c.id === active.category)?.label : "";

  return (
    <ReelsContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {active && (
          <m.div
            key="reel-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reel-dialog-title"
            className="on-dark fixed inset-0 z-[80] overflow-y-auto"
          >
            <m.div
              className="fixed inset-0 bg-forest-950/94 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <div className="pointer-events-none relative flex min-h-full items-center justify-center p-4 pt-20 sm:p-8">
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Fermer la vidéo"
                className="pointer-events-auto fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-10 grid size-12 place-items-center rounded-full bg-white text-forest transition-transform hover:scale-105"
              >
                <X aria-hidden className="size-5" />
              </button>

              <div className="pointer-events-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12">
                <m.div
                  layoutId={`${scope}-${active.id}`}
                  className="relative mx-auto aspect-[9/16] h-[min(72svh,740px)] overflow-hidden bg-black"
                  style={{ clipPath: SLAB_CLIPS.card }}
                  transition={{ type: "spring", stiffness: 210, damping: 28 }}
                >
                  <video
                    key={active.id}
                    src={active.video}
                    poster={active.poster?.src}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    aria-label={`Vidéo : ${active.title}`}
                  />
                </m.div>

                <m.div
                  key={`txt-${active.id}`}
                  className="text-white"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                >
                  <p className="font-display text-sm text-sand-300">{category}</p>
                  <h2 id="reel-dialog-title" className="mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.05] font-semibold">
                    {active.title}
                  </h2>
                  <p className="mt-4 max-w-md text-white/75">{active.caption}</p>
                  <p className="mt-4 text-sm text-white/50">
                    Durée {formatDuration(active.duration)} · environ {active.sizeMb.toLocaleString("fr-FR")} Mo
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button
                      href={whatsappLink(`Bonjour Rock Atitude, j'ai vu la vidéo « ${active.title} » et je souhaite un devis.`)}
                      external
                      variant="whatsapp"
                      whatsapp
                    >
                      Un projet similaire ?
                    </Button>
                    <a
                      href={site.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-2 py-3 text-sm text-white/75 underline-offset-4 hover:text-white hover:underline"
                    >
                      <FacebookIcon className="size-4" /> Plus de vidéos sur Facebook
                    </a>
                  </div>
                  {reels.length > 1 && (
                    <div className="mt-10 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Vidéo précédente"
                        className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-forest"
                      >
                        <ChevronLeft aria-hidden className="size-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Vidéo suivante"
                        className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-forest"
                      >
                        <ChevronRight aria-hidden className="size-5" />
                      </button>
                      <span className="ml-2 text-sm text-white/55 tabular-nums">
                        {index + 1} / {reels.length}
                      </span>
                    </div>
                  )}
                </m.div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </ReelsContext.Provider>
  );
}
