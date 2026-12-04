import { AnimalId, BiomeId, Language, LessonProgress, SessionRecord, WorldId } from '../types';
import { LESSONS } from './curriculum';

export interface AnimalCharacter {
  id: AnimalId;
  emoji: string;
  name: Record<Language, string>;
  habitatName: Record<Language, string>;
  tagline: Record<Language, string>;
  unlockRequirementText: Record<Language, string>;
  requiredClearedWorld: WorldId | null;
  bonusWpmUnlock?: number; // Special Easter-egg unlock (e.g. 40+ WPM unlocks Pixel T-Rex!)
  bonusAccuracyUnlock?: number; // Secret unlock by precision (e.g. 98%+ accuracy unlocks the Owl)
  homeWorld: WorldId;
  biome: BiomeId;
  accentColor: string;
}

export const ANIMALS: AnimalCharacter[] = [
  {
    id: 'turtle',
    emoji: '🐢',
    name: { es: 'Tortuga', en: 'Turtle' },
    habitatName: { es: 'Bosque', en: 'Forest' },
    tagline: {
      es: 'Paso firme en la Fila Guía',
      en: 'Steady Home Row precision',
    },
    unlockRequirementText: {
      es: 'Inicial',
      en: 'Starter',
    },
    requiredClearedWorld: null,
    homeWorld: 1,
    biome: 'forest',
    accentColor: '#16a34a',
  },
  {
    id: 'toucan',
    emoji: '🦜',
    name: { es: 'Tucán', en: 'Toucan' },
    habitatName: { es: 'Selva', en: 'Jungle' },
    tagline: {
      es: 'Alcance ágil en la fila superior',
      en: 'Agile top-row canopy flyer',
    },
    unlockRequirementText: {
      es: 'Supera Hábitat 1 (Bosque)',
      en: 'Clear Habitat 1 (Forest)',
    },
    requiredClearedWorld: 1,
    homeWorld: 2,
    biome: 'jungle',
    accentColor: '#0d9488',
  },
  {
    id: 'kangaroo',
    emoji: '🦘',
    name: { es: 'Canguro', en: 'Kangaroo' },
    habitatName: { es: 'Desierto', en: 'Desert' },
    tagline: {
      es: 'Saltos limpios en fila inferior y Shift',
      en: 'Desert hopper for bottom row & Shift',
    },
    unlockRequirementText: {
      es: 'Supera Hábitat 2 (Selva)',
      en: 'Clear Habitat 2 (Jungle)',
    },
    requiredClearedWorld: 2,
    homeWorld: 3,
    biome: 'desert',
    accentColor: '#d97706',
  },
  {
    id: 'penguin',
    emoji: '🐧',
    name: { es: 'Pingüino', en: 'Penguin' },
    habitatName: { es: 'Polo Sur', en: 'South Pole' },
    tagline: {
      es: 'Deslizamiento veloz contrarreloj',
      en: 'High-speed polar time-trial glider',
    },
    unlockRequirementText: {
      es: 'Supera Hábitat 3 (Desierto)',
      en: 'Clear Habitat 3 (Desert)',
    },
    requiredClearedWorld: 3,
    homeWorld: 4,
    biome: 'south-pole',
    accentColor: '#0284c7',
  },
  {
    id: 'lion',
    emoji: '🦁',
    name: { es: 'León', en: 'Lion' },
    habitatName: { es: 'Rey del Zoo', en: 'Zoo King' },
    tagline: {
      es: 'Campeón de los 4 hábitats',
      en: 'Champion of all 4 habitats',
    },
    unlockRequirementText: {
      es: 'Supera Hábitat 4 (Polo Sur)',
      en: 'Clear Habitat 4 (South Pole)',
    },
    requiredClearedWorld: 4,
    homeWorld: 4,
    biome: 'desert',
    accentColor: '#ca8a04',
  },
  {
    id: 'dino',
    emoji: '🦖',
    name: { es: 'Pixel T-Rex', en: 'Pixel T-Rex' },
    habitatName: { es: 'Secreto 40+ PPM', en: 'Secret 40+ WPM' },
    tagline: {
      es: 'Leyenda retro desbloqueada por velocidad',
      en: 'Retro desert runner unlocked by speed',
    },
    unlockRequirementText: {
      es: 'Alcanza 40+ PPM en cualquier nivel',
      en: 'Reach 40+ WPM in any stage',
    },
    requiredClearedWorld: null,
    bonusWpmUnlock: 40,
    homeWorld: 3,
    biome: 'desert',
    accentColor: '#71717a',
  },
  {
    id: 'owl',
    emoji: '🦉',
    name: { es: 'Búho', en: 'Owl' },
    habitatName: { es: 'Secreto 98% precisión', en: 'Secret 98% accuracy' },
    tagline: {
      es: 'Guardián nocturno de la precisión',
      en: 'Wise night keeper of accuracy',
    },
    unlockRequirementText: {
      es: 'Supera un nivel con 98%+ de precisión',
      en: 'Clear a stage with 98%+ accuracy',
    },
    requiredClearedWorld: null,
    bonusAccuracyUnlock: 98,
    homeWorld: 1,
    biome: 'forest',
    accentColor: '#6b4a3a',
  },
];

export function isWorldCleared(
  world: WorldId,
  lessonProgress: Record<string, LessonProgress>
): boolean {
  const stagesInWorld = LESSONS.filter((l) => l.world === world);
  if (stagesInWorld.length === 0) return false;
  return stagesInWorld.every((stage) => Boolean(lessonProgress[stage.id]?.cleared));
}

export function getWorldProgressCount(
  world: WorldId,
  lessonProgress: Record<string, LessonProgress>
): { cleared: number; total: number } {
  const stages = LESSONS.filter((l) => l.world === world);
  const cleared = stages.filter((s) => Boolean(lessonProgress[s.id]?.cleared)).length;
  return { cleared, total: stages.length };
}

export function getMaxRecordedWpm(
  lessonProgress: Record<string, LessonProgress>,
  history: SessionRecord[] = []
): number {
  let best = 0;
  for (const p of Object.values(lessonProgress)) {
    if (p.bestWpm > best) best = p.bestWpm;
  }
  for (const h of history) {
    if (h.passed && h.wpm > best) best = h.wpm;
  }
  return best;
}

export function getMaxRecordedAccuracy(
  lessonProgress: Record<string, LessonProgress>,
  history: SessionRecord[] = []
): number {
  let best = 0;
  for (const p of Object.values(lessonProgress)) {
    if (p.cleared && p.bestAccuracy > best) best = p.bestAccuracy;
  }
  for (const h of history) {
    if (h.passed && h.accuracy > best) best = h.accuracy;
  }
  return best;
}

export function isAnimalUnlocked(
  animalId: AnimalId,
  lessonProgress: Record<string, LessonProgress>,
  unlockAll = false,
  history: SessionRecord[] = []
): boolean {
  if (unlockAll) return true;
  const animal = ANIMALS.find((a) => a.id === animalId);
  if (!animal) return false;
  if (animal.bonusWpmUnlock) {
    return getMaxRecordedWpm(lessonProgress, history) >= animal.bonusWpmUnlock;
  }
  if (animal.bonusAccuracyUnlock) {
    return getMaxRecordedAccuracy(lessonProgress, history) >= animal.bonusAccuracyUnlock;
  }
  if (animal.requiredClearedWorld === null) return true;
  return isWorldCleared(animal.requiredClearedWorld, lessonProgress);
}
