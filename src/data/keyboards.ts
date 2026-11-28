import { FingerId, KeyboardLayoutId, KeyDef, Language } from '../types';

export const FINGER_INFO: Record<
  FingerId,
  { color: string; bgSoft: string; name: Record<Language, string>; hand: 'left' | 'right' | 'both' }
> = {
  'left-pinky': {
    color: '#f43f5e',
    bgSoft: 'rgba(244, 63, 94, 0.18)',
    name: { es: 'Meñique Izquierdo', en: 'Left Pinky' },
    hand: 'left',
  },
  'left-ring': {
    color: '#fb923c',
    bgSoft: 'rgba(251, 146, 60, 0.18)',
    name: { es: 'Anular Izquierdo', en: 'Left Ring' },
    hand: 'left',
  },
  'left-middle': {
    color: '#eab308',
    bgSoft: 'rgba(234, 179, 8, 0.18)',
    name: { es: 'Medio Izquierdo', en: 'Left Middle' },
    hand: 'left',
  },
  'left-index': {
    color: '#22c55e',
    bgSoft: 'rgba(34, 197, 94, 0.18)',
    name: { es: 'Índice Izquierdo', en: 'Left Index' },
    hand: 'left',
  },
  thumb: {
    color: '#94a3b8',
    bgSoft: 'rgba(148, 163, 184, 0.2)',
    name: { es: 'Pulgares (Espacio)', en: 'Thumbs (Space)' },
    hand: 'both',
  },
  'right-index': {
    color: '#06b6d4',
    bgSoft: 'rgba(6, 182, 212, 0.18)',
    name: { es: 'Índice Derecho', en: 'Right Index' },
    hand: 'right',
  },
  'right-middle': {
    color: '#3b82f6',
    bgSoft: 'rgba(59, 130, 246, 0.18)',
    name: { es: 'Medio Derecho', en: 'Right Middle' },
    hand: 'right',
  },
  'right-ring': {
    color: '#a855f7',
    bgSoft: 'rgba(168, 85, 247, 0.18)',
    name: { es: 'Anular Derecho', en: 'Right Ring' },
    hand: 'right',
  },
  'right-pinky': {
    color: '#ec4899',
    bgSoft: 'rgba(236, 72, 153, 0.18)',
    name: { es: 'Meñique Derecho', en: 'Right Pinky' },
    hand: 'right',
  },
};

