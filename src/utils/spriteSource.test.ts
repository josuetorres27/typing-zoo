import { describe, expect, it } from 'vitest';
import { PIXEL_GRIDS } from '../components/AnimalSprite';
import { ICONS, SCENERY } from '../components/PixelArt';
import animalFile from '../components/AnimalSprite.tsx?raw';
import pixelArtFile from '../components/PixelArt.tsx?raw';
import { SPRITE_SOURCES, SpriteGroup, isValidSpritePayload, writeSpriteToSource } from './spriteSource';

const SOURCE = `import { OUTLINE, WHITE } from './PixelArt';
const GREEN = '#5cb85c';

export const SCENERY = {
  // A tiny bush
  bush: {
    palette: { K: OUTLINE, G: GREEN },
    rows: [
      '.KK.',
      'KGGK',
    ],
  },
  rock: {
    palette: { K: OUTLINE, R: '#a8adb3' },
    rows: ['KK', 'RR'],
  },
} satisfies Record<string, unknown>;

export const ICONS = {
  rock: {
    palette: { K: OUTLINE },
    rows: ['K'],
  },
};
`;

describe('writing sprites back to the source', () => {
  it('replaces one sprite and keeps comments and the other entries', () => {
    const out = writeSpriteToSource(SOURCE, 'SCENERY', 'bush', { K: '#2b2b2b', G: '#5cb85c', W: '#fbfbf7' }, ['KGWK', 'KKKK']);
    expect(out).toContain('// A tiny bush');
    expect(out).toContain("    palette: { K: OUTLINE, G: GREEN, W: WHITE },\n    rows: [\n      'KGWK',\n      'KKKK',\n    ],");
    expect(out).toContain("rows: ['KK', 'RR']");
    expect(out).not.toContain("'.KK.'");
  });

  it('handles sprites written on one line and writes unknown colors as hex', () => {
    const out = writeSpriteToSource(SOURCE, 'SCENERY', 'rock', { R: '#ABCDEF' }, ['R']);
    expect(out).toContain("  rock: {\n    palette: { R: '#abcdef' },\n    rows: [\n      'R',\n    ],\n  },\n} satisfies");
  });

  it('only looks inside the requested export', () => {
    const out = writeSpriteToSource(SOURCE, 'ICONS', 'rock', { K: '#2b2b2b' }, ['KK']);
    expect(out).toContain("rows: ['KK', 'RR']");
    expect(out.endsWith("  rock: {\n    palette: { K: OUTLINE },\n    rows: [\n      'KK',\n    ],\n  },\n};\n")).toBe(true);
    expect(() => writeSpriteToSource(SOURCE, 'ICONS', 'bush', {}, [])).toThrow();
  });

  it('keeps Windows line endings', () => {
    const crlf = SOURCE.replace(/\n/g, '\r\n');
    const out = writeSpriteToSource(crlf, 'SCENERY', 'bush', { K: '#2b2b2b' }, ['K', 'K']);
    expect(out.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/);
    expect(out).toContain("\r\n    rows: [\r\n      'K',\r\n      'K',\r\n    ],");
  });

  it('accepts only well-formed save requests', () => {
    const ok = { group: 'scenery', id: 'bush', palette: { K: '#2b2b2b' }, rows: ['K.', '.K'] };
    expect(isValidSpritePayload(ok)).toBe(true);
    expect(isValidSpritePayload({ ...ok, group: 'other' })).toBe(false);
    expect(isValidSpritePayload({ ...ok, id: '../evil' })).toBe(false);
    expect(isValidSpritePayload({ ...ok, rows: ['K.', 'Z.'] })).toBe(false);
    expect(isValidSpritePayload({ ...ok, rows: ['K.', 'K'] })).toBe(false);
    expect(isValidSpritePayload({ ...ok, palette: { K: "red'); alert(1" } })).toBe(false);
  });
});

describe('saving every sprite from the editor', () => {
  const library: Record<SpriteGroup, Record<string, { palette: Record<string, string>; rows: string[] }>> = {
    animals: PIXEL_GRIDS,
    scenery: SCENERY,
    icons: ICONS,
  };

  it.each(Object.keys(library) as SpriteGroup[])('can write each %s sprite back into its file', (group) => {
    const { file, exportName } = SPRITE_SOURCES[group];
    const source = file.endsWith('AnimalSprite.tsx') ? animalFile : pixelArtFile;
    Object.entries(library[group]).forEach(([id, grid]) => {
      const out = writeSpriteToSource(source, exportName, id, grid.palette, grid.rows);
      expect(out.length, `${group}.${id}`).toBeGreaterThan(0);
      expect(isValidSpritePayload({ group, id, palette: grid.palette, rows: grid.rows }), `${group}.${id}`).toBe(true);
    });
  });
});
