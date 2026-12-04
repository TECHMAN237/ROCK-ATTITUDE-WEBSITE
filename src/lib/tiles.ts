/**
 * Géométrie des quatre dalles du logo Rock Atitude, relevée au pixel près
 * sur la photo de profil officielle (720 × 720) puis ramenée à l'origine.
 * Repère : 245 × 128 unités.
 */

export const MARK_WIDTH = 245;
export const MARK_HEIGHT = 128;

export type Tile = {
  /** Tracé SVG dans le repère du logo. */
  d: string;
  /** Boîte englobante dans le repère du logo. */
  box: { x: number; y: number; w: number; h: number };
  /** clip-path CSS de la dalle, relatif à sa propre boîte (utilisable sur n'importe quel élément). */
  clip: string;
};

export const TILES: readonly [Tile, Tile, Tile, Tile] = [
  {
    d: "M4 0H62L52 68L0 76Z",
    box: { x: 0, y: 0, w: 62, h: 76 },
    clip: "polygon(6.45% 0%, 100% 0%, 83.87% 89.47%, 0% 100%)",
  },
  {
    d: "M12 88L42 89L36 124L9 128Z",
    box: { x: 9, y: 88, w: 33, h: 40 },
    clip: "polygon(9.09% 0%, 100% 2.5%, 81.82% 90%, 0% 100%)",
  },
  {
    d: "M80 17L159 32L125 126L52 123Z",
    box: { x: 52, y: 17, w: 107, h: 109 },
    clip: "polygon(26.17% 0%, 100% 13.76%, 68.22% 100%, 0% 97.25%)",
  },
  {
    d: "M180 25L245 45L208 119L148 108Z",
    box: { x: 148, y: 25, w: 97, h: 94 },
    clip: "polygon(32.99% 0%, 100% 21.28%, 61.86% 100%, 0% 88.3%)",
  },
];

/** Positionne une dalle en % dans un conteneur au ratio du logo. */
export function tileFrame(tile: Tile) {
  return {
    left: `${(tile.box.x / MARK_WIDTH) * 100}%`,
    top: `${(tile.box.y / MARK_HEIGHT) * 100}%`,
    width: `${(tile.box.w / MARK_WIDTH) * 100}%`,
    height: `${(tile.box.h / MARK_HEIGHT) * 100}%`,
  };
}

/** Découpes « taillées » plus douces pour les cartes et médias, dans l'esprit des dalles. */
export const SLAB_CLIPS = {
  card: "polygon(3% 0%, 100% 2.5%, 97% 100%, 0% 97.5%)",
  cardAlt: "polygon(0% 2.5%, 97% 0%, 100% 97.5%, 3% 100%)",
  wide: "polygon(1.5% 0%, 100% 4%, 98.5% 100%, 0% 96%)",
} as const;
