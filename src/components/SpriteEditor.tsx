import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Download,
  Eraser,
  FlipHorizontal2,
  Gamepad2,
  Grid3x3,
  Moon,
  PaintBucket,
  Paintbrush,
  Pipette,
  Plus,
  Redo2,
  Save,
  SquareDashed,
  Sun,
  Trash2,
  Undo2,
  Upload,
} from 'lucide-react';
import { Language } from '../types';
import { ANIMALS } from '../data/animals';
import { resolveInitialLanguage } from '../i18n';
import { loadProfile, saveProfile } from '../utils/gamification';
import {
  EMPTY,
  EditableSprite,
  MAX_COLORS,
  MAX_SIZE,
  MIN_SIZE,
  blankSprite,
  clampSize,
  floodFill,
  flipHorizontal,
  fromPixelGrid,
  nextFreeKey,
  paint,
  parseSourceCode,
  resize,
  toPixelGrid,
  toSourceCode,
  usedKeys,
} from '../utils/spriteEditor';
import { SPRITE_SOURCES } from '../utils/spriteSource';
import { PIXEL_GRIDS } from './AnimalSprite';
import { ICONS, PixelArt, PixelGrid, SCENERY, ZOO_COLORS } from './PixelArt';
import './SpriteEditor.css';

type Tool = 'pencil' | 'eraser' | 'fill' | 'picker';
type Group = 'animals' | 'mine' | 'scenery' | 'icons';

interface LibraryItem {
  id: string;
  group: Group;
  name: string;
  grid: PixelGrid;
}

const STORE_KEY = 'typingzoo_sprite_editor_v1';
const HISTORY_LIMIT = 100;
const ZOOM_MIN = 6;
const ZOOM_MAX = 64;

/** Pixel size that makes the whole sprite fill the canvas area, smaller on phones */
function fitZoom(cells: string[][]): number {
  const area = typeof window !== 'undefined' && window.innerWidth < 640 ? 300 : 448;
  const side = Math.max(cells.length, cells[0]?.length ?? 1);
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.floor(area / side)));
}

const QUICK_COLORS =['#2b2b2b', '#fbfbf7', '#f4c430', ...new Set(Object.values(ZOO_COLORS))];

