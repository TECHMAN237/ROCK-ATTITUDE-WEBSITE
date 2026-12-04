"use client";

import Image from "next/image";
import { useEffect, type ReactNode } from "react";
import { m, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { images } from "@/content/media";
import { TILES, tileFrame } from "@/lib/tiles";
import { AutoVideo } from "@/components/media/AutoVideo";
import { useFinePointer, useMotionPrefs } from "@/lib/motion-prefs";

/** Profondeur de parallaxe (px) de chaque dalle au mouvement de la souris. */
const DEPTH = [16, 30, 9, 21];

function TileLayer({ index, mx, my, children }: { index: number; mx: MotionValue<number>; my: MotionValue<number>; children: ReactNode }) {
  const x = useTransform(mx, (v) => v * DEPTH[index]);
  const y = useTransform(my, (v) => v * DEPTH[index]);
  const tile = TILES[index];
  // Couche externe animée par GSAP (entrée, défilement), couche interne par Motion (souris) : pas de conflit de transform.
  return (
    <div data-hero-tile={index} className="absolute" style={tileFrame(tile)}>
      <m.div className="h-full w-full" style={{ x, y }}>
        <div className="relative h-full w-full overflow-hidden bg-forest" style={{ clipPath: tile.clip }}>
          <div data-hero-tile-inner className="absolute inset-0">
            {children}
          </div>
        </div>
      </m.div>
    </div>
  );
}

export function HeroTiles() {
  const fine = useFinePointer();
  const { reduced } = useMotionPrefs();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!fine || reduced) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduced, rawX, rawY]);

  return (
    <div data-hero-tiles className="relative aspect-[245/128] w-full">
      <TileLayer index={0} mx={mx} my={my}>
        <Image src={images.cascadeBassin.src} alt={images.cascadeBassin.alt} fill sizes="(min-width: 1024px) 22vw, 30vw" className="object-cover" priority />
      </TileLayer>
      <TileLayer index={1} mx={mx} my={my}>
        <Image src={images.rocherLaterite.src} alt={images.rocherLaterite.alt} fill sizes="(min-width: 1024px) 12vw, 16vw" className="object-cover" />
      </TileLayer>
      <TileLayer index={2} mx={mx} my={my}>
        <Image src={images.piscineEau.src} alt={images.piscineEau.alt} fill sizes="(min-width: 1024px) 34vw, 48vw" className="object-cover" priority />
        <AutoVideo src="/media/videos/entretien-eau-piscine.mp4" label="Eau de piscine en mouvement" className="absolute inset-0" />
      </TileLayer>
      <TileLayer index={3} mx={mx} my={my}>
        <Image src={images.rochersChantier.src} alt={images.rochersChantier.alt} fill sizes="(min-width: 1024px) 30vw, 40vw" className="object-cover" />
      </TileLayer>
    </div>
  );
}
