import { BiomeId } from '../types';
import { SceneryId } from './PixelArt';

/** A scenery sprite in one of the map's decoration slots: an id, or an id with its own size */
export type Decor = SceneryId | { id: SceneryId; px: number } | null;

export interface WorldScene {
  /** Stands on the boss stage */
  landmark: SceneryId;
  /** Six sprites along the top of the map and six along the bottom, left to right */
  top: Decor[];
  bottom: Decor[];
  /** Starry night sky over the scene */
  night?: boolean;
  /** A band of water along the bottom of the scene */
  water?: string;
}

/** Map layout shared by every world scene (SVG units) */
export const SCENE = {
  width: 1200,
  height: 430,
  topSlots: [80, 250, 420, 600, 780, 930],
  topGround: 158,
  bottomSlots: [100, 330, 560, 760, 980, 1120],
  bottomGround: 412,
};

export const WORLD_SCENES: Record<BiomeId, WorldScene> = {
  backyard: {
    landmark: 'house',
    top: ['oak', 'flower', 'fence', 'bush', 'fence', 'pine'],
    bottom: ['flower', 'fence', 'bush', 'flower', 'fence', 'flower'],
  },
  jungle: {
    landmark: 'temple',
    top: ['palm', 'bamboo', 'bush', 'palm', 'bamboo', 'palm'],
    bottom: ['bush', 'palm', 'bamboo', 'bush', 'palm', 'bamboo'],
  },
  scrubland: {
    landmark: 'uluru',
    top: ['shrub', 'rock', 'shrub', 'shrub', 'rock', 'shrub'],
    bottom: ['rock', 'shrub', 'rock', 'shrub', 'shrub', 'rock'],
  },
  desert: {
    landmark: 'pyramid',
    top: [{ id: 'pyramid', px: 1.6 }, 'palm', 'obelisk', { id: 'pyramid', px: 1.6 }, 'palm', 'obelisk'],
    bottom: ['rock', 'palm', { id: 'pyramid', px: 1.4 }, 'obelisk', 'rock', 'palm'],
  },
  tundra: {
    landmark: 'mountain',
    top: ['snowPine', { id: 'mountain', px: 1.8 }, 'snowPine', 'snowPine', { id: 'mountain', px: 1.6 }, 'snowPine'],
    bottom: ['snowPine', 'rock', 'snowPine', 'snowPine', 'rock', 'snowPine'],
    night: true,
  },
  savanna: {
    landmark: 'baobab',
    top: ['acacia', 'grass', 'acacia', 'grass', 'acacia', 'grass'],
    bottom: ['grass', 'acacia', 'grass', 'rock', 'grass', 'acacia'],
  },
  swamp: {
    landmark: 'mangrove',
    top: [{ id: 'mangrove', px: 1.8 }, 'reeds', 'reeds', 'bush', { id: 'mangrove', px: 1.8 }, 'reeds'],
    bottom: ['lilypad', 'reeds', 'lilypad', 'reeds', 'lilypad', 'reeds'],
    water: '#5f7f3a',
  },
  forest: {
    landmark: 'oak',
    top: ['pine', 'oak', 'pine', 'beehive', 'pine', 'pine'],
    bottom: ['mushroom', 'pine', 'mushroom', 'bush', 'pine', 'mushroom'],
  },
  river: {
    landmark: 'waterfall',
    top: ['reeds', 'rock', 'bush', 'reeds', 'rock', 'reeds'],
    bottom: ['lilypad', 'rock', 'lilypad', 'lilypad', 'rock', 'lilypad'],
    water: '#3b82c4',
  },
  arctic: {
    landmark: 'server',
    top: ['glacier', 'crt', 'igloo', 'laptop', 'glacier', 'floppy'],
    bottom: ['floppy', 'glacier', 'laptop', 'crt', 'glacier', 'igloo'],
  },
};

/** Stage positions along a gentle zigzag path, with the boss a little higher at the end */
export function stagePositions(count: number): { x: number; y: number }[] {
  const left = 170;
  const right = 1040;
  return Array.from({ length: count }, (_, i) => {
    const x = count === 1 ? (left + right) / 2 : left + (i * (right - left)) / (count - 1);
    const isLast = i === count - 1;
    return { x: Math.round(x), y: isLast ? 262 : i % 2 === 0 ? 300 : 222 };
  });
}
