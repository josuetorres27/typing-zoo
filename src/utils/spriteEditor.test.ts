import { describe, expect, it } from 'vitest';
import { ICONS, PixelGrid, SCENERY } from '../components/PixelArt';
import { PIXEL_GRIDS } from '../components/AnimalSprite';
import {
  EMPTY,
  MAX_COLORS,
  blankSprite,
  floodFill,
  flipHorizontal,
  fromPixelGrid,
  nextFreeKey,
  paint,
  parseSourceCode,
  resize,
  toIdentifier,
  toPixelGrid,
  toSourceCode,
  usedKeys,
} from './spriteEditor';

const grid = (rows: string[]) => rows.map((r) => r.split(''));

describe('sprite editor helpers', () => {
  it('paints one cell without touching the original grid', () => {
    const cells = grid(['...', '...']);
    const next = paint(cells, 1, 0, 'K');
    expect(next.map((r) => r.join(''))).toEqual(['.K.', '...']);
    expect(cells[0][1]).toBe(EMPTY);
  });

  it('mirrors a stroke across the vertical center', () => {
    const next = paint(grid(['....']), 0, 0, 'K', true);
    expect(next[0].join('')).toBe('K..K');
  });

  it('ignores strokes outside the canvas', () => {
    const cells = grid(['..']);
    expect(paint(cells, 5, 0, 'K')).toBe(cells);
  });

  it('fills only the connected area of the same color', () => {
    const cells = grid(['..K..', '..K..', '..K..']);
    const next = floodFill(cells, 0, 0, 'G');
    expect(next.map((r) => r.join(''))).toEqual(['GGK..', 'GGK..', 'GGK..']);
  });

  it('keeps the sprite anchored to the bottom center when the canvas grows or shrinks', () => {
    const grown = resize(grid(['KK', 'WW']), 4, 4);
    expect(grown.map((r) => r.join(''))).toEqual(['....', '....', '.KK.', '.WW.']);
    const cropped = resize(grid(['......', '......', '..KK..', '..WW..']), 4, 4);
    expect(cropped.map((r) => r.join(''))).toEqual(['....', '....', '.KK.', '.WW.']);
  });

  it('flips a sprite horizontally', () => {
    expect(flipHorizontal(grid(['KW.']))[0].join('')).toBe('.WK');
  });

  it('picks the next free palette key', () => {
    expect(nextFreeKey({ K: '#000000' })).toBe('W');
    expect(nextFreeKey({})).toBe('K');
  });

  it('turns names into safe identifiers', () => {
    expect(toIdentifier('Mi Búho 2')).toBe('miBuho2');
    expect(toIdentifier('3 ojos')).toBe('sprite3Ojos');
  });

  it('drops unused palette colors when going back to the source format', () => {
    const sprite = blankSprite('test', 4, 4);
    sprite.cells[0][0] = 'K';
    expect(toPixelGrid(sprite).palette).toEqual({ K: '#2b2b2b' });
  });

  it('writes source code that reads back to the same sprite', () => {
    const sprite = fromPixelGrid('Búho', PIXEL_GRIDS.owl);
    const code = toSourceCode(sprite);
    expect(code).toContain('buho: {');
    expect(code).toContain('K: OUTLINE');
    const parsed = parseSourceCode(code);
    expect(parsed).not.toBeNull();
    expect(toPixelGrid(parsed!)).toEqual(toPixelGrid(sprite));
  });

  it('rejects text without a sprite and clears cells that use unknown colors', () => {
    expect(parseSourceCode('hola')).toBeNull();
    const parsed = parseSourceCode("x: { palette: { K: OUTLINE }, rows: ['KZ'] }");
    expect(parsed!.cells[0].join('')).toBe('K.');
  });
});

describe('sprite library', () => {
  const all: Record<string, PixelGrid> = {
    ...Object.fromEntries(Object.entries(PIXEL_GRIDS).map(([k, g]) => [`animal ${k}`, g])),
    ...Object.fromEntries(Object.entries(SCENERY).map(([k, g]) => [`scenery ${k}`, g])),
    ...Object.fromEntries(Object.entries(ICONS).map(([k, g]) => [`icon ${k}`, g])),
  };

  it.each(Object.entries(all))('%s has even rows and paints only palette colors', (_, g) => {
    const width = g.rows[0].length;
    expect(g.rows.every((r) => r.length === width)).toBe(true);
    const used = usedKeys(g.rows.map((r) => r.split('')));
    used.forEach((k) => expect(g.palette).toHaveProperty(k));
  });

  it.each(Object.entries(PIXEL_GRIDS))(
    '%s is a 16x16 animal with at most four colors',
    (_, g) => {
      expect(g.rows).toHaveLength(16);
      expect(g.rows[0]).toHaveLength(16);
      expect(usedKeys(g.rows.map((r) => r.split(''))).size).toBeLessThanOrEqual(MAX_COLORS);
    }
  );
});
