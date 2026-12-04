/**
 * Charge Poppins (police du logo) pour les images générées (Open Graph, icône Apple).
 * En cas d'échec réseau au build, l'image est générée avec la police par défaut.
 */
export async function loadPoppins(weight: 600 | 700) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Poppins:wght@${weight}&display=swap`, {
        signal: AbortSignal.timeout(8000),
      })
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const data = await (await fetch(url, { signal: AbortSignal.timeout(8000) })).arrayBuffer();
    return { name: "Poppins", data, weight, style: "normal" as const };
  } catch {
    return null;
  }
}
