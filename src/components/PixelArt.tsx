import React from 'react';

/**
 * Shared chibi pixel-art renderer for the animals and the scenery.
 *
 * A grid is a list of equal-length rows. Every letter is a key of the palette and '.'
 * is transparent. All sprites share the same dark outline and at most four colors.
 */
export interface PixelGrid {
  palette: Record<string, string>;
  rows: string[];
}

export const OUTLINE = '#2b2b2b';
export const WHITE = '#fbfbf7';
export const YELLOW = '#f4c430';
const GREEN = '#5cb85c';
const DARK_GREEN = '#3a8f4a';
const BARK = '#8a5a3b';
const ICE = '#8fd3f4';

/** Habitat and stage colors shared by the map, the legend and the scenery */
export const ZOO_COLORS = {
  forest: GREEN,
  jungle: '#2a9d8f',
  desert: '#e08a3c',
  polar: '#3b82c4',
  standard: '#3b82c4',
  timer: '#e08a3c',
  boss: '#c0392b',
  cleared: GREEN,
  locked: '#c3c8ce',
  trail: '#f2c879',
  wood: BARK,
};

export const SCENERY = {
  pine: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN, B: BARK },
    rows: [
      '.....K.....',
      '....KGK....',
      '...KGGDK...',
      '..KGGGGDK..',
      '...KGGDK...',
      '..KGGGGDK..',
      '.KGGGGGGDK.',
      '..KGGGGDK..',
      '.KGGGGGGDK.',
      'KGGGGGGGGDK',
      'KKKKKKKKKKK',
      '....KBK....',
      '....KBK....',
      '....KKK....',
    ],
  },
  // Guardian Oak, the forest boss: a round canopy over a trunk with a face
  oak: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN, B: BARK },
    rows: [
      '.....KKKKKK.....',
      '...KKGGGGGGKK...',
      '..KGGGGGGGGDDK..',
      '.KGGGGGGGGGGDDK.',
      '.KGGGGGGGGGGGDK.',
      'KGGGGGGGGGGGGDDK',
      'KGGGGGGGGGGGGGDK',
      'KDGGGGGGGGGGGDDK',
      '.KDDGGGGGGGGDDK.',
      '..KKDDDDDDDDKK..',
      '....KBBBBBBK....',
      '....KBKBBKBK....',
      '....KBBBBBBK....',
      '...KBBBBBBBBK...',
      '...KKKKKKKKKK...',
    ],
  },
  palm: {
    palette: { K: OUTLINE, G: GREEN, B: '#c8955c' },
    rows: [
      '..KKKK..KKKK..',
      '.KGGGGKKGGGGK.',
      'KGGKKGGGGKKGGK',
      'KGK..KGGK..KGK',
      'KK...KBBK...KK',
      '.....KBBK.....',
      '......KBBK....',
      '......KBBK....',
      '.....KBBK.....',
      '.....KBBK.....',
      '......KBBK....',
      '......KBBK....',
      '.....KKKKKK...',
    ],
  },
  bamboo: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN },
    rows: [
      '..KK...',
      '.KGDK..',
      '.KGDK..',
      '.KGDKK.',
      '.KKKKGK',
      '.KGDKK.',
      '.KGDK..',
      '.KGDK..',
      '.KKKK..',
      '.KGDK..',
      '.KGDK..',
      'KKGDK..',
      'KGKDK..',
      'KKGDK..',
      '.KGDK..',
      '.KKKK..',
    ],
  },
  bush: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN },
    rows: [
      '..KKK.KKK...',
      '.KGGGKGGGKK.',
      'KGGGGGGGGGDK',
      'KDGGGGGGGDDK',
      '.KKKKKKKKKK.',
    ],
  },
  cactus: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN, P: '#f28fb0' },
    rows: [
      '.....KK.....',
      '....KPPK....',
      '....KGGK....',
      '.KK.KGDK....',
      'KGGKKGDK.KK.',
      'KGDKKGDKKGGK',
      'KGDKKGDKKGDK',
      'KGDDGGDKKGDK',
      '.KKDGGDGGGDK',
      '...KGGDDDKK.',
      '....KGDK....',
      '....KGDK....',
      '....KGDK....',
      '..KKKKKKKK..',
    ],
  },
  cactusSmall: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN },
    rows: [
      '..KK....',
      '.KGGK...',
      '.KGDK.KK',
      'KKGDKKGK',
      'KGGDGGDK',
      '.KKGDKK.',
      '..KGDK..',
      '..KGDK..',
      '.KKKKKK.',
    ],
  },
  rock: {
    palette: { K: OUTLINE, R: '#a8adb3', L: '#cdd1d5' },
    rows: ['..KKKK..', '.KLLRRK.', 'KLRRRRRK', 'KKKKKKKK'],
  },
  // Golden Pyramid, the desert boss
  pyramid: {
    palette: { K: OUTLINE, S: '#f2c879', O: '#d9a441' },
    rows: [
      '.......KK.......',
      '......KSOK......',
      '.....KSSOOK.....',
      '....KKKKKKKK....',
      '....KSSSSOOK....',
      '...KSSSSSOOOK...',
      '..KKKKKKKKKKKK..',
      '..KSSSSKKSSOOK..',
      '.KSSSSSKKSSOOOK.',
      'KKKKKKKKKKKKKKKK',
    ],
  },
  // Jungle Temple, the jungle boss
  temple: {
    palette: { K: OUTLINE, L: '#8fd1c4', T: '#2a9d8f', G: GREEN },
    rows: [
      '.....KKKKKK.....',
      '.....KLLLTK.....',
      '...KKKKKKKKKK...',
      '...KLLLLLLLTK...',
      '...KLLLKKLLTK...',
      '.KKKKKKKKKKKKKK.',
      '.KLLLLLKKLLLLTK.',
      '.KLGLLLKKLLGLTK.',
      'KKKKKKKKKKKKKKKK',
    ],
  },
  // Polar Citadel, the South Pole boss
  igloo: {
    palette: { K: OUTLINE, W: WHITE, I: ICE },
    rows: [
      '.....KKKKKK.....',
      '...KKWWWWWWKK...',
      '..KWWWWWWWWWIK..',
      '.KIIIIIIIIIIIIK.',
      '.KWWWKWWWWKWWIK.',
      'KIIIIIKKKKIIIIIK',
      'KWWWWKKKKKKWWWIK',
      'KWWKWKKKKKKWKWIK',
      'KKKKKKKKKKKKKKKK',
    ],
  },
  glacier: {
    palette: { K: OUTLINE, W: WHITE, I: ICE, B: '#3b82c4' },
    rows: [
      '......KK......',
      '.....KWWK.....',
      '....KWWWWK....',
      '...KIWWIWIK...',
      '..KIIIIIIBBK..',
      '.KIIIIIIIIBBK.',
      'KIIIIIIIIIIBBK',
      'KKKKKKKKKKKKKK',
    ],
  },
  cloud: {
    palette: { K: OUTLINE, W: WHITE, C: '#d8dde3' },
    rows: [
      '....KKK..KKK....',
      '...KWWWKKWWWK...',
      '.KKWWWWWWWWWWKK.',
      'KWWWWWWWWWWWWWWK',
      'KWWWWWWWWWWWWWWK',
      'KCCWWWWWWWWWWCCK',
      '.KKKKKKKKKKKKKK.',
    ],
  },
  moon: {
    palette: { K: OUTLINE, Y: YELLOW },
    rows: ['..KKK...', '.KYYK...', 'KYYK....', 'KYYK....', 'KYYK....', 'KYYYK..K', '.KYYYYYK', '..KKKKK.'],
  },
  star: {
    palette: { K: OUTLINE, Y: YELLOW },
    rows: ['..K..', '.KYK.', 'KYYYK', '.KYK.', '..K..'],
  },
  flag: {
    palette: { K: OUTLINE, W: WHITE, R: '#c0392b' },
    rows: [
      '.KK.......',
      '.KWKKKK...',
      '.KWKRRRKK.',
      '.KWKRRRRRK',
      '.KWKRRRKK.',
      '.KWKKKK...',
      '.KWK......',
      '.KWK......',
      '.KWK......',
      'KKKKK.....',
    ],
  },
  // Backyard house, the backyard boss: red roof, white walls and a wooden door
  house: {
    palette: { K: OUTLINE, R: '#c0392b', W: WHITE, B: BARK },
    rows: [
      '.......KK.......',
      '......KRRK......',
      '.....KRRRRK.....',
      '....KRRRRRRK....',
      '...KRRRRRRRRK...',
      '..KRRRRRRRRRRK..',
      '.KRRRRRRRRRRRRK.',
      'KKKKKKKKKKKKKKKK',
      '.KWWWWWWWWWWWWK.',
      '.KWKKKWWWKKKKWK.',
      '.KWKBKWWWKBBKWK.',
      '.KWKKKWWWKBBKWK.',
      '.KWWWWWWWKBBKWK.',
      '.KKKKKKKKKKKKKK.',
    ],
  },
  // Wooden backyard fence
  fence: {
    palette: { K: OUTLINE, B: BARK },
    rows: [
      '.K...K...K.',
      'KBK.KBK.KBK',
      'KBKKKBKKKBK',
      'KBBBBBBBBBK',
      'KBKKKBKKKBK',
      'KBK.KBK.KBK',
      'KBK.KBK.KBK',
      'KKK.KKK.KKK',
    ],
  },
  // Garden flower
  flower: {
    palette: { K: OUTLINE, R: '#e4572e', Y: YELLOW, G: GREEN },
    rows: [
      '.KRK.',
      'KRYRK',
      '.KRK.',
      '.KGK.',
      'KGGK.',
      '.KGK.',
      '.KKK.',
    ],
  },
  // Big red rock, the scrubland boss
  uluru: {
    palette: { K: OUTLINE, O: '#e0703c', R: '#b04a2a' },
    rows: [
      '.....KKKKKKKKKKKK.....',
      '...KKOOOOOOOOOOOOKK...',
      '..KOOOOOOOOOOOOOOOOK..',
      '.KOOROOOOOROOOOOOROOK.',
      '.KOROOOOOROOOOOOROOOK.',
      'KOOROOOOROOOOOOOROOOOK',
      'KOROOOOROOOOOOOOROOOOK',
      'KKKKKKKKKKKKKKKKKKKKKK',
    ],
  },
  // Dry olive scrubland bush
  shrub: {
    palette: { K: OUTLINE, L: '#a3ad5a', D: '#6b7a35' },
    rows: [
      '...KK.KK..',
      '.KKLLKLLK.',
      'KLLDLLLDLK',
      'KLDLLDLLDK',
      '.KLLDLLLK.',
      '..KKKKKK..',
    ],
  },
  // Egyptian obelisk with a golden tip
  obelisk: {
    palette: { K: OUTLINE, Y: YELLOW, S: '#f2c879', O: '#d9a441' },
    rows: [
      '...K...',
      '..KYK..',
      '.KYYYK.',
      '.KSSOK.',
      '.KSSOK.',
      '.KSKOK.',
      '.KSSOK.',
      '.KKSOK.',
      '.KSSOK.',
      '.KSKOK.',
      '.KSSOK.',
      'KKKKKKK',
      'KSSSSOK',
      'KKKKKKK',
    ],
  },
  // Pine covered in snow, for the night tundra
  snowPine: {
    palette: { K: OUTLINE, W: WHITE, D: DARK_GREEN, B: BARK },
    rows: [
      '.....K.....',
      '....KWK....',
      '...KWWDK...',
      '..KDDDDDK..',
      '...KWWDK...',
      '..KWWWDDK..',
      '.KDDDDDDDK.',
      '..KWWWWDK..',
      '.KWWWDDDDK.',
      'KDDDDDDDDDK',
      'KKKKKKKKKKK',
      '....KBK....',
      '....KKK....',
    ],
  },
  // Snowy mountain, the night tundra boss
  mountain: {
    palette: { K: OUTLINE, W: WHITE, R: '#8b93a1', L: '#c3c8ce' },
    rows: [
      '.........KK.........',
      '........KWWK........',
      '.......KWWWWK.......',
      '......KWWKWWWK......',
      '.....KWKRRKWWWK.....',
      '....KRRRRRRKWRRK....',
      '...KRRRLRRRRRRRRK...',
      '..KRRRLLRRRRLRRRRK..',
      '.KRRRLLRRRRRLLRRRRK.',
      'KRRRRLRRRRRRRLRRRRRK',
      'KKKKKKKKKKKKKKKKKKKK',
    ],
  },
  // Flat-topped savanna acacia
  acacia: {
    palette: { K: OUTLINE, G: GREEN, D: DARK_GREEN, B: BARK },
    rows: [
      '...KKKKKKKKKK...',
      '.KKGGGGGGGGGGKK.',
      'KGGGDGGGGDGGGGGK',
      '.KKGGGDGGGGGDKK.',
      '...KKKKKKKKKK...',
      '.....KBK.KBK....',
      '......KBKBK.....',
      '.......KBK......',
      '.......KBK......',
      '.......KBK......',
      '......KKKKK.....',
    ],
  },
  // Great baobab, the savanna boss
  baobab: {
    palette: { K: OUTLINE, G: GREEN, B: BARK, L: '#b88a5a' },
    rows: [
      '...KKKK..KKKK...',
      '..KGGGGKKGGGGK..',
      '.KGGGGGGGGGGGGK.',
      '.KGGGGGKKGGGGGK.',
      '..KKBKK..KKBKK..',
      '....KBK..KBK....',
      '.....KBKKBK.....',
      '....KBBBBBBK....',
      '...KBBBBBBBBK...',
      '...KBBLBBBBBK...',
      '...KBBLBBBLBK...',
      '...KBBBBBBLBK...',
      '...KBBBBBBBBK...',
      '..KBBBBBBBBBBK..',
      '.KKKKKKKKKKKKKK.',
    ],
  },
  // Tuft of dry savanna grass
  grass: {
    palette: { K: OUTLINE, G: '#b5b84a' },
    rows: [
      '...K...',
      '.K.G.K.',
      '.GKGKG.',
      'KGGGGGK',
      'KKKKKKK',
    ],
  },
  // Swamp cattails
  reeds: {
    palette: { K: OUTLINE, B: BARK, D: DARK_GREEN },
    rows: [
      '.K......',
      'KBK...K.',
      'KBK..KBK',
      'KBK..KBK',
      '.D...KBK',
      '.D.K..D.',
      '.DKDK.D.',
      '.D.D..D.',
      'KKKKKKKK',
    ],
  },
  // Lily pad with a pink bud
  lilypad: {
    palette: { K: OUTLINE, P: '#f28fb0', G: GREEN, D: DARK_GREEN },
    rows: [
      '..KPK...',
      '.KKPKKK.',
      'KGGKGGDK',
      'KGGGGGDK',
      '.KKKKKK.',
    ],
  },
  // Old mangrove on arched roots, the swamp boss
  mangrove: {
    palette: { K: OUTLINE, D: DARK_GREEN, G: GREEN, B: BARK },
    rows: [
      '....KKKKKKK.....',
      '..KKDDGGGDDKK...',
      '.KDGGGDGGGGDDK..',
      'KDGGDGGGGDGGGDK.',
      'KDDGGGGDGGGGDDK.',
      '.KKDDKKKKKDDKK..',
      '.....KBBBK......',
      '.....KBBBK......',
      '.....KBBBK......',
      '....KBBKBBK.....',
      '...KBK.K.KBK....',
      '..KBK..K..KBK...',
      '..KBK.KBK.KBK...',
      '.KBK..KBK..KBK..',
      '.KK...KKK...KK..',
    ],
  },
  // Red forest mushroom
  mushroom: {
    palette: { K: OUTLINE, R: '#c0392b', W: WHITE },
    rows: [
      '..KKK..',
      '.KRWRK.',
      'KRRRRWK',
      'KWRRRRK',
      'KKKKKKK',
      '..KWK..',
      '..KKK..',
    ],
  },
  // Beehive full of honey, the bear's favorite
  beehive: {
    palette: { K: OUTLINE, Y: YELLOW, O: '#e08a3c' },
    rows: [
      '...KK...',
      '..KYYK..',
      '.KOOOOK.',
      'KYYYYYYK',
      'KOOOOOOK',
      'KYYKKYYK',
      '.KOOOOK.',
      '..KYYK..',
      '...KK...',
    ],
  },
  // Waterfall between gray rocks, the river boss
  waterfall: {
    palette: { K: OUTLINE, R: '#8b93a1', W: WHITE, B: '#3b82c4' },
    rows: [
      '.KKKKKKKKKKKKKK.',
      'KRRRKWBBWBBKRRRK',
      'KRRRKBWBBWBKRRRK',
      'KRRRKBBWBBWKRRRK',
      'KRRRKWBBWBBKRRRK',
      'KRRRKBWBBWBKRRRK',
      'KRRRKBBWBBWKRRRK',
      'KRRRKWBBWBBKRRRK',
      'KRRRKBWBBWBKRRRK',
      'KKKKWWWWWWWWKKKK',
      '.KBWWBBWWBBWWBK.',
      'KBBBBWBBBBWBBBBK',
      '.KKKKKKKKKKKKKK.',
    ],
  },
  // Retro CRT computer with a green prompt, hidden in the Arctic
  crt: {
    palette: { K: OUTLINE, C: '#e6dcc3', S: '#1c2b24', G: GREEN },
    rows: [
      'KKKKKKKKKKKK',
      'KCCCCCCCCCCK',
      'KCKKKKKKKKCK',
      'KCKSSSSSSKCK',
      'KCKSGSSSSKCK',
      'KCKSSGSSSKCK',
      'KCKSGSGGSKCK',
      'KCKKKKKKKKCK',
      'KCCCCCCCGCCK',
      'KKKKKKKKKKKK',
      '...KCCCCK...',
      '..KKKKKKKK..',
    ],
  },
  // Laptop with code on the screen
  laptop: {
    palette: { K: OUTLINE, S: '#1c2b24', G: GREEN, C: '#c3c8ce' },
    rows: [
      '.KKKKKKKKKK.',
      '.KSSSSSSSSK.',
      '.KSGGSSSSSK.',
      '.KSSSSGGSSK.',
      '.KSSSSSSSSK.',
      '.KKKKKKKKKK.',
      'KCCCCCCCCCCK',
      'KKKKKKKKKKKK',
    ],
  },
  // Server rack with blinking lights, the Arctic boss
  server: {
    palette: { K: OUTLINE, D: '#5b5b63', G: GREEN, Y: YELLOW },
    rows: [
      'KKKKKKKKKK',
      'KDDDDDDDDK',
      'KDGDYDKKDK',
      'KKKKKKKKKK',
      'KDDDDDDDDK',
      'KDYDGDKKDK',
      'KKKKKKKKKK',
      'KDDDDDDDDK',
      'KDGDGDKKDK',
      'KKKKKKKKKK',
      'KDDDDDDDDK',
      'KDGDYDKKDK',
      'KKKKKKKKKK',
      'KDDDDDDDDK',
      'KKKKKKKKKK',
      '.KK....KK.',
    ],
  },
  // Floppy disk
  floppy: {
    palette: { K: OUTLINE, B: '#3b82c4', C: '#c3c8ce', W: WHITE },
    rows: [
      'KKKKKKK.',
      'KBKCCKBK',
      'KBKCCKBK',
      'KBKKKKBK',
      'KBBBBBBK',
      'KBWWWWBK',
      'KBWWWWBK',
      'KKKKKKKK',
    ],
  },
  // Map stage tile: F is filled in with the stage color
  tile: {
    palette: { K: OUTLINE, W: WHITE, F: '#3b82c4' },
    rows: [
      '.KKKKKKKKKK.',
      'KWWFFFFFFFFK',
      'KWFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KFFFFFFFFFFK',
      'KKKKKKKKKKKK',
      '.KKKKKKKKKK.',
    ],
  },
} satisfies Record<string, PixelGrid>;

