"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { reelCategories, reels, type ReelCategory } from "@/content/media";
import { cn } from "@/lib/utils";
import { ReelsProvider } from "./ReelsProvider";
import { ReelCard } from "./ReelCard";

/** Galerie filtrable : les cartes se réorganisent avec des animations de mise en page (Motion layout). */
export function ReelsGallery() {
  const [filter, setFilter] = useState<ReelCategory | "tout">("tout");
  const list = filter === "tout" ? reels : reels.filter((r) => r.category === filter);

  return (
    <ReelsProvider reels={list} scope="galerie">
      <LayoutGroup>
        <div role="group" aria-label="Filtrer les réalisations" className="flex flex-wrap gap-2">
          {reelCategories.map((c) => {
            const count = c.id === "tout" ? reels.length : reels.filter((r) => r.category === c.id).length;
            const on = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "relative rounded-full px-5 py-2.5 font-display text-sm font-medium transition-colors",
                  on ? "text-white" : "text-ink hover:text-rock",
                )}
              >
                {on && (
                  <m.span
                    layoutId="filtre-actif"
                    className="absolute inset-0 rounded-full bg-rock"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {!on && <span aria-hidden className="absolute inset-0 rounded-full border border-line" />}
                <span className="relative">
                  {c.label} <span className={cn("tabular-nums", on ? "text-white/75" : "text-stone")}>({count})</span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {list.length} vidéo{list.length > 1 ? "s" : ""} affichée{list.length > 1 ? "s" : ""}
        </p>

        <m.ul layout className="focus-group mt-12 grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((reel) => (
              <m.li
                key={reel.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ReelCard reel={reel} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      </LayoutGroup>
    </ReelsProvider>
  );
}