export const KEYBOARD_LAYOUTS: Record<KeyboardLayoutId, { name: string; rows: KeyDef[][] }> = {
  'es-latam': {
    name: 'Español (Latinoamérica — QWERTY)',
    rows: [
      [
        { id: '|', label: '|', shiftLabel: '°', finger: 'left-pinky', width: 1 },
        { id: '1', label: '1', shiftLabel: '!', finger: 'left-pinky' },
        { id: '2', label: '2', shiftLabel: '"', finger: 'left-ring' },
        { id: '3', label: '3', shiftLabel: '#', finger: 'left-middle' },
        { id: '4', label: '4', shiftLabel: '$', finger: 'left-index' },
        { id: '5', label: '5', shiftLabel: '%', finger: 'left-index' },
        { id: '6', label: '6', shiftLabel: '&', finger: 'right-index' },
        { id: '7', label: '7', shiftLabel: '/', finger: 'right-index' },
        { id: '8', label: '8', shiftLabel: '(', finger: 'right-middle' },
        { id: '9', label: '9', shiftLabel: ')', finger: 'right-ring' },
        { id: '0', label: '0', shiftLabel: '=', finger: 'right-pinky' },
        { id: "'", label: "'", shiftLabel: '?', finger: 'right-pinky' },
        { id: '¿', label: '¿', shiftLabel: '¡', finger: 'right-pinky' },
        { id: 'backspace', label: '⌫', finger: 'right-pinky', width: 2 },
      ],
      [
        { id: 'tab', label: 'Tab', finger: 'left-pinky', width: 1.5 },
        { id: 'q', label: 'q', shiftLabel: 'Q', finger: 'left-pinky' },
        { id: 'w', label: 'w', shiftLabel: 'W', finger: 'left-ring' },
        { id: 'e', label: 'e', shiftLabel: 'E', finger: 'left-middle' },
        { id: 'r', label: 'r', shiftLabel: 'R', finger: 'left-index' },
        { id: 't', label: 't', shiftLabel: 'T', finger: 'left-index' },
        { id: 'y', label: 'y', shiftLabel: 'Y', finger: 'right-index' },
        { id: 'u', label: 'u', shiftLabel: 'U', finger: 'right-index' },
        { id: 'i', label: 'i', shiftLabel: 'I', finger: 'right-middle' },
        { id: 'o', label: 'o', shiftLabel: 'O', finger: 'right-ring' },
        { id: 'p', label: 'p', shiftLabel: 'P', finger: 'right-pinky' },
        { id: 'dead-acute', label: '´', shiftLabel: '¨', finger: 'right-pinky' },
        { id: '+', label: '+', shiftLabel: '*', finger: 'right-pinky' },
        { id: 'backslash', label: '}', shiftLabel: ']', finger: 'right-pinky', width: 1.5 },
      ],
      [
        { id: 'caps', label: 'Bloq', finger: 'left-pinky', width: 1.8 },
        { id: 'a', label: 'a', shiftLabel: 'A', finger: 'left-pinky', isHomeKey: true },
        { id: 's', label: 's', shiftLabel: 'S', finger: 'left-ring', isHomeKey: true },
        { id: 'd', label: 'd', shiftLabel: 'D', finger: 'left-middle', isHomeKey: true },
        { id: 'f', label: 'f', shiftLabel: 'F', finger: 'left-index', isHomeKey: true, bump: true },
        { id: 'g', label: 'g', shiftLabel: 'G', finger: 'left-index' },
        { id: 'h', label: 'h', shiftLabel: 'H', finger: 'right-index' },
        { id: 'j', label: 'j', shiftLabel: 'J', finger: 'right-index', isHomeKey: true, bump: true },
        { id: 'k', label: 'k', shiftLabel: 'K', finger: 'right-middle', isHomeKey: true },
        { id: 'l', label: 'l', shiftLabel: 'L', finger: 'right-ring', isHomeKey: true },
        { id: 'ñ', label: 'ñ', shiftLabel: 'Ñ', finger: 'right-pinky', isHomeKey: true },
        { id: '{', label: '{', shiftLabel: '[', finger: 'right-pinky' },
        { id: 'enter', label: 'Enter ↵', finger: 'right-pinky', width: 2.2 },
      ],
      [
        { id: 'shift-left', label: '⇧ Shift', finger: 'left-pinky', width: 2.3 },
        { id: 'z', label: 'z', shiftLabel: 'Z', finger: 'left-pinky' },
        { id: 'x', label: 'x', shiftLabel: 'X', finger: 'left-ring' },
        { id: 'c', label: 'c', shiftLabel: 'C', finger: 'left-middle' },
        { id: 'v', label: 'v', shiftLabel: 'V', finger: 'left-index' },
        { id: 'b', label: 'b', shiftLabel: 'B', finger: 'left-index' },
        { id: 'n', label: 'n', shiftLabel: 'N', finger: 'right-index' },
        { id: 'm', label: 'm', shiftLabel: 'M', finger: 'right-index' },
        { id: ',', label: ',', shiftLabel: ';', finger: 'right-middle' },
        { id: '.', label: '.', shiftLabel: ':', finger: 'right-ring' },
        { id: '-', label: '-', shiftLabel: '_', finger: 'right-pinky' },
        { id: 'shift-right', label: 'Shift ⇧', finger: 'right-pinky', width: 2.7 },
      ],
      [{ id: ' ', label: 'Espacio / Space', finger: 'thumb', width: 8 }],
    ],
  },
  'es-spain': {
    name: 'Español (España — QWERTY)',
    rows: [
      [
        { id: 'º', label: 'º', shiftLabel: 'ª', finger: 'left-pinky', width: 1 },
        { id: '1', label: '1', shiftLabel: '!', finger: 'left-pinky' },
        { id: '2', label: '2', shiftLabel: '"', finger: 'left-ring' },
        { id: '3', label: '3', shiftLabel: '·', finger: 'left-middle' },
        { id: '4', label: '4', shiftLabel: '$', finger: 'left-index' },
        { id: '5', label: '5', shiftLabel: '%', finger: 'left-index' },
        { id: '6', label: '6', shiftLabel: '&', finger: 'right-index' },
        { id: '7', label: '7', shiftLabel: '/', finger: 'right-index' },
        { id: '8', label: '8', shiftLabel: '(', finger: 'right-middle' },
        { id: '9', label: '9', shiftLabel: ')', finger: 'right-ring' },
        { id: '0', label: '0', shiftLabel: '=', finger: 'right-pinky' },
        { id: "'", label: "'", shiftLabel: '?', finger: 'right-pinky' },
        { id: '¡', label: '¡', shiftLabel: '¿', finger: 'right-pinky' },
        { id: 'backspace', label: '⌫', finger: 'right-pinky', width: 2 },
      ],
      [
        { id: 'tab', label: 'Tab', finger: 'left-pinky', width: 1.5 },
        { id: 'q', label: 'q', shiftLabel: 'Q', finger: 'left-pinky' },
        { id: 'w', label: 'w', shiftLabel: 'W', finger: 'left-ring' },
        { id: 'e', label: 'e', shiftLabel: 'E', finger: 'left-middle' },
        { id: 'r', label: 'r', shiftLabel: 'R', finger: 'left-index' },
        { id: 't', label: 't', shiftLabel: 'T', finger: 'left-index' },
        { id: 'y', label: 'y', shiftLabel: 'Y', finger: 'right-index' },
        { id: 'u', label: 'u', shiftLabel: 'U', finger: 'right-index' },
        { id: 'i', label: 'i', shiftLabel: 'I', finger: 'right-middle' },
        { id: 'o', label: 'o', shiftLabel: 'O', finger: 'right-ring' },
        { id: 'p', label: 'p', shiftLabel: 'P', finger: 'right-pinky' },
        { id: '`', label: '`', shiftLabel: '^', finger: 'right-pinky' },
        { id: '+', label: '+', shiftLabel: '*', finger: 'right-pinky' },
        { id: 'ç', label: 'ç', shiftLabel: 'Ç', finger: 'right-pinky', width: 1.5 },
      ],
      [
        { id: 'caps', label: 'Bloq', finger: 'left-pinky', width: 1.8 },
        { id: 'a', label: 'a', shiftLabel: 'A', finger: 'left-pinky', isHomeKey: true },
        { id: 's', label: 's', shiftLabel: 'S', finger: 'left-ring', isHomeKey: true },
        { id: 'd', label: 'd', shiftLabel: 'D', finger: 'left-middle', isHomeKey: true },
        { id: 'f', label: 'f', shiftLabel: 'F', finger: 'left-index', isHomeKey: true, bump: true },
        { id: 'g', label: 'g', shiftLabel: 'G', finger: 'left-index' },
        { id: 'h', label: 'h', shiftLabel: 'H', finger: 'right-index' },
        { id: 'j', label: 'j', shiftLabel: 'J', finger: 'right-index', isHomeKey: true, bump: true },
        { id: 'k', label: 'k', shiftLabel: 'K', finger: 'right-middle', isHomeKey: true },
        { id: 'l', label: 'l', shiftLabel: 'L', finger: 'right-ring', isHomeKey: true },
        { id: 'ñ', label: 'ñ', shiftLabel: 'Ñ', finger: 'right-pinky', isHomeKey: true },
        { id: 'dead-acute', label: '´', shiftLabel: '¨', finger: 'right-pinky' },
        { id: 'enter', label: 'Enter ↵', finger: 'right-pinky', width: 2.2 },
      ],
      [
        { id: 'shift-left', label: '⇧ Shift', finger: 'left-pinky', width: 2.3 },
        { id: 'z', label: 'z', shiftLabel: 'Z', finger: 'left-pinky' },
        { id: 'x', label: 'x', shiftLabel: 'X', finger: 'left-ring' },
        { id: 'c', label: 'c', shiftLabel: 'C', finger: 'left-middle' },
        { id: 'v', label: 'v', shiftLabel: 'V', finger: 'left-index' },
        { id: 'b', label: 'b', shiftLabel: 'B', finger: 'left-index' },
        { id: 'n', label: 'n', shiftLabel: 'N', finger: 'right-index' },
        { id: 'm', label: 'm', shiftLabel: 'M', finger: 'right-index' },
        { id: ',', label: ',', shiftLabel: ';', finger: 'right-middle' },
        { id: '.', label: '.', shiftLabel: ':', finger: 'right-ring' },
        { id: '-', label: '-', shiftLabel: '_', finger: 'right-pinky' },
        { id: 'shift-right', label: 'Shift ⇧', finger: 'right-pinky', width: 2.7 },
      ],
      [{ id: ' ', label: 'Espacio / Space', finger: 'thumb', width: 8 }],
    ],
  },
  'en-us': {
    name: 'English (US — QWERTY)',
    rows: [
      [
        { id: '`', label: '`', shiftLabel: '~', finger: 'left-pinky', width: 1 },
        { id: '1', label: '1', shiftLabel: '!', finger: 'left-pinky' },
        { id: '2', label: '2', shiftLabel: '@', finger: 'left-ring' },
        { id: '3', label: '3', shiftLabel: '#', finger: 'left-middle' },
        { id: '4', label: '4', shiftLabel: '$', finger: 'left-index' },
        { id: '5', label: '5', shiftLabel: '%', finger: 'left-index' },
        { id: '6', label: '6', shiftLabel: '^', finger: 'right-index' },
        { id: '7', label: '7', shiftLabel: '&', finger: 'right-index' },
        { id: '8', label: '8', shiftLabel: '*', finger: 'right-middle' },
        { id: '9', label: '9', shiftLabel: '(', finger: 'right-ring' },
        { id: '0', label: '0', shiftLabel: ')', finger: 'right-pinky' },
        { id: '-', label: '-', shiftLabel: '_', finger: 'right-pinky' },
        { id: '=', label: '=', shiftLabel: '+', finger: 'right-pinky' },
        { id: 'backspace', label: '⌫', finger: 'right-pinky', width: 2 },
      ],
      [
        { id: 'tab', label: 'Tab', finger: 'left-pinky', width: 1.5 },
        { id: 'q', label: 'q', shiftLabel: 'Q', finger: 'left-pinky' },
        { id: 'w', label: 'w', shiftLabel: 'W', finger: 'left-ring' },
        { id: 'e', label: 'e', shiftLabel: 'E', finger: 'left-middle' },
        { id: 'r', label: 'r', shiftLabel: 'R', finger: 'left-index' },
        { id: 't', label: 't', shiftLabel: 'T', finger: 'left-index' },
        { id: 'y', label: 'y', shiftLabel: 'Y', finger: 'right-index' },
        { id: 'u', label: 'u', shiftLabel: 'U', finger: 'right-index' },
        { id: 'i', label: 'i', shiftLabel: 'I', finger: 'right-middle' },
        { id: 'o', label: 'o', shiftLabel: 'O', finger: 'right-ring' },
        { id: 'p', label: 'p', shiftLabel: 'P', finger: 'right-pinky' },
        { id: '[', label: '[', shiftLabel: '{', finger: 'right-pinky' },
        { id: ']', label: ']', shiftLabel: '}', finger: 'right-pinky' },
        { id: '\\', label: '\\', shiftLabel: '|', finger: 'right-pinky', width: 1.5 },
      ],
      [
        { id: 'caps', label: 'Caps', finger: 'left-pinky', width: 1.8 },
        { id: 'a', label: 'a', shiftLabel: 'A', finger: 'left-pinky', isHomeKey: true },
        { id: 's', label: 's', shiftLabel: 'S', finger: 'left-ring', isHomeKey: true },
        { id: 'd', label: 'd', shiftLabel: 'D', finger: 'left-middle', isHomeKey: true },
        { id: 'f', label: 'f', shiftLabel: 'F', finger: 'left-index', isHomeKey: true, bump: true },
        { id: 'g', label: 'g', shiftLabel: 'G', finger: 'left-index' },
        { id: 'h', label: 'h', shiftLabel: 'H', finger: 'right-index' },
        { id: 'j', label: 'j', shiftLabel: 'J', finger: 'right-index', isHomeKey: true, bump: true },
        { id: 'k', label: 'k', shiftLabel: 'K', finger: 'right-middle', isHomeKey: true },
        { id: 'l', label: 'l', shiftLabel: 'L', finger: 'right-ring', isHomeKey: true },
        { id: ';', label: ';', shiftLabel: ':', finger: 'right-pinky', isHomeKey: true },
        { id: "'", label: "'", shiftLabel: '"', finger: 'right-pinky' },
        { id: 'enter', label: 'Enter ↵', finger: 'right-pinky', width: 2.2 },
      ],
      [
        { id: 'shift-left', label: '⇧ Shift', finger: 'left-pinky', width: 2.3 },
        { id: 'z', label: 'z', shiftLabel: 'Z', finger: 'left-pinky' },
        { id: 'x', label: 'x', shiftLabel: 'X', finger: 'left-ring' },
        { id: 'c', label: 'c', shiftLabel: 'C', finger: 'left-middle' },
        { id: 'v', label: 'v', shiftLabel: 'V', finger: 'left-index' },
        { id: 'b', label: 'b', shiftLabel: 'B', finger: 'left-index' },
        { id: 'n', label: 'n', shiftLabel: 'N', finger: 'right-index' },
        { id: 'm', label: 'm', shiftLabel: 'M', finger: 'right-index' },
        { id: ',', label: ',', shiftLabel: '<', finger: 'right-middle' },
        { id: '.', label: '.', shiftLabel: '>', finger: 'right-ring' },
        { id: '/', label: '/', shiftLabel: '?', finger: 'right-pinky' },
        { id: 'shift-right', label: 'Shift ⇧', finger: 'right-pinky', width: 2.7 },
      ],
      [{ id: ' ', label: 'Space', finger: 'thumb', width: 8 }],
    ],
  },
};

