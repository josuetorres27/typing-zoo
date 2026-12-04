import React from 'react';
import { AnimalId } from '../types';

/**
 * Chibi pixel-art sprites (`shapeRendering="crispEdges"`): big heads, small bodies,
 * a dark outline and at most four colors per animal.
 *
 * Each grid is 16x16 logical pixels. Every letter in a row is a key of that animal's
 * palette, and '.' is transparent. Locked animals (`monoOnly`) render as a plain
 * silhouette in the theme's pixel ink.
 */
const OUTLINE = '#2b2b2b';
const WHITE = '#fbfbf7';
const YELLOW = '#f4c430';

const PIXEL_GRIDS: Record<AnimalId, { palette: Record<string, string>; rows: string[] }> = {
  // Pixel T-Rex: charcoal body with a white eye highlight
  dino: {
    palette: { K: OUTLINE, D: '#5b5b63', W: WHITE },
    rows: [
      '......KKKKKKKK..',
      '.....KDDDDDDDDK.',
      '.....KDWKDDDDDDK',
      '.....KDKKDDDDDDK',
      '.....KDDDDDDDDDK',
      '.....KDDDDDKKKKK',
      '.....KDDDDDDDK..',
      'K....KDDDDKKK...',
      'KK..KDDDDDKKK...',
      'KDKKDDDDDDK.K...',
      'KDDDDDDDDDK.....',
      '.KDDDDDDDDK.....',
      '..KKDDDDDK......',
      '....KDKKDK......',
      '....KDK.KDK.....',
      '....KKK.KKK.....',
    ],
  },

  // Turtle: teal hex shell with a white rim, green head and legs
  turtle: {
    palette: { K: OUTLINE, S: '#2a9d8f', G: '#5cb85c', W: WHITE },
    rows: [
      '................',
      '................',
      '................',
      '...........KKKK.',
      '....KKKKK.KGGGGK',
      '..KKSSSSSKKGGKGK',
      '.KSSSKKSSSKGGKGK',
      '.KSSKSSKSSKGGGGK',
      '.KSSKSSKSSKGGGGK',
      '.KSSSKKSSSKKGGK.',
      'KWWWWWWWWWWKKK..',
      '.KKKKKKKKKKK....',
      '..KGGK..KGGK....',
      '..KGGK..KGGK....',
      '..KKKK..KKKK....',
      '................',
    ],
  },

  // Toucan: black plumage, white face and belly, orange and yellow beak
  toucan: {
    palette: { K: OUTLINE, W: WHITE, O: '#e4572e', Y: YELLOW },
    rows: [
      '..KKK...........',
      '.KKKKKKK........',
      '.KKKKWWWKKKKKK..',
      '.KKKWWKWKOOYYYK.',
      '.KKWWWKWKOOYYYYK',
      '.KKWWWWWKOOOYYKK',
      '.KKKWWWWKKKKKK..',
      '..KKWWWWKK......',
      '.KKWWWWWWKK.....',
      'KKKWWWWWWKKK....',
      'KKKWWWWWWKKK....',
      '.KKWWWWWWKK.....',
      '..KKWWWWKK......',
      '...KKKKKK.......',
      '...YY..YY.......',
      '................',
    ],
  },

  // Kangaroo: orange fur with a cream muzzle and belly
  kangaroo: {
    palette: { K: OUTLINE, O: '#e08a3c', C: '#fbe3c4' },
    rows: [
      '.....KK..KK.....',
      '....KOK..KOK....',
      '....KOOKKOOK....',
      '...KOOOOOOOOK...',
      '...KOKOOOOKOK...',
      '...KOKOOOOKOK...',
      '...KOOOKKOOOK...',
      '....KOOCCOOK....',
      '.....KKOOKK.....',
      '....KOOCCOOK....',
      '....KOCCCCOK....',
      '....KOCCCCOK....',
      'KK..KOCCCCOK....',
      'KOKKKOOCCOOK....',
      '.KOOOOKKKKOOK...',
      '..KKKKKK.KKKKK..',
    ],
  },

  // Penguin: tuxedo with a red Santa hat and scarf
  penguin: {
    palette: { K: OUTLINE, W: WHITE, Y: YELLOW, R: '#c0392b' },
    rows: [
      '....KKKKKK......',
      '...KRRRRRRKK....',
      '..KRRRRRRRRRKWK.',
      '..KWWWWWWWWWWK..',
      '..KKKWWWWWWKKK..',
      '..KKWWWWWWWWKK..',
      '..KWWKWWWWKWWK..',
      '..KWWKWWWWKWWK..',
      '..KWWWWYYWWWWK..',
      '...KWWWWWWWWK...',
      '..KRRRRRRRRRRK..',
      '.KKKWWWWWWRRKKK.',
      '.KKKWWWWWWWWKKK.',
      '..KKWWWWWWWWKK..',
      '...KKKKKKKKKK...',
      '...YYY....YYY...',
    ],
  },

  // Lion: golden face and body inside a red mane
  lion: {
    palette: { K: OUTLINE, Y: YELLOW, R: '#c8412d', W: WHITE },
    rows: [
      '..KKK......KKK..',
      '.KYYYKKKKKKYYYK.',
      '.KRRRRRRRRRRRRK.',
      'KRRRYYYYYYYYRRRK',
      'KRRYYYYYYYYYYRRK',
      'KRRYKYYYYYYKYRRK',
      'KRRYKYYYYYYKYRRK',
      'KRRYYYWKKWYYYRRK',
      'KRRYYWWWWWWYYRRK',
      '.KRRYYWWWWYYRRK.',
      '.KRRRYYYYYYRRRK.',
      '..KRRRRRRRRRRK..',
      '...KYYYYYYYYK...',
      '...KYYKYYKYYK...',
      '...KYYKYYKYYK...',
      '...KKKKKKKKKK...',
    ],
  },

  // Owl: brown feathers, big white eyes and belly, yellow beak and feet
  owl: {
    palette: { K: OUTLINE, B: '#6b4a3a', W: WHITE, Y: YELLOW },
    rows: [
      '................',
      '..KK........KK..',
      '..KBKKKKKKKKBK..',
      '..KBBBBBBBBBBK..',
      '.KBWWWBBBBWWWBK.',
      '.KBWKWBBBBWKWBK.',
      '.KBWWWBYYBWWWBK.',
      '.KBBBBBYYBBBBBK.',
      'KBBBBBBBBBBBBBBK',
      'KBBBBWWWWWWBBBBK',
      'KBBBWWWWWWWWBBBK',
      '.KBBWWWWWWWWBBK.',
      '..KBBWWWWWWBBK..',
      '...KKKKKKKKKK...',
      '....YYY..YYY....',
      '................',
    ],
  },
};

export const AnimalMapGraphic: React.FC<{ animal: AnimalId; monoOnly?: boolean }> = ({
  animal,
  monoOnly = false,
}) => {
  const spec = PIXEL_GRIDS[animal] ?? PIXEL_GRIDS.turtle;
  const px = 2.6; // 16 * 2.6 = 41.6px crisp sprite centered at (0, 0)
  const offsetX = -21;
  const offsetY = -20;

  const rects: React.ReactNode[] = [];
  spec.rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === '.') continue;
      const fill = monoOnly ? 'var(--pixel-ink)' : spec.palette[ch];
      rects.push(
        <rect
          key={`${r}-${c}`}
          x={offsetX + c * px}
          y={offsetY + r * px}
          width={px + 0.15}
          height={px + 0.15}
          fill={fill}
        />
      );
    }
  });

  return <g shapeRendering="crispEdges">{rects}</g>;
};

export const AnimalAvatarSvg: React.FC<{
  animal: AnimalId;
  size?: number;
  monoOnly?: boolean;
}> = ({ animal, size = 42, monoOnly = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="-24 -23 48 46"
    shapeRendering="crispEdges"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <AnimalMapGraphic animal={animal} monoOnly={monoOnly} />
  </svg>
);
