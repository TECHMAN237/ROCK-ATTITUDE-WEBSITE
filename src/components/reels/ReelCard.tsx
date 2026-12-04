"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Play } from "lucide-react";
import { formatDuration, reelCategories, type Reel } from "@/content/media";
import { SLAB_CLIPS, TILES } from "@/lib/tiles";
import { cn } from "@/lib/utils";
import { useFinePointer, useMotionPrefs } from "@/lib/motion-prefs";
import { useReels } from "./ReelsProvider";

/** Carte vidéo verticale. Survol (souris) : aperçu muet après un court délai. Clic : visionneuse. */
export function ReelCard({ reel, className, sizes = "(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 72vw" }: { reel: Reel; className?: string; sizes?: string }) {
  const { open, scope } = useReels();
  const fine = useFinePointer();
  const { reduced, lightMedia } = useMotionPrefs();
  const [preview, setPreview] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const canPreview = fine && !reduced && !lightMedia;
  const category = reelCategories.find((c) => c.id === reel.category)?.label;

  return (
    <article className={cn("focus-card group relative", className)}>
      <button
        type="button"
        data-cursor="Lire"
        onClick={(e) => open(reel.id, e.currentTarget)}
        onMouseEnter={() => {
          if (!canPreview) return;
          timer.current = window.setTimeout(() => setPreview(true), 280);
        }}
        onMouseLeave={() => {
          window.clearTimeout(timer.current);
          setPreview(false);
        }}
        className="block w-full text-left"
      >
        <m.div
          layoutId={`${scope}-${reel.id}`}
          className="relative aspect-[9/16] overflow-hidden bg-forest"
          style={{ clipPath: SLAB_CLIPS.card }}
        >
          {reel.poster ? (
            <Image
              src={reel.poster.src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-[900ms] ease-[var(--ease-stone)] group-hover:scale-[1.05]"
            />
          ) : (
            <video
              src={`${reel.video}#t=1`}
              preload="metadata"
              muted
              playsInline
              aria-hidden
              tabIndex={-1}
              className="h-full w-full object-cover"
            />
          )}
          <AnimatePresence>
            {preview && (
              <m.video
                key="preview"
                src={reel.video}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden
                tabIndex={-1}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            )}
          </AnimatePresence>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" />
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center text-white transition-transform duration-500 ease-[var(--ease-stone)] group-hover:scale-110"
          >
            <span className="absolute inset-0 bg-rock/90" style={{ clipPath: TILES[2].clip }} />
            <Play className="relative ml-1 size-6 fill-current" />
          </span>
          {/* Ordre du DOM = nom accessible (« Lire la vidéo : titre, catégorie, durée ») ; l'affichage est réordonné en CSS. */}
          <span className="absolute inset-x-5 bottom-5 flex flex-col-reverse text-white">
            <span className="sr-only">Lire la vidéo : </span>
            <span className="mt-1.5 block font-display text-lg leading-tight font-semibold">{reel.title}</span>
            <span className="block font-display text-xs text-sand-300">
              <span className="sr-only">, catégorie </span>
              {category}
            </span>
          </span>
          <span className="absolute top-4 left-5 rounded-full bg-white/90 px-2.5 py-1 font-display text-xs font-semibold text-forest tabular-nums">
            <span className="sr-only">, durée </span>
            {formatDuration(reel.duration)}
          </span>
        </m.div>
      </button>
      <p className="mt-4 line-clamp-2 px-1 text-[0.95rem] text-stone">{reel.caption}</p>
    </article>
  );
}