const STRINGS = {
  es: {
    title: 'Editor de sprites',
    pandaUnlocked: '¡Desbloqueaste al Panda por abrir el taller de sprites!',
    back: 'Volver al zoo',
    theme: 'Cambiar tema',
    library: 'Biblioteca',
    groups: { animals: 'Personajes', mine: 'Mis sprites', scenery: 'Escenografía', icons: 'Íconos' },
    newSprite: 'Nuevo',
    noneSaved: 'Todavía no guardaste ninguno.',
    name: 'Nombre',
    width: 'Ancho',
    height: 'Alto',
    zoom: 'Zoom',
    tools: { pencil: 'Lápiz (B)', eraser: 'Borrador (E)', fill: 'Cubeta (G)', picker: 'Gotero (I)' },
    mirror: 'Espejo (M)',
    grid: 'Cuadrícula',
    undo: 'Deshacer (Ctrl+Z)',
    redo: 'Rehacer (Ctrl+Y)',
    flip: 'Voltear',
    clear: 'Borrar todo',
    palette: 'Paleta',
    addColor: 'Agregar color',
    removeColor: 'Quitar color',
    colorInUse: 'Ese color está pintado en el sprite. Bórralo del dibujo antes de quitarlo.',
    colorLimit: (n: number) => `Usa ${n} colores. El estilo del zoo pide ${MAX_COLORS} como máximo, contando el contorno.`,
    colorsOk: (n: number) => `${n} de ${MAX_COLORS} colores`,
    quick: 'Colores del zoo',
    noFreeKey: 'No quedan letras libres para más colores.',
    preview: 'Vista previa',
    inGame: 'En el juego',
    locked: 'Bloqueado',
    save: 'Guardar en Mis sprites',
    saved: 'Guardado en Mis sprites.',
    remove: 'Eliminar',
    confirmLoad: 'Tienes cambios sin guardar en este sprite. ¿Abrir otro de todos modos?',
    confirmRemove: (n: string) => `¿Eliminar "${n}" de Mis sprites?`,
    exportTitle: 'Código para el juego',
    exportHint: 'Pégalo en PIXEL_GRIDS, SCENERY o ICONS, o mándamelo tal cual.',
    copy: 'Copiar código',
    saveGame: 'Guardar en el juego',
    saveGameHint: 'Sobrescribe el sprite original en el código. Solo funciona con npm run dev.',
    savedGame: (file: string) => `Guardado en ${file}. El juego ya lo usa.`,
    saveGameFailed: (why: string) => `No se pudo guardar en el juego: ${why}`,
    animalRule: `Los animales deben medir 16×16 y usar ${MAX_COLORS} colores como máximo.`,
    copied: '¡Copiado!',
    copyFailed: 'No se pudo copiar. Selecciona el texto y cópialo a mano.',
    png: 'Descargar PNG',
    importTitle: 'Importar código',
    importPlaceholder: "Pega aquí un sprite con palette y rows…",
    importBtn: 'Cargar código',
    importFailed: 'No encontré un sprite en ese texto. Revisa que tenga palette: { … } y rows: [ … ].',
    untitled: 'Mi sprite',
  },
  en: {
    title: 'Sprite editor',
    pandaUnlocked: 'You unlocked the Panda for opening the sprite workshop!',
    back: 'Back to the zoo',
    theme: 'Toggle theme',
    library: 'Library',
    groups: { animals: 'Characters', mine: 'My sprites', scenery: 'Scenery', icons: 'Icons' },
    newSprite: 'New',
    noneSaved: 'Nothing saved yet.',
    name: 'Name',
    width: 'Width',
    height: 'Height',
    zoom: 'Zoom',
    tools: { pencil: 'Pencil (B)', eraser: 'Eraser (E)', fill: 'Bucket (G)', picker: 'Picker (I)' },
    mirror: 'Mirror (M)',
    grid: 'Grid',
    undo: 'Undo (Ctrl+Z)',
    redo: 'Redo (Ctrl+Y)',
    flip: 'Flip',
    clear: 'Clear all',
    palette: 'Palette',
    addColor: 'Add color',
    removeColor: 'Remove color',
    colorInUse: 'That color is painted on the sprite. Erase it from the drawing before removing it.',
    colorLimit: (n: number) => `Uses ${n} colors. The zoo style asks for ${MAX_COLORS} at most, counting the outline.`,
    colorsOk: (n: number) => `${n} of ${MAX_COLORS} colors`,
    quick: 'Zoo colors',
    noFreeKey: 'No free letters left for more colors.',
    preview: 'Preview',
    inGame: 'In game',
    locked: 'Locked',
    save: 'Save to My sprites',
    saved: 'Saved to My sprites.',
    remove: 'Delete',
    confirmLoad: 'This sprite has unsaved changes. Open another one anyway?',
    confirmRemove: (n: string) => `Delete "${n}" from My sprites?`,
    exportTitle: 'Code for the game',
    exportHint: 'Paste it into PIXEL_GRIDS, SCENERY or ICONS, or send it over as is.',
    copy: 'Copy code',
    saveGame: 'Save to the game',
    saveGameHint: 'Overwrites the original sprite in the code. Only works with npm run dev.',
    savedGame: (file: string) => `Saved to ${file}. The game uses it now.`,
    saveGameFailed: (why: string) => `Could not save to the game: ${why}`,
    animalRule: `Animals must be 16×16 and use at most ${MAX_COLORS} colors.`,
    copied: 'Copied!',
    copyFailed: 'Could not copy. Select the text and copy it by hand.',
    png: 'Download PNG',
    importTitle: 'Import code',
    importPlaceholder: 'Paste a sprite with palette and rows here…',
    importBtn: 'Load code',
    importFailed: 'No sprite found in that text. Check that it has palette: { … } and rows: [ … ].',
    untitled: 'My sprite',
  },
};

