/** Carte Google Maps intégrée, chargée en différé quand elle approche de l'écran. */
export function MapEmbed({ query, city }: { query: string; city: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-mist">
      <iframe
        title={`Plan d'accès : bureau Rock Atitude de ${city}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=fr&z=15&output=embed`}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