export type SceneryId = keyof typeof SCENERY;

interface PixelArtProps {
  grid: PixelGrid;
  /** Anchor point in the parent SVG's units */
  x?: number;
  y?: number;
  /** Size of one sprite pixel in the parent SVG's units */
  px?: number;
  /** Where (x, y) sits on the sprite */
  anchor?: 'top-left' | 'bottom-center' | 'center';
  /** Replaces palette entries, e.g. a stage tile's fill */
  colors?: Record<string, string>;
  /** Paints every pixel in one color, for silhouettes */
  mono?: string;
  opacity?: number;
}

export const PixelArt: React.FC<PixelArtProps> = ({
  grid,
  x = 0,
  y = 0,
  px = 2.6,
  anchor = 'top-left',
  colors,
  mono,
  opacity,
}) => {
  const width = Math.max(...grid.rows.map((r) => r.length)) * px;
  const height = grid.rows.length * px;
  const left = anchor === 'top-left' ? x : x - width / 2;
  const top = anchor === 'top-left' ? y : anchor === 'center' ? y - height / 2 : y - height;

  const rects: React.ReactNode[] = [];
  grid.rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === '.') continue;
      rects.push(
        <rect
          key={`${r}-${c}`}
          x={left + c * px}
          y={top + r * px}
          width={px + 0.15}
          height={px + 0.15}
          fill={mono ?? colors?.[ch] ?? grid.palette[ch]}
        />
      );
    }
  });

  return (
    <g shapeRendering="crispEdges" opacity={opacity}>
      {rects}
    </g>
  );
};