interface Store {
  current?: EditableSprite;
  saved: Record<string, EditableSprite>;
}

function isSprite(value: unknown): value is EditableSprite {
  const s = value as EditableSprite;
  return (
    !!s &&
    typeof s.name === 'string' &&
    typeof s.palette === 'object' &&
    Array.isArray(s.cells) &&
    s.cells.length >= MIN_SIZE &&
    s.cells.length <= MAX_SIZE &&
    s.cells.every(
      (row) =>
        Array.isArray(row) &&
        row.length === s.cells[0].length &&
        row.length <= MAX_SIZE &&
        row.every((c) => typeof c === 'string')
    )
  );
}

function readStore(): Store {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}');
    const saved = Object.fromEntries(
      Object.entries(raw?.saved ?? {}).filter(([, v]) => isSprite(v))
    ) as Record<string, EditableSprite>;
    return { current: isSprite(raw?.current) ? raw.current : undefined, saved };
  } catch {
    return { saved: {} };
  }
}

function writeStore(store: Store) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // Private mode or full storage: the editor keeps working, it just will not remember
  }
}

const Thumb: React.FC<{ grid: PixelGrid; size?: number }> = ({ grid, size = 34 }) => {
  const w = Math.max(...grid.rows.map((r) => r.length));
  const h = grid.rows.length;
  const px = size / Math.max(w, h);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" aria-hidden="true">
      <PixelArt grid={grid} px={px} x={(size - w * px) / 2} y={(size - h * px) / 2} />
    </svg>
  );
};

