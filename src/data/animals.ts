import { AnimalId, Language, LessonProgress, SessionRecord, WorldId } from '../types';
import { FINAL_WORLD, LESSONS, WORLD_INFO } from './curriculum';

/** How a companion joins the zoo */
export type UnlockRule =
  | { kind: 'starter' }
  /** Clear every stage of this world */
  | { kind: 'world'; world: WorldId }
  /** Pass any boss stage (the last stage of a world) at this speed or faster */
  | { kind: 'boss-wpm'; wpm: number }
  /** Open the sprite editor once */
  | { kind: 'editor' };

export interface AnimalCharacter {
  id: AnimalId;
  emoji: string;
  name: Record<Language, string>;
  /** Short label under the name once unlocked */
  habitatName: Record<Language, string>;
  tagline: Record<Language, string>;
  unlockRequirementText: Record<Language, string>;
  unlock: UnlockRule;
  /** Hidden as "???" until unlocked */
  secret?: boolean;
  accentColor: string;
}

/** Speeds for the two speed secrets, reached in any boss stage */
export const CHEETAH_BOSS_WPM = 45;
export const TREX_BOSS_WPM = 65;

const worldAnimal = (
  id: AnimalId,
  emoji: string,
  world: WorldId,
  name: Record<Language, string>,
  tagline: Record<Language, string>
): AnimalCharacter => {
  const info = WORLD_INFO[world];
  const previous = world > 1 ? WORLD_INFO[(world - 1) as WorldId] : null;
  return {
    id,
    emoji,
    name,
    habitatName: info.name,
    tagline,
    unlockRequirementText: previous
      ? { es: `Supera el mundo ${world - 1} (${previous.name.es})`, en: `Clear world ${world - 1} (${previous.name.en})` }
      : { es: 'Inicial', en: 'Starter' },
    unlock: world === 1 ? { kind: 'starter' } : { kind: 'world', world: (world - 1) as WorldId },
    secret: info.secret,
    accentColor: info.color,
  };
};

export const ANIMALS: AnimalCharacter[] = [
  worldAnimal('turtle', '🐢', 1, { es: 'Tortuga', en: 'Turtle' }, { es: 'Paso firme en la fila guía', en: 'Steady home row precision' }),
  worldAnimal('toucan', '🐦', 2, { es: 'Tucán', en: 'Toucan' }, { es: 'Alcance ágil en la fila superior', en: 'Agile top-row flyer' }),
  worldAnimal('kangaroo', '🦘', 3, { es: 'Canguro', en: 'Kangaroo' }, { es: 'Saltos limpios a la fila inferior', en: 'Clean hops to the bottom row' }),
  worldAnimal('lion', '🦁', 4, { es: 'León', en: 'Lion' }, { es: 'Rey de las mayúsculas', en: 'King of capitals' }),
  worldAnimal('owl', '🦉', 5, { es: 'Búho', en: 'Owl' }, { es: 'Guardián nocturno de las tildes', en: 'Night keeper of accents' }),
  worldAnimal('zebra', '🦓', 6, { es: 'Cebra', en: 'Zebra' }, { es: 'Rayas de números y símbolos', en: 'Stripes of numbers and symbols' }),
  worldAnimal('crocodile', '🐊', 7, { es: 'Cocodrilo', en: 'Crocodile' }, { es: 'Paciencia y palabras frecuentes', en: 'Patience and common words' }),
  worldAnimal('bear', '🐻', 8, { es: 'Oso', en: 'Bear' }, { es: 'Ritmo parejo como la miel', en: 'Smooth rhythm like honey' }),
  worldAnimal('hippo', '🦛', 9, { es: 'Hipopótamo', en: 'Hippo' }, { es: 'Calma por fuera, velocidad por dentro', en: 'Calm outside, fast inside' }),
  {
    ...worldAnimal('penguin', '🐧', 10, { es: 'Tux', en: 'Tux' }, { es: 'El pingüino hacker del Ártico', en: 'The hacker penguin of the Arctic' }),
    unlockRequirementText: { es: 'Termina el juego', en: 'Finish the game' },
  },
  {
    id: 'cheetah',
    emoji: '🐆',
    name: { es: 'Guepardo', en: 'Cheetah' },
    habitatName: { es: `Récord ${CHEETAH_BOSS_WPM}+ PPM`, en: `${CHEETAH_BOSS_WPM}+ WPM record` },
    tagline: { es: 'El más veloz de la sabana', en: 'The fastest of the savanna' },
    unlockRequirementText: {
      es: `Supera un jefe a ${CHEETAH_BOSS_WPM}+ PPM`,
      en: `Beat a boss stage at ${CHEETAH_BOSS_WPM}+ WPM`,
    },
    unlock: { kind: 'boss-wpm', wpm: CHEETAH_BOSS_WPM },
    accentColor: '#e8a93c',
  },
  {
    id: 'dino',
    emoji: '🦖',
    name: { es: 'T-Rex', en: 'T-Rex' },
    habitatName: { es: `Leyenda ${TREX_BOSS_WPM}+ PPM`, en: `${TREX_BOSS_WPM}+ WPM legend` },
    tagline: { es: 'Más rápido que el guepardo', en: 'Even faster than the cheetah' },
    unlockRequirementText: {
      es: `Supera un jefe a ${TREX_BOSS_WPM}+ PPM`,
      en: `Beat a boss stage at ${TREX_BOSS_WPM}+ WPM`,
    },
    unlock: { kind: 'boss-wpm', wpm: TREX_BOSS_WPM },
    accentColor: '#71717a',
  },
  {
    id: 'panda',
    emoji: '🐼',
    name: { es: 'Panda', en: 'Panda' },
    habitatName: { es: 'Taller de sprites', en: 'Sprite workshop' },
    tagline: { es: 'El primo artista del oso', en: "The bear's artist cousin" },
    unlockRequirementText: { es: 'Abre el taller de sprites', en: 'Open the sprite workshop' },
    unlock: { kind: 'editor' },
    accentColor: '#4a4a52',
  },
];

