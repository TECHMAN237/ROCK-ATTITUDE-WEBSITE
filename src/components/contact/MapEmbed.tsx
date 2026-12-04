"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Carte Google chargée uniquement à la demande : aucun traceur tiers ni poids inutile
 * tant que le visiteur n'a pas cliqué.
 */
export function MapEmbed({ query, city }: { query: string; city: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-mist">
      {loaded ? (
        <iframe
          title={`Carte : bureau Rock Atitude de ${city}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full bg-white text-rock shadow-sm transition-transform group-hover:scale-110">
            <MapPin aria-hidden className="size-6" />
          </span>
          <span className="font-display font-semibold">Afficher la carte de {city}</span>
          <span className="max-w-xs text-sm text-stone">La carte est fournie par Google Maps et se charge seulement si vous cliquez.</span>
        </button>
      )}
    </div>
  );
}