const SpriteEditor: React.FC = () => {
  const profile = useMemo(() => loadProfile(), []);
  const lang: Language = resolveInitialLanguage(profile.settings.uiLanguage);
  const t = STRINGS[lang];

  const [theme, setTheme] = useState(profile.settings.theme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const initial = useMemo(() => readStore(), []);
  const [saved, setSaved] = useState<Record<string, EditableSprite>>(initial.saved);
  const [sprite, setSprite] = useState<EditableSprite>(
    () => initial.current ?? fromPixelGrid(ANIMALS[0].name[lang], PIXEL_GRIDS.turtle)
  );
  const [cleanSnapshot, setCleanSnapshot] = useState(() => JSON.stringify(sprite));
  const [past, setPast] = useState<string[][][]>([]);
  const [future, setFuture] = useState<string[][][]>([]);
  const [tool, setTool] = useState<Tool>('pencil');
  const [activeKey, setActiveKey] = useState(() => Object.keys(sprite.palette)[0] ?? 'K');
  const [mirror, setMirror] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(() => fitZoom(sprite.cells));
  const [hover, setHover] = useState<[number, number] | null>(null);
  const [newColor, setNewColor] = useState('#5cb85c');
  const [notice, setNotice] = useState('');
  const [importText, setImportText] = useState('');
  const [pngScale, setPngScale] = useState(8);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spriteRef = useRef(sprite);
  spriteRef.current = sprite;
  const drawingRef = useRef(false);

  const width = sprite.cells[0].length;
  const height = sprite.cells.length;
  const colorCount = usedKeys(sprite.cells).size;
  const grid = useMemo(() => toPixelGrid(sprite), [sprite]);
  const code = useMemo(() => toSourceCode(sprite), [sprite]);
  const dirty = JSON.stringify(sprite) !== cleanSnapshot;

  // Keep the working sprite across reloads
  useEffect(() => {
    writeStore({ current: sprite, saved });
  }, [sprite, saved]);

  // Opening the editor for the first time unlocks the Panda in the game
  useEffect(() => {
    if (profile.usedSpriteEditor) return;
    saveProfile({ ...profile, usedSpriteEditor: true });
    setNotice(t.pandaUnlocked);
  }, [profile, t.pandaUnlocked]);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(id);
  }, [notice]);

  const library = useMemo<LibraryItem[]>(
    () => [
      ...ANIMALS.map((a) => ({ id: `animals:${a.id}`, group: 'animals' as Group, name: a.name[lang], grid: PIXEL_GRIDS[a.id] })),
      ...Object.entries(saved).map(([id, s]) => ({ id: `mine:${id}`, group: 'mine' as Group, name: s.name, grid: toPixelGrid(s) })),
      ...Object.entries(SCENERY).map(([id, g]) => ({ id: `scenery:${id}`, group: 'scenery' as Group, name: id, grid: g as PixelGrid })),
      ...Object.entries(ICONS).map(([id, g]) => ({ id: `icons:${id}`, group: 'icons' as Group, name: id, grid: g as PixelGrid })),
    ],
    [lang, saved]
  );

  /** Swaps in a whole new sprite and starts a fresh history */
  const openSprite = useCallback(
    (next: EditableSprite, askFirst = true) => {
      if (askFirst && dirty && !window.confirm(t.confirmLoad)) return;
      setSprite(next);
      setCleanSnapshot(JSON.stringify(next));
      setPast([]);
      setFuture([]);
      setActiveKey(Object.keys(next.palette)[0] ?? 'K');
      setZoom(fitZoom(next.cells));
    },
    [dirty, t.confirmLoad]
  );

  const commit = useCallback((cells: string[][]) => {
    setPast((p) => [...p.slice(-HISTORY_LIMIT + 1), spriteRef.current.cells]);
    setFuture([]);
    setSprite((s) => ({ ...s, cells }));
  }, []);

  const undo = useCallback(() => {
    if (!past.length) return;
    setFuture([sprite.cells, ...future]);
    setPast(past.slice(0, -1));
    setSprite({ ...sprite, cells: past[past.length - 1] });
  }, [past, future, sprite]);

  const redo = useCallback(() => {
    if (!future.length) return;
    setPast([...past, sprite.cells]);
    setFuture(future.slice(1));
    setSprite({ ...sprite, cells: future[0] });
  }, [past, future, sprite]);

  // ---- Drawing on the canvas ----
  const cellFromEvent = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] | null => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * height);
    return x >= 0 && x < width && y >= 0 && y < height ? [x, y] : null;
  };

  const strokeAt = (x: number, y: number) => {
    const key = tool === 'eraser' ? EMPTY : activeKey;
    setSprite((s) => ({ ...s, cells: paint(s.cells, x, y, key, mirror) }));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cell = cellFromEvent(e);
    if (!cell) return;
    e.preventDefault();
    const [x, y] = cell;
    if (tool === 'picker') {
      const key = sprite.cells[y][x];
      if (key !== EMPTY) {
        setActiveKey(key);
        setTool('pencil');
      }
      return;
    }
    if (tool === 'fill') {
      const next = floodFill(sprite.cells, x, y, activeKey);
      if (next !== sprite.cells) commit(next);
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    setPast((p) => [...p.slice(-HISTORY_LIMIT + 1), sprite.cells]);
    setFuture([]);
    strokeAt(x, y);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cell = cellFromEvent(e);
    setHover(cell);
    if (drawingRef.current && cell) strokeAt(cell[0], cell[1]);
  };

  const endStroke = () => {
    drawingRef.current = false;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.width = width * zoom;
    canvas.height = height * zoom;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const key = sprite.cells[y][x];
        ctx.fillStyle = key !== EMPTY && sprite.palette[key] ? sprite.palette[key] : (x + y) % 2 ? '#e6e6e6' : '#f6f6f6';
        ctx.fillRect(x * zoom, y * zoom, zoom, zoom);
      }
    }
    if (showGrid) {
      ctx.strokeStyle = 'rgba(43, 43, 43, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 1; x < width; x++) {
        ctx.moveTo(x * zoom + 0.5, 0);
        ctx.lineTo(x * zoom + 0.5, height * zoom);
      }
      for (let y = 1; y < height; y++) {
        ctx.moveTo(0, y * zoom + 0.5);
        ctx.lineTo(width * zoom, y * zoom + 0.5);
      }
      ctx.stroke();
    }
    if (mirror) {
      ctx.strokeStyle = ZOO_COLORS.boss;
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo((width * zoom) / 2, 0);
      ctx.lineTo((width * zoom) / 2, height * zoom);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (hover) {
      const xs = mirror ? [hover[0], width - 1 - hover[0]] : [hover[0]];
      ctx.strokeStyle = ZOO_COLORS.standard;
      ctx.lineWidth = 2;
      xs.forEach((hx) => ctx.strokeRect(hx * zoom + 1, hover[1] * zoom + 1, zoom - 2, zoom - 2));
    }
  }, [sprite, zoom, showGrid, mirror, hover, width, height]);

  // ---- Keyboard shortcuts ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select')) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.ctrlKey || e.metaKey) && k === 'y') {
        e.preventDefault();
        redo();
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        const map: Record<string, Tool> = { b: 'pencil', e: 'eraser', g: 'fill', i: 'picker' };
        if (map[k]) setTool(map[k]);
        if (k === 'm') setMirror((m) => !m);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  // ---- Palette ----
  const setColor = (key: string, hex: string) =>
    setSprite((s) => ({ ...s, palette: { ...s.palette, [key]: hex.toLowerCase() } }));

  const addColor = (hex: string) => {
    const existing = Object.entries(sprite.palette).find(([, v]) => v.toLowerCase() === hex.toLowerCase());
    if (existing) {
      setActiveKey(existing[0]);
      setTool('pencil');
      return;
    }
    const key = nextFreeKey(sprite.palette);
    if (!key) {
      setNotice(t.noFreeKey);
      return;
    }
    setSprite((s) => ({ ...s, palette: { ...s.palette, [key]: hex.toLowerCase() } }));
    setActiveKey(key);
    setTool('pencil');
  };

  const removeColor = (key: string) => {
    if (usedKeys(sprite.cells).has(key)) {
      setNotice(t.colorInUse);
      return;
    }
    const { [key]: _removed, ...rest } = sprite.palette;
    setSprite((s) => ({ ...s, palette: rest }));
    setActiveKey(Object.keys(rest)[0] ?? 'K');
  };

  // ---- Save, export and import ----
  const saveToMine = () => {
    const id = `${Date.now().toString(36)}`;
    const existingId = Object.entries(saved).find(([, s]) => s.name === sprite.name)?.[0];
    setSaved((all) => ({ ...all, [existingId ?? id]: sprite }));
    setCleanSnapshot(JSON.stringify(sprite));
    setNotice(t.saved);
  };

  /** Dev server only: writes the sprite back into its .tsx file (see vite.config.ts) */
  const canSaveToGame = import.meta.env.DEV && Boolean(sprite.origin);
  const saveToGame = async () => {
    const origin = sprite.origin;
    if (!origin) return;
    if (origin.group === 'animals' && (width !== 16 || height !== 16 || colorCount > MAX_COLORS)) {
      setNotice(t.animalRule);
      return;
    }
    try {
      const res = await fetch('/__sprites/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ group: origin.group, id: origin.id, ...grid }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? res.statusText);
      setCleanSnapshot(JSON.stringify(sprite));
      setNotice(t.savedGame(body.file ?? SPRITE_SOURCES[origin.group].file));
    } catch (err) {
      setNotice(t.saveGameFailed(err instanceof Error ? err.message : String(err)));
    }
  };

  const removeMine = (id: string) => {
    const s = saved[id];
    if (!s || !window.confirm(t.confirmRemove(s.name))) return;
    setSaved((all) => {
      const { [id]: _gone, ...rest } = all;
      return rest;
    });
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setNotice(t.copied);
    } catch {
      setNotice(t.copyFailed);
    }
  };

  const downloadPng = () => {
    const out = document.createElement('canvas');
    out.width = width * pngScale;
    out.height = height * pngScale;
    const ctx = out.getContext('2d');
    if (!ctx) return;
    sprite.cells.forEach((row, y) =>
      row.forEach((key, x) => {
        if (key === EMPTY || !sprite.palette[key]) return;
        ctx.fillStyle = sprite.palette[key];
        ctx.fillRect(x * pngScale, y * pngScale, pngScale, pngScale);
      })
    );
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `${sprite.name.trim() || 'sprite'}.png`;
    a.click();
  };

  const importCode = () => {
    const parsed = parseSourceCode(importText);
    if (!parsed) {
      setNotice(t.importFailed);
      return;
    }
    openSprite(parsed);
    setImportText('');
  };

  const changeSize = (w: number, h: number) => {
    const next = resize(sprite.cells, clampSize(w), clampSize(h));
    if (next.length !== height || next[0].length !== width) commit(next);
  };

  const groups: Group[] = ['animals', 'mine', 'scenery', 'icons'];
  const toolButtons: { id: Tool; icon: React.ReactNode }[] = [
    { id: 'pencil', icon: <Paintbrush size={18} /> },
    { id: 'eraser', icon: <Eraser size={18} /> },
    { id: 'fill', icon: <PaintBucket size={18} /> },
    { id: 'picker', icon: <Pipette size={18} /> },
  ];

  return (
    <div className="editor-page">
      <header className="editor-top">
        <a className="btn-ghost-back" href="#">
          <ArrowLeft size={16} /> <span className="back-label">{t.back}</span>
        </a>
        <h1 className="editor-title">
          Typing <span>Zoo</span> · {t.title}
        </h1>
        <button
          type="button"
          className="btn-ghost-back"
          onClick={() => setTheme((th) => (th === 'midnight' ? 'light' : 'midnight'))}
          aria-label={t.theme}
          title={t.theme}
        >
          {theme === 'midnight' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </header>

      <div className="editor-layout">
        {/* Library */}
        <aside className="editor-panel editor-library" aria-label={t.library}>
          <div className="editor-panel-head">
            <h2>{t.library}</h2>
            <button type="button" className="btn-ghost-back compact" onClick={() => openSprite(blankSprite(t.untitled))}>
              <Plus size={15} /> {t.newSprite}
            </button>
          </div>
          {groups.map((g) => {
            const items = library.filter((i) => i.group === g);
            return (
              <section key={g} className="editor-lib-group">
                <h3>{t.groups[g]}</h3>
                {g === 'mine' && items.length === 0 && <p className="editor-muted">{t.noneSaved}</p>}
                <div className="editor-lib-grid">
                  {items.map((item) => (
                    <div key={item.id} className="editor-lib-item">
                      <button
                        type="button"
                        className="editor-lib-btn"
                        title={item.name}
                        onClick={() =>
                          openSprite(
                            item.group === 'mine'
                              ? saved[item.id.slice(5)]
                              : { ...fromPixelGrid(item.name, item.grid), origin: { group: item.group, id: item.id.split(':')[1] } }
                          )
                        }
                      >
                        <Thumb grid={item.grid} />
                        <span>{item.name}</span>
                      </button>
                      {item.group === 'mine' && (
                        <button
                          type="button"
                          className="editor-lib-remove"
                          onClick={() => removeMine(item.id.slice(5))}
                          aria-label={`${t.remove} ${item.name}`}
                          title={t.remove}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </aside>

        {/* Canvas */}
        <main className="editor-panel editor-stage">
          <div className="editor-stage-bar">
            <label className="editor-field editor-name">
              <span>{t.name}</span>
              <input id="sprite-name" value={sprite.name} onChange={(e) => setSprite((s) => ({ ...s, name: e.target.value }))} />
            </label>
            <label className="editor-field">
              <span>{t.width}</span>
              <input
                id="sprite-width"
                type="number"
                min={MIN_SIZE}
                max={MAX_SIZE}
                value={width}
                onChange={(e) => changeSize(Number(e.target.value), height)}
              />
            </label>
            <label className="editor-field">
              <span>{t.height}</span>
              <input
                id="sprite-height"
                type="number"
                min={MIN_SIZE}
                max={MAX_SIZE}
                value={height}
                onChange={(e) => changeSize(width, Number(e.target.value))}
              />
            </label>
            <label className="editor-field editor-zoom">
              <span>{t.zoom}</span>
              <input id="sprite-zoom" type="range" min={ZOOM_MIN} max={ZOOM_MAX} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
            </label>
          </div>

          <div className="editor-toolbar" role="toolbar">
            {toolButtons.map((b) => (
              <button
                key={b.id}
                type="button"
                className={`editor-tool ${tool === b.id ? 'active' : ''}`}
                onClick={() => setTool(b.id)}
                aria-pressed={tool === b.id}
                aria-label={t.tools[b.id]}
                title={t.tools[b.id]}
              >
                {b.icon}
              </button>
            ))}
            <span className="editor-sep" />
            <button
              type="button"
              className={`editor-tool ${mirror ? 'active' : ''}`}
              onClick={() => setMirror((m) => !m)}
              aria-pressed={mirror}
              aria-label={t.mirror}
              title={t.mirror}
            >
              <SquareDashed size={18} />
            </button>
            <button
              type="button"
              className={`editor-tool ${showGrid ? 'active' : ''}`}
              onClick={() => setShowGrid((g) => !g)}
              aria-pressed={showGrid}
              aria-label={t.grid}
              title={t.grid}
            >
              <Grid3x3 size={18} />
            </button>
            <span className="editor-sep" />
            <button type="button" className="editor-tool" onClick={undo} disabled={!past.length} aria-label={t.undo} title={t.undo}>
              <Undo2 size={18} />
            </button>
            <button type="button" className="editor-tool" onClick={redo} disabled={!future.length} aria-label={t.redo} title={t.redo}>
              <Redo2 size={18} />
            </button>
            <button type="button" className="editor-tool" onClick={() => commit(flipHorizontal(sprite.cells))} aria-label={t.flip} title={t.flip}>
              <FlipHorizontal2 size={18} />
            </button>
            <button
              type="button"
              className="editor-tool"
              onClick={() => commit(sprite.cells.map((row) => row.map(() => EMPTY)))}
              aria-label={t.clear}
              title={t.clear}
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="editor-canvas-wrap">
            <canvas
              ref={canvasRef}
              className={`editor-canvas tool-${tool}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endStroke}
              onPointerCancel={endStroke}
              onPointerLeave={() => setHover(null)}
              aria-label={`${sprite.name} ${width}×${height}`}
            />
          </div>
          {notice && (
            <p className="editor-notice" role="status">
              {notice}
            </p>
          )}
        </main>

        {/* Palette, preview, export */}
        <aside className="editor-side">
          <section className="editor-panel">
            <div className="editor-panel-head">
              <h2>{t.palette}</h2>
              <span className={`editor-count ${colorCount > MAX_COLORS ? 'over' : ''}`}>{t.colorsOk(colorCount)}</span>
            </div>
            <div className="editor-swatches">
              {Object.entries(sprite.palette).map(([key, hex]) => (
                <button
                  key={key}
                  type="button"
                  className={`editor-swatch ${activeKey === key ? 'active' : ''}`}
                  style={{ background: hex }}
                  onClick={() => {
                    setActiveKey(key);
                    if (tool === 'eraser' || tool === 'picker') setTool('pencil');
                  }}
                  aria-label={`${key} ${hex}`}
                  aria-pressed={activeKey === key}
                  title={`${key} · ${hex}`}
                >
                  <span>{key}</span>
                </button>
              ))}
            </div>
            {sprite.palette[activeKey] && (
              <div className="editor-color-row">
                <input
                  id="active-color"
                  type="color"
                  value={sprite.palette[activeKey]}
                  onChange={(e) => setColor(activeKey, e.target.value)}
                  aria-label={`${activeKey}`}
                />
                <code>
                  {activeKey} · {sprite.palette[activeKey]}
                </code>
                <button type="button" className="editor-tool small" onClick={() => removeColor(activeKey)} aria-label={t.removeColor} title={t.removeColor}>
                  <Trash2 size={15} />
                </button>
              </div>
            )}
            <div className="editor-color-row">
              <input id="new-color" type="color" value={newColor} onChange={(e) => setNewColor(e.target.value)} aria-label={t.addColor} />
              <button type="button" className="btn-ghost-back compact" onClick={() => addColor(newColor)}>
                <Plus size={15} /> {t.addColor}
              </button>
            </div>
            <p className="editor-muted">{t.quick}</p>
            <div className="editor-quick">
              {QUICK_COLORS.map((hex) => (
                <button key={hex} type="button" style={{ background: hex }} onClick={() => addColor(hex)} aria-label={hex} title={hex} />
              ))}
            </div>
            {colorCount > MAX_COLORS && <p className="editor-warning">{t.colorLimit(colorCount)}</p>}
          </section>

          <section className="editor-panel">
            <h2>{t.preview}</h2>
            <div className="editor-previews">
              <figure className="editor-preview day">
                <svg width={width * 2.6} height={height * 2.6} shapeRendering="crispEdges" aria-hidden="true">
                  <PixelArt grid={grid} px={2.6} />
                </svg>
                <figcaption>{t.inGame}</figcaption>
              </figure>
              <figure className="editor-preview night">
                <svg width={width * 2.6} height={height * 2.6} shapeRendering="crispEdges" aria-hidden="true">
                  <PixelArt grid={grid} px={2.6} />
                </svg>
                <figcaption>{t.inGame}</figcaption>
              </figure>
              <figure className="editor-preview day">
                <svg width={width * 2.6} height={height * 2.6} shapeRendering="crispEdges" aria-hidden="true">
                  <PixelArt grid={grid} px={2.6} mono="#2b2b2b" />
                </svg>
                <figcaption>{t.locked}</figcaption>
              </figure>
              <figure className="editor-preview day big">
                <svg width={width * 5} height={height * 5} shapeRendering="crispEdges" aria-hidden="true">
                  <PixelArt grid={grid} px={5} />
                </svg>
                <figcaption>×5</figcaption>
              </figure>
            </div>
          </section>

          <section className="editor-panel">
            <div className="editor-panel-head">
              <h2>{t.exportTitle}</h2>
            </div>
            <p className="editor-muted">{t.exportHint}</p>
            <textarea id="sprite-code" className="editor-code" readOnly value={code} rows={8} spellCheck={false} />
            <div className="editor-actions">
              {canSaveToGame && (
                <button type="button" className="btn-blue-restart" onClick={saveToGame} title={t.saveGameHint}>
                  <Gamepad2 size={15} /> {t.saveGame}
                </button>
              )}
              <button type="button" className="btn-primary-play" onClick={saveToMine}>
                <Save size={15} /> {t.save}
              </button>
              <button type="button" className="btn-ghost-back" onClick={copyCode}>
                <Copy size={15} /> {t.copy}
              </button>
              <span className="editor-png">
                <button type="button" className="btn-ghost-back" onClick={downloadPng}>
                  <Download size={15} /> {t.png}
                </button>
                <select id="png-scale" value={pngScale} onChange={(e) => setPngScale(Number(e.target.value))} aria-label="PNG scale">
                  {[1, 4, 8, 16].map((s) => (
                    <option key={s} value={s}>
                      ×{s}
                    </option>
                  ))}
                </select>
              </span>
            </div>
          </section>

          <section className="editor-panel">
            <h2>{t.importTitle}</h2>
            <textarea
              id="sprite-import"
              className="editor-code"
              rows={4}
              value={importText}
              placeholder={t.importPlaceholder}
              onChange={(e) => setImportText(e.target.value)}
              spellCheck={false}
            />
            <button type="button" className="btn-ghost-back" onClick={importCode} disabled={!importText.trim()}>
              <Upload size={15} /> {t.importBtn}
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default SpriteEditor;
