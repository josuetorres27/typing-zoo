import React from 'react';
import { AnimalId } from '../types';

/**
 * Authentic Chrome-Dino-style blocky pixel-art sprites (`shapeRendering="crispEdges"`).
 * Uses the monochrome pixel ink (`var(--pixel-sprite, #535353)`) paired with a single
 * restrained duotone accent per animal so every silhouette reads like classic 1-bit/2-tone pixel art!
 *
 * Each grid is 16x16 logical pixels, scaled at 3x (`-24 -24 48 48`) so every pixel is crisp!
 * Legend in ASCII pixel maps:
 *   '#' = primary pixel silhouette (`var(--pixel-ink)`)
 *   'A' = subtle biome/character accent color
 *   'E' = eye cutout (`var(--pixel-eye, #f7f7f7)`)
 *   '.' = transparent
 */
const PIXEL_GRIDS: Record<AnimalId, { accent: string; rows: string[] }> = {
  // 🦖 Authentic Chrome-Dino-inspired Pixel T-Rex!
  dino: {
    accent: '#71717a',
    rows: [
      '........#######.',
      '.......##E######',
      '.......#########',
      '.......#########',
      '.......#####....',
      '.......#######..',
      '.#....#######...',
      '.##..#########..',
      '.####.######.##.',
      '..###########...',
      '...#########....',
      '....#######.....',
      '.....##..##.....',
      '.....#....#.....',
      '.....##...##....',
      '................',
    ],
  },

  // 🐢 Pixel Turtle (Monochrome pixel body + Forest Sage shell tiles)
  turtle: {
    accent: '#16a34a',
    rows: [
      '................',
      '................',
      '....######......',
      '...#AAAAAA#..###',
      '..#AA#AA#AA#####',
      '..#AAAAAAAA##E##',
      '.#AA#AAAA#AA####',
      '.############...',
      '.#AAAAAAAAAA#...',
      '################',
      '..###......###..',
      '..##........##..',
      '..###......###..',
      '................',
      '................',
      '................',
    ],
  },

  // 🦜 Pixel Toucan (Monochrome pixel plumage + Tropical Amber/Teal beak)
  toucan: {
    accent: '#0d9488',
    rows: [
      '................',
      '.....#####......',
      '....##E###AAAAAA',
      '....######AAAAAA',
      '....#####.#####A',
      '...######.......',
      '..########......',
      '..#########.....',
      '.##########.....',
      '####.######.....',
      '##....#####.....',
      '.......#..#.....',
      '......###.###...',
      '................',
      '................',
      '................',
    ],
  },

  // 🦘 Pixel Kangaroo (Monochrome pixel hopper + Outback Ochre pouch/ear accent)
  kangaroo: {
    accent: '#d97706',
    rows: [
      '........##.##...',
      '........##.##...',
      '........#####...',
      '........##E###..',
      '........######..',
      '.......#####....',
      '......######.##.',
      '.....######AA...',
      '#...#######AA...',
      '##..########....',
      '.###########....',
      '..#########.....',
      '.....##..##.....',
      '.....#....#.....',
      '....####..####..',
      '................',
    ],
  },

  // 🐧 Pixel Penguin (Monochrome tuxedo + Polar Cyan pixel scarf)
  penguin: {
    accent: '#0284c7',
    rows: [
      '................',
      '.....######.....',
      '....##E##E##....',
      '....########....',
      '.....######.....',
      '...AAAAAAAAAA...',
      '...####AA####...',
      '..###..AA..###..',
      '..##........##..',
      '..##........##..',
      '...##......##...',
      '....########....',
      '....###..###....',
      '...####..####...',
      '................',
      '................',
    ],
  },

  // 🦁 Pixel Lion (Monochrome body + Golden pixel crown/mane)
  lion: {
    accent: '#ca8a04',
    rows: [
      '.....A.AA.A.....',
      '.....AAAAAA.....',
      '...##########...',
      '..###E####E###..',
      '..############..',
      '..####AAAA####..',
      '...##########...',
      '....########...#',
      '...##########.##',
      '...###########..',
      '...##########...',
      '....##....##....',
      '....##....##....',
      '....###...###...',
      '................',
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
      let fill = 'var(--pixel-ink)';
      if (ch === 'A') {
        fill = monoOnly ? 'var(--pixel-ink)' : spec.accent;
      } else if (ch === 'E') {
        fill = 'var(--pixel-bg)';
      }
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