export function isWorldCleared(world: WorldId, lessonProgress: Record<string, LessonProgress>): boolean {
  const stagesInWorld = LESSONS.filter((l) => l.world === world);
  if (stagesInWorld.length === 0) return false;
  return stagesInWorld.every((stage) => Boolean(lessonProgress[stage.id]?.cleared));
}

/** World 1 is always open; every other world opens once the one before it is cleared */
export function isWorldUnlocked(world: WorldId, lessonProgress: Record<string, LessonProgress>, unlockAll = false): boolean {
  return unlockAll || world === 1 || isWorldCleared((world - 1) as WorldId, lessonProgress);
}

/** Clearing the final world finishes the game */
export function isGameFinished(lessonProgress: Record<string, LessonProgress>): boolean {
  return isWorldCleared(FINAL_WORLD, lessonProgress);
}

export function getWorldProgressCount(
  world: WorldId,
  lessonProgress: Record<string, LessonProgress>
): { cleared: number; total: number } {
  const stages = LESSONS.filter((l) => l.world === world);
  const cleared = stages.filter((s) => Boolean(lessonProgress[s.id]?.cleared)).length;
  return { cleared, total: stages.length };
}

export function getMaxRecordedWpm(lessonProgress: Record<string, LessonProgress>, history: SessionRecord[] = []): number {
  let best = 0;
  for (const p of Object.values(lessonProgress)) {
    if (p.bestWpm > best) best = p.bestWpm;
  }
  for (const h of history) {
    if (h.passed && h.wpm > best) best = h.wpm;
  }
  return best;
}

const BOSS_IDS = new Set(LESSONS.filter((l) => l.stageMode === 'boss').map((l) => l.id));

/** Best speed in a passed boss stage, from saved progress or from the session history */
export function getBestBossWpm(lessonProgress: Record<string, LessonProgress>, history: SessionRecord[] = []): number {
  let best = 0;
  for (const p of Object.values(lessonProgress)) {
    if (BOSS_IDS.has(p.lessonId) && p.cleared && p.bestWpm > best) best = p.bestWpm;
  }
  for (const h of history) {
    if (h.passed && h.lessonId && BOSS_IDS.has(h.lessonId) && h.wpm > best) best = h.wpm;
  }
  return best;
}

export function isAnimalUnlocked(
  animalId: AnimalId,
  lessonProgress: Record<string, LessonProgress>,
  unlockAll = false,
  history: SessionRecord[] = [],
  usedSpriteEditor = false
): boolean {
  if (unlockAll) return true;
  const animal = ANIMALS.find((a) => a.id === animalId);
  if (!animal) return false;
  switch (animal.unlock.kind) {
    case 'starter':
      return true;
    case 'world':
      return isWorldCleared(animal.unlock.world, lessonProgress);
    case 'boss-wpm':
      return getBestBossWpm(lessonProgress, history) >= animal.unlock.wpm;
    case 'editor':
      return usedSpriteEditor;
  }
}
