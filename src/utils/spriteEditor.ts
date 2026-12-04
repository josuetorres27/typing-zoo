import type { PixelGrid } from '../components/PixelArt';
import type { SpriteGroup } from './spriteSource';

/**
 * Pure helpers behind the sprite editor. A sprite being edited is a grid of cells, where each
 * cell is a palette key (one letter) or '.' for a transparent pixel, the same format as the
 * sprites in PixelArt.tsx and AnimalSprite.tsx.
 */
export const EMPTY = '.';

export interface EditableSprite {
  name: string;
  palette: Record<string, string>;
  cells: string[][];
  /** The game sprite this one was opened from, so the editor can save it back */
  origin?: { group: SpriteGroup; id: string };
}

/** Style rule: every sprite uses at most this many colors, counting the outline */
export const MAX_COLORS = 4;
export const MIN_SIZE = 4;
export const MAX_SIZE = 32;

/** Shared colors that the source code writes as named constants */
const NAMED_COLORS: Record<string, string> = {
  '#2b2b2b': 'OUTLINE',
  '#fbfbf7': 'WHITE',
  '#f4c430': 'YELLOW',
};
const CONSTANT_VALUES = Object.fromEntries(
  Object.entries(NAMED_COLORS).map(([hex, name]) => [name, hex])
);

const KEY_ORDER = 'KWYGDBROCLSTPHIMNAEFJQUVXZ';

export function fromPixelGrid(name: string, grid: PixelGrid): EditableSprite {
  const width = Math.max(...grid.rows.map((r) => r.length));
  return {
    name,
    palette: { ...grid.palette },
    cells: grid.rows.map((r) => r.padEnd(width, EMPTY).split('')),
  };
}

/** Back to the source format, keeping only the palette entries that are painted */
export function toPixelGrid(sprite: EditableSprite): PixelGrid {
  const used = usedKeys(sprite.cells);
  const palette = Object.fromEntries(Object.entries(sprite.palette).filter(([k]) => used.has(k)));
  return { palette, rows: sprite.cells.map((r) => r.join('')) };
}

export function blankSprite(name: string, width = 16, height = 16): EditableSprite {
  return {
    name,
    palette: { K: '#2b2b2b', W: '#fbfbf7' },
    cells: Array.from({ length: height }, () => Array(width).fill(EMPTY)),
  };
}

export function usedKeys(cells: string[][]): Set<string> {
  const used = new Set<string>();
  cells.forEach((row) => row.forEach((c) => c !== EMPTY && used.add(c)));
  return used;
}

export function nextFreeKey(palette: Record<string, string>): string | null {
  return KEY_ORDER.split('').find((k) => !(k in palette)) ?? null;
}

const inside = (cells: string[][], x: number, y: number) =>
  y >= 0 && y < cells.length && x >= 0 && x < cells[0].length;

/** Paints one cell, and its mirror image across the vertical center when `mirror` is on */
export function paint(cells: string[][], x: number, y: number, key: string, mirror = false): string[][] {
  if (!inside(cells, x, y)) return cells;
  const targets = mirror ? [x, cells[0].length - 1 - x] : [x];
  if (targets.every((tx) => cells[y][tx] === key)) return cells;
  const next = cells.map((row) => row.slice());
  targets.forEach((tx) => (next[y][tx] = key));
  return next;
}

/** Bucket fill of the 4-connected area that shares the clicked cell's color */
export function floodFill(cells: string[][], x: number, y: number, key: string): string[][] {
  if (!inside(cells, x, y)) return cells;
  const target = cells[y][x];
  if (target === key) return cells;
  const next = cells.map((row) => row.slice());
  const stack: [number, number][] = [[x, y]];
  while (stack.length) {
    const [cx, cy] = stack.pop()!;
    if (!inside(next, cx, cy) || next[cy][cx] !== target) continue;
    next[cy][cx] = key;
    stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
  }
  return next;
}

/** Grows or crops the canvas, keeping the sprite anchored to the bottom center like the game draws it */
export function resize(cells: string[][], width: number, height: number): string[][] {
  const w = clampSize(width);
  const h = clampSize(height);
  const oldH = cells.length;
  const oldW = cells[0]?.length ?? 0;
  const dx = Math.floor((w - oldW) / 2);
  const dy = h - oldH;
  return Array.from({ length: h }, (_, y) =>
    Array.from({ length: w }, (_, x) => {
      const sx = x - dx;
      const sy = y - dy;
      return sy >= 0 && sy < oldH && sx >= 0 && sx < oldW ? cells[sy][sx] : EMPTY;
    })
  );
}

export const clampSize = (n: number) =>
  Math.min(MAX_SIZE, Math.max(MIN_SIZE, Math.round(Number.isFinite(n) ? n : 16)));

export function flipHorizontal(cells: string[][]): string[][] {
  return cells.map((row) => row.slice().reverse());
}

/** Turns any name into a safe object key for the source code, e.g. "Mi Búho 2" -> "miBuho2" */
export function toIdentifier(name: string): string {
  const words = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  const id = words
    .map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
    .join('');
  return /^[A-Za-z]/.test(id) ? id : `sprite${id}`;
}

/** The sprite as an entry ready to paste into PIXEL_GRIDS, SCENERY or ICONS */
export function toSourceCode(sprite: EditableSprite): string {
  const grid = toPixelGrid(sprite);
  const palette = Object.entries(grid.palette)
    .map(([k, v]) => `${k}: ${NAMED_COLORS[v.toLowerCase()] ?? `'${v.toLowerCase()}'`}`)
    .join(', ');
  const rows = grid.rows.map((r) => `      '${r}',`).join('\n');
  return `  ${toIdentifier(sprite.name)}: {\n    palette: { ${palette} },\n    rows: [\n${rows}\n    ],\n  },`;
}

/** Reads a sprite written in the source format back in. Returns null when it cannot find one. */
export function parseSourceCode(text: string): EditableSprite | null {
  const name = text.match(/^\s*(\w+)\s*:\s*\{/m)?.[1] ?? 'sprite';
  const paletteBody = text.match(/palette\s*:\s*\{([^}]*)\}/)?.[1];
  const rowsBody = text.match(/rows\s*:\s*\[([\s\S]*?)\]/)?.[1];
  if (!paletteBody || !rowsBody) return null;

  const palette: Record<string, string> = {};
  for (const [, key, raw] of paletteBody.matchAll(/(\w)\s*:\s*([^,\s}]+)/g)) {
    const value = raw.replace(/['"]/g, '');
    const hex = CONSTANT_VALUES[value] ?? value;
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) palette[key] = hex.toLowerCase();
  }
  const rows = [...rowsBody.matchAll(/['"]([^'"]*)['"]/g)].map((m) => m[1]);
  if (!rows.length || rows.length > MAX_SIZE) return null;
  const width = Math.max(...rows.map((r) => r.length));
  if (width < 1 || width > MAX_SIZE) return null;

  const cells = rows.map((r) => r.padEnd(width, EMPTY).split(''));
  // Cells that point at a color the palette does not have become transparent
  const clean = cells.map((row) => row.map((c) => (c === EMPTY || c in palette ? c : EMPTY)));
  return { name, palette, cells: clean };
}