/** Shorthand for a scenery sprite standing on the ground at (x, y) */
export const Scenery: React.FC<Omit<PixelArtProps, 'grid'> & { id: SceneryId }> = ({
  id,
  anchor = 'bottom-center',
  ...rest
}) => <PixelArt grid={SCENERY[id]} anchor={anchor} {...rest} />;

/** Small UI icons drawn in the same chibi style, used in the stats and the results */
export const ICONS = {
  star: {
    palette: { K: OUTLINE, Y: YELLOW, W: WHITE, O: '#e08a3c' },
    rows: [
      '.....K.....',
      '....KYK....',
      '...KYYYK...',
      'KKKKYWYKKKK',
      'KYYYWYYYYOK',
      '.KYYYYYYOK.',
      '..KYYYYYK..',
      '..KYYYYOK..',
      '.KYYOKKYOK.',
      '.KYOK..KOK.',
      '.KKK....KK.',
    ],
  },
  trophy: {
    palette: { K: OUTLINE, Y: YELLOW, W: WHITE, O: '#d9a441' },
    rows: [
      '..KKKKKKKKK..',
      'KKKWYYYYYOKKK',
      'K.KWYYYYYOK.K',
      'K.KYYYYYYOK.K',
      '.KKYYYYYYOKK.',
      '...KYYYYOK...',
      '....KYYOK....',
      '.....KOK.....',
      '.....KOK.....',
      '...KKYYOKK...',
      '...KYYYYOK...',
      '...KKKKKKK...',
    ],
  },
  target: {
    palette: { K: OUTLINE, R: '#c0392b', W: WHITE },
    rows: [
      '...KKKKK...',
      '.KKRRRRRKK.',
      '.KRWWWWWRK.',
      'KRWWRRRWWRK',
      'KRWRRRRRWRK',
      'KRWRRWRRWRK',
      'KRWRRRRRWRK',
      'KRWWRRRWWRK',
      '.KRWWWWWRK.',
      '.KKRRRRRKK.',
      '...KKKKK...',
    ],
  },
  flame: {
    palette: { K: OUTLINE, R: '#c0392b', O: '#e08a3c', Y: YELLOW },
    rows: [
      '...K.....',
      '..KRK....',
      '..KRRK.K.',
      '.KRRRKKRK',
      '.KRORRRRK',
      'KRROORORK',
      'KROOYOORK',
      'KROYYYORK',
      'KROYYYORK',
      '.KROYORK.',
      '..KKKKK..',
    ],
  },
  bolt: {
    palette: { K: OUTLINE, Y: YELLOW, O: '#e08a3c' },
    rows: [
      '...KKKKK',
      '..KYYYOK',
      '..KYYOK.',
      '.KYYOK..',
      '.KYYKKKK',
      'KYYYYYOK',
      'KKKKYOK.',
      '..KYOK..',
      '..KYK...',
      '.KYK....',
      '.KK.....',
    ],
  },
  medal: {
    palette: { K: OUTLINE, B: '#3b82c4', Y: YELLOW, O: '#d9a441' },
    rows: [
      'KKK...KKK',
      'KBBK.KBBK',
      '.KBBKBBK.',
      '..KBKBK..',
      '..KKKKK..',
      '.KYYYYOK.',
      'KYYYYYYOK',
      'KYYYYYYOK',
      'KYYYYYYOK',
      'KYYYYYOOK',
      '.KOOOOOK.',
      '..KKKKK..',
    ],
  },
  keycap: {
    palette: { K: OUTLINE, W: WHITE, L: '#c3c8ce' },
    rows: [
      '.KKKKKKKK.',
      'KWWWWWWWLK',
      'KWWKKKWWLK',
      'KWKWWWKWLK',
      'KWKKKKKWLK',
      'KWKWWWKWLK',
      'KWWWWWWWLK',
      'KLLLLLLLLK',
      'KKKKKKKKKK',
    ],
  },
  cross: {
    palette: { K: OUTLINE, R: '#c0392b' },
    rows: [
      'KKK...KKK',
      'KRRK.KRRK',
      '.KRRKRRK.',
      '..KRRRK..',
      '..KRRRK..',
      '.KRRKRRK.',
      'KRRK.KRRK',
      'KKK...KKK',
    ],
  },
} satisfies Record<string, PixelGrid>;

export type IconId = keyof typeof ICONS;

/** An inline chibi icon, `size` pixels tall, that sits in a line of text like a lucide icon */
export const PixelIcon: React.FC<{
  id: IconId;
  size?: number;
  /** Paints the icon in one color, e.g. an unearned star */
  mono?: string;
  className?: string;
}> = ({ id, size = 18, mono, className }) => {
  const grid = ICONS[id];
  const w = Math.max(...grid.rows.map((r) => r.length));
  const h = grid.rows.length;
  return (
    <svg
      className={`pixel-icon ${className ?? ''}`.trim()}
      width={(size * w) / h}
      height={size}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <PixelArt grid={grid} px={1} mono={mono} />
    </svg>
  );
};
