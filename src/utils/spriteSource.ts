/**
 * Writes an edited sprite back into the TypeScript file it lives in, so changes made in the
 * sprite editor become part of the game. The dev server calls this (see vite.config.ts);
 * the production build never does.
 */

export type SpriteGroup = 'animals' | 'scenery' | 'icons';

/** Where each library group lives in the source, relative to the project root */
export const SPRITE_SOURCES: Record<SpriteGroup, { file: string; exportName: string }> = {
  animals: { file: 'src/components/AnimalSprite.tsx', exportName: 'PIXEL_GRIDS' },
  scenery: { file: 'src/components/PixelArt.tsx', exportName: 'SCENERY' },
  icons: { file: 'src/components/PixelArt.tsx', exportName: 'ICONS' },
};

export interface SpritePayload {
  group: SpriteGroup;
  id: string;
  palette: Record<string, string>;
  rows: string[];
}

/** Checks a save request before it can touch any file */
export function isValidSpritePayload(value: unknown): value is SpritePayload {
  const p = value as SpritePayload;
  if (!p || typeof p !== 'object') return false;
  if (!(p.group in SPRITE_SOURCES) || typeof p.id !== 'string' || !/^[A-Za-z]\w*$/.test(p.id)) return false;
  if (!p.palette || typeof p.palette !== 'object') return false;
  const keys = Object.keys(p.palette);
  if (!keys.length || keys.some((k) => !/^[A-Z]$/.test(k) || !/^#[0-9a-fA-F]{6}$/.test(p.palette[k]))) return false;
  if (!Array.isArray(p.rows) || p.rows.length < 1 || p.rows.length > 32) return false;
  const width = p.rows[0]?.length ?? 0;
  if (width < 1 || width > 32) return false;
  return p.rows.every(
    (r) => typeof r === 'string' && r.length === width && [...r].every((c) => c === '.' || keys.includes(c))
  );
}

/** Color constants the file already declares, e.g. `export const OUTLINE = '#2b2b2b';` */
function colorConstants(source: string): Record<string, string> {
  const named: Record<string, string> = {};
  for (const [, name, hex] of source.matchAll(/^(?:export )?const ([A-Z][A-Z0-9_]*) = '(#[0-9a-fA-F]{6})';/gm)) {
    named[hex.toLowerCase()] ??= name;
  }
  return named;
}

/** Names imported from PixelArt, which the animal file can use for shared colors */
const SHARED_CONSTANTS: Record<string, string> = { '#2b2b2b': 'OUTLINE', '#fbfbf7': 'WHITE', '#f4c430': 'YELLOW' };

function paletteCode(source: string, palette: Record<string, string>): string {
  const local = colorConstants(source);
  const imported = Object.fromEntries(
    Object.entries(SHARED_CONSTANTS).filter(([, name]) => new RegExp(`\\b${name}\\b`).test(source))
  );
  const names = { ...imported, ...local };
  return Object.entries(palette)
    .map(([k, v]) => `${k}: ${names[v.toLowerCase()] ?? `'${v.toLowerCase()}'`}`)
    .join(', ');
}

/**
 * Replaces the palette and rows of `id` inside `export const exportName = { ... }`.
 * Comments and the order of entries stay as they are. Throws when the sprite is not there.
 */
export function writeSpriteToSource(source: string, exportName: string, id: string, palette: Record<string, string>, rows: string[]): string {
  const start = source.search(new RegExp(`export const ${exportName}\\b`));
  if (start < 0) throw new Error(`${exportName} was not found`);
  // The block ends at the first closing brace in column 0, e.g. `};` or `} satisfies ...`
  const end = source.slice(start).search(/\n\}/);
  const block = source.slice(start, end < 0 ? undefined : start + end);

  const entry = new RegExp(`\\n( +)${id}: \\{\\s*\\n?\\s*palette: \\{[^}]*\\},\\s*rows: \\[[^\\]]*\\]`).exec(block);
  if (!entry) throw new Error(`${exportName}.${id} was not found`);

  const indent = entry[1];
  // Keep the file's own line endings (Git on Windows may check it out with CRLF)
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const replacement =
    '\n' +
    [
      `${indent}${id}: {`,
      `${indent}  palette: { ${paletteCode(source, palette)} },`,
      `${indent}  rows: [`,
      ...rows.map((r) => `${indent}    '${r}',`),
      `${indent}  ]`,
    ].join(eol);

  const at = start + entry.index;
  return source.slice(0, at) + replacement + source.slice(at + entry[0].length);
}
