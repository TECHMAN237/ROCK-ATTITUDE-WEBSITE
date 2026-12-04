"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useMotionPrefs } from "@/lib/motion-prefs";

/**
 * Vidéo d'ambiance muette : ne se charge et ne joue que lorsqu'elle est visible,
 * jamais en mode économie de données ni si l'utilisateur demande moins d'animations
 * (l'image d'aperçu reste alors affichée).
 */
export function AutoVideo({
  src,
  poster,
  className,
  label,
}: {
  src: string;
  poster?: string;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { reduced, lightMedia } = useMotionPrefs();
  const allowed = !reduced && !lightMedia;
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !allowed) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setLoaded(true);
      },
      { rootMargin: "160px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [allowed]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !loaded) return;
    if (visible && allowed) el.play().catch(() => {});
    else el.pause();
  }, [visible, allowed, loaded]);

  return (
    <video
      ref={ref}
      className={cn("h-full w-full object-cover", className)}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      src={allowed && loaded ? src : undefined}
    />
  );
}