const ACCENT_BASE_MAP: Record<string, { base: string; needsShift: boolean }> = {
  á: { base: 'a', needsShift: false },
  é: { base: 'e', needsShift: false },
  í: { base: 'i', needsShift: false },
  ó: { base: 'o', needsShift: false },
  ú: { base: 'u', needsShift: false },
  Á: { base: 'a', needsShift: true },
  É: { base: 'e', needsShift: true },
  Í: { base: 'i', needsShift: true },
  Ó: { base: 'o', needsShift: true },
  Ú: { base: 'u', needsShift: true },
  ü: { base: 'u', needsShift: true },
  Ü: { base: 'u', needsShift: true },
};

export interface ResolvedKeyGuidance {
  keyIds: string[];
  primaryFinger: FingerId;
  secondaryFinger?: FingerId;
  hint?: string;
}

export function resolveCharToKeys(char: string, layoutId: KeyboardLayoutId): ResolvedKeyGuidance {
  if (!char) {
    return { keyIds: [], primaryFinger: 'thumb' };
  }
  if (char === ' ') {
    return { keyIds: [' '], primaryFinger: 'thumb' };
  }
  if (char === '\n') {
    return { keyIds: ['enter'], primaryFinger: 'right-pinky' };
  }

  const layout = KEYBOARD_LAYOUTS[layoutId];
  const allKeys = layout.rows.flat();

  // Check accented vowel
  const accentInfo = ACCENT_BASE_MAP[char];
  if (accentInfo) {
    const baseKey = allKeys.find((k) => k.label === accentInfo.base);
    const primaryFinger = baseKey?.finger ?? 'left-index';
    const keyIds = ['dead-acute', baseKey?.id ?? accentInfo.base];
    if (accentInfo.needsShift) {
      const shiftKey = FINGER_INFO[primaryFinger].hand === 'left' ? 'shift-right' : 'shift-left';
      keyIds.push(shiftKey);
    }
    return {
      keyIds,
      primaryFinger,
      secondaryFinger: 'right-pinky',
      hint: `´ + ${accentInfo.needsShift ? 'Shift + ' : ''}${accentInfo.base.toUpperCase()}`,
    };
  }

  // Exact unshifted match
  const exact = allKeys.find((k) => k.label === char);
  if (exact) {
    return { keyIds: [exact.id], primaryFinger: exact.finger };
  }

  // Shifted match
  const shifted = allKeys.find((k) => k.shiftLabel === char);
  if (shifted) {
    const oppositeShift = FINGER_INFO[shifted.finger].hand === 'left' ? 'shift-right' : 'shift-left';
    const shiftFinger: FingerId = oppositeShift === 'shift-right' ? 'right-pinky' : 'left-pinky';
    return {
      keyIds: [shifted.id, oppositeShift],
      primaryFinger: shifted.finger,
      secondaryFinger: shiftFinger,
    };
  }

  // Fallback lowercase lookup
  const lower = allKeys.find((k) => k.label === char.toLowerCase());
  if (lower) {
    const isUpper = char !== char.toLowerCase();
    if (isUpper) {
      const oppositeShift = FINGER_INFO[lower.finger].hand === 'left' ? 'shift-right' : 'shift-left';
      const shiftFinger: FingerId = oppositeShift === 'shift-right' ? 'right-pinky' : 'left-pinky';
      return {
        keyIds: [lower.id, oppositeShift],
        primaryFinger: lower.finger,
        secondaryFinger: shiftFinger,
      };
    }
    return { keyIds: [lower.id], primaryFinger: lower.finger };
  }

  return { keyIds: [], primaryFinger: 'right-index' };
}
