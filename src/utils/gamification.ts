import {
  Achievement,
  AnimalId,
  Language,
  Lesson,
  LessonProgress,
  SessionRecord,
  UserProfileState,
} from '../types';
import { LESSONS } from '../data/curriculum';
import { ANIMALS, isGameFinished, isWorldCleared } from '../data/animals';
import { resolveInitialLanguage } from '../i18n';

const STORAGE_KEY = 'typingzoo_profile_v1';
const LEGACY_STORAGE_KEY = 'mecanografiate_profile_v1';

export interface RankInfo {
  level: number;
  title: Record<Language, string>;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPct: number;
}

const RANK_TITLES: { minLevel: number; es: string; en: string }[] = [
  { minLevel: 1, es: 'Principiante', en: 'Beginner' },
  { minLevel: 3, es: 'Explorador', en: 'Explorer' },
  { minLevel: 5, es: 'Guardabosques', en: 'Park Ranger' },
  { minLevel: 8, es: 'Mecanógrafo', en: 'Touch Typist' },
  { minLevel: 12, es: 'Experto', en: 'Expert' },
  { minLevel: 16, es: 'Maestro del Zoo', en: 'Zoo Master' },
  { minLevel: 20, es: 'Gran Leyenda', en: 'Grand Legend' },
];

export function getRankInfo(xp: number): RankInfo {
  let level = 1;
  let remaining = Math.max(0, xp);
  let needed = 250;

  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = 250 + (level - 1) * 75;
  }

  let matched = RANK_TITLES[0];
  for (const r of RANK_TITLES) {
    if (level >= r.minLevel) matched = r;
  }

  return {
    level,
    title: { es: matched.es, en: matched.en },
    currentLevelXp: remaining,
    nextLevelXp: needed,
    progressPct: Math.min(100, Math.round((remaining / needed) * 100)),
  };
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    animal: 'turtle',
    title: { es: '¡Primer Paso en el Patio!', en: 'First Step in the Backyard!' },
    description: { es: 'Supera tu primer nivel en el mapa del Zoo', en: 'Clear your first stage on the Zoo map' },
  },
  {
    id: 'beat-the-clock',
    animal: 'cheetah',
    title: { es: 'Contra el Reloj', en: 'Beat the Clock' },
    description: { es: 'Supera un nivel Contrarreloj antes de 00:00', en: 'Win a Time-Trial stage before 00:00' },
  },
  {
    id: 'boss-slayer',
    animal: 'toucan',
    title: { es: 'Nuevo Mundo Desbloqueado', en: 'New World Unlocked' },
    description: { es: 'Vence a un jefe y desbloquea un nuevo mundo y su animal', en: 'Beat a boss to unlock a new world and its animal' },
  },
  {
    id: 'sniper-98',
    animal: 'owl',
    title: { es: 'Precisión Láser', en: 'Laser Accuracy' },
    description: { es: 'Completa una sesión con 98% o más de precisión', en: 'Finish a session with 98%+ accuracy' },
  },
  {
    id: 'speed-40',
    animal: 'kangaroo',
    title: { es: 'Salto Veloz (40+ PPM)', en: 'Swift Bound (40+ WPM)' },
    description: { es: 'Alcanza al menos 40 PPM en cualquier modo', en: 'Reach 40+ WPM in any session' },
  },
  {
    id: 'speed-65',
    animal: 'dino',
    title: { es: 'Velocidad Jurásica (65+ PPM)', en: 'Jurassic Speed (65+ WPM)' },
    description: { es: 'Alcanza 65 PPM o más con buena precisión', en: 'Reach 65+ WPM in a completed run' },
  },
  {
    id: 'combo-50',
    animal: 'crocodile',
    title: { es: 'Racha Imparable x50', en: 'Unstoppable x50 Combo' },
    description: { es: 'Encadena 50 teclas correctas seguidas sin fallar', en: 'Chain 50 correct keystrokes in a row' },
  },
  {
    id: 'three-stars-5',
    animal: 'zebra',
    title: { es: 'Coleccionista Estelar', en: 'Star Collector' },
    description: { es: 'Consigue 15 estrellas doradas en los hábitats', en: 'Collect 15 golden stars across the habitats' },
  },
  {
    id: 'smart-trainer',
    animal: 'bear',
    title: { es: 'Isla Santuario', en: 'Sanctuary Trainer' },
    description: { es: 'Completa una sesión personalizada de teclas débiles', en: 'Finish a personalized Weak-Keys Smart Drill' },
  },
  {
    id: 'grand-champion',
    animal: 'lion',
    title: { es: 'Rey del Typing Zoo', en: 'King of the Zoo' },
    description: { es: 'Supera los 9 mundos y termina el juego', en: 'Clear all 9 worlds and finish the game' },
  },
  {
    id: 'arctic-hacker',
    animal: 'penguin',
    title: { es: 'Hacker del Ártico', en: 'Arctic Hacker' },
    description: { es: 'Supera el mundo secreto de Tux', en: "Clear Tux's secret world" },
  },
];

export function isLessonUnlocked(
  lesson: Lesson,
  lessonProgress: Record<string, LessonProgress>,
  unlockAll = false
): boolean {
  if (unlockAll || lesson.order === 1) return true;
  const prev = LESSONS.find((l) => l.order === lesson.order - 1);
  if (!prev) return true;
  return Boolean(lessonProgress[prev.id]?.cleared);
}

export function evaluateStageAttempt(params: {
  lesson?: Lesson;
  wpm: number;
  accuracy: number;
  durationSec: number;
  timedOut: boolean;
}): {
  passed: boolean;
  failedReason?: 'timeout' | 'accuracy';
  stars: number;
  xpEarned: number;
  coinsEarned: number;
} {
  const { lesson, wpm, accuracy, durationSec, timedOut } = params;

  if (timedOut) {
    return {
      passed: false,
      failedReason: 'timeout',
      stars: 0,
      xpEarned: 15,
      coinsEarned: 1,
    };
  }

  if (!lesson) {
    const passed = accuracy >= 80;
    const stars = accuracy >= 96 && wpm >= 45 ? 3 : accuracy >= 92 && wpm >= 30 ? 2 : passed ? 1 : 0;
    return {
      passed,
      failedReason: passed ? undefined : 'accuracy',
      stars,
      xpEarned: passed ? 80 + stars * 25 : 20,
      coinsEarned: passed ? 5 + stars * 3 : 1,
    };
  }

  if (accuracy < lesson.minAccuracy) {
    return {
      passed: false,
      failedReason: 'accuracy',
      stars: 0,
      xpEarned: 20,
      coinsEarned: 1,
    };
  }

  if ((lesson.stageMode === 'time-trial' || lesson.stageMode === 'boss') && durationSec > lesson.timeLimitSec) {
    return {
      passed: false,
      failedReason: 'timeout',
      stars: 0,
      xpEarned: 20,
      coinsEarned: 1,
    };
  }

  let stars = 1;
  const fastEnoughFor2 = wpm >= lesson.targetWpm || durationSec <= lesson.timeLimitSec * 0.82;
  const fastEnoughFor3 = wpm >= Math.round(lesson.targetWpm * 1.22) && accuracy >= Math.max(95, lesson.minAccuracy + 3);

  if (fastEnoughFor3) {
    stars = 3;
  } else if (fastEnoughFor2 && accuracy >= lesson.minAccuracy + 1) {
    stars = 2;
  }

  const xpEarned = Math.round(lesson.xpReward * (0.7 + stars * 0.2));
  const coinsEarned = stars * 5 + (lesson.stageMode === 'boss' ? 15 : lesson.stageMode === 'time-trial' ? 8 : 4);

  return {
    passed: true,
    stars,
    xpEarned,
    coinsEarned,
  };
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultProfile(): UserProfileState {
  const initialUiLang = resolveInitialLanguage('es');
  return {
    username: initialUiLang === 'en' ? 'Player 1' : 'Jugador 1',
    selectedAnimal: 'turtle',
    currentNodeId: 'hr-1-fj',
    xp: 0,
    coins: 0,
    streakDays: 1,
    lastActiveDate: null,
    dailyGoalMinutes: 10,
    todayTypedSeconds: 0,
    todayDate: getTodayIso(),
    lessonProgress: {},
    completedOnboarding: false,
    seenTutorials: [],
    keyMetrics: {},
    history: [],
    unlockedAchievements: [],
    settings: {
      uiLanguage: initialUiLang,
      courseLanguage: 'es',
      keyboardLayout: 'es-latam',
      includeAccents: true,
      autoShowTutorial: true,
      soundProfile: 'mechanical',
      showKeyboard: true,
      showHands: true,
      strictBackspace: false,
      theme: 'light',
    },
  };
}

export function loadProfile(): UserProfileState {
  if (typeof window === 'undefined') return createDefaultProfile();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    return normalizeProfile(raw ? (JSON.parse(raw) as Partial<UserProfileState>) : null);
  } catch {
    return createDefaultProfile();
  }
}

/** Fills in a saved profile (from this device or from an account) so every field is valid */
export function normalizeProfile(parsed: Partial<UserProfileState> | null | undefined): UserProfileState {
  const defaults = createDefaultProfile();
  if (!parsed || typeof parsed !== 'object') return defaults;
  const today = getTodayIso();

  const resolvedUiLang = resolveInitialLanguage(
    parsed.settings?.uiLanguage ?? defaults.settings.uiLanguage
  );

  const validAnimals: AnimalId[] = ANIMALS.map((a) => a.id);
  const safeAnimal: AnimalId =
    parsed.selectedAnimal && validAnimals.includes(parsed.selectedAnimal)
      ? parsed.selectedAnimal
      : 'turtle';

  const merged: UserProfileState = {
    ...defaults,
    ...parsed,
    selectedAnimal: safeAnimal,
    completedOnboarding: Boolean(parsed.completedOnboarding),
    seenTutorials: Array.isArray(parsed.seenTutorials) ? parsed.seenTutorials : [],
    lessonProgress: parsed.lessonProgress && typeof parsed.lessonProgress === 'object' ? parsed.lessonProgress : {},
    keyMetrics: parsed.keyMetrics && typeof parsed.keyMetrics === 'object' ? parsed.keyMetrics : {},
    history: Array.isArray(parsed.history) ? parsed.history : [],
    unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
    settings: {
      ...defaults.settings,
      ...(parsed.settings ?? {}),
      uiLanguage: resolvedUiLang,
    },
  };

  if (merged.todayDate !== today) {
    merged.todayDate = today;
    merged.todayTypedSeconds = 0;
  }

  return merged;
}

export function saveProfile(state: UserProfileState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function checkNewAchievements(
  state: UserProfileState,
  session: SessionRecord,
  stageLesson?: Lesson
): string[] {
  const newlyUnlocked: string[] = [];
  const has = (id: string) => state.unlockedAchievements.includes(id) || newlyUnlocked.includes(id);

  const clearedCount = Object.values(state.lessonProgress).filter((p) => p.cleared).length;
  const totalStars = Object.values(state.lessonProgress).reduce((acc, p) => acc + p.stars, 0);

  if (!has('first-step') && clearedCount >= 1) newlyUnlocked.push('first-step');
  if (!has('beat-the-clock') && session.passed && stageLesson?.stageMode === 'time-trial') {
    newlyUnlocked.push('beat-the-clock');
  }
  if (!has('boss-slayer') && session.passed && stageLesson?.stageMode === 'boss') {
    newlyUnlocked.push('boss-slayer');
  }
  if (!has('sniper-98') && session.passed && session.accuracy >= 98) {
    newlyUnlocked.push('sniper-98');
  }
  if (!has('speed-40') && session.passed && session.wpm >= 40) {
    newlyUnlocked.push('speed-40');
  }
  if (!has('speed-65') && session.passed && session.wpm >= 65) {
    newlyUnlocked.push('speed-65');
  }
  if (!has('combo-50') && session.maxCombo >= 50) {
    newlyUnlocked.push('combo-50');
  }
  if (!has('three-stars-5') && totalStars >= 15) {
    newlyUnlocked.push('three-stars-5');
  }
  if (!has('smart-trainer') && session.passed && session.mode === 'smart-drill') {
    newlyUnlocked.push('smart-trainer');
  }
  if (!has('grand-champion') && isGameFinished(state.lessonProgress)) {
    newlyUnlocked.push('grand-champion');
  }
  if (!has('arctic-hacker') && isWorldCleared(10, state.lessonProgress)) {
    newlyUnlocked.push('arctic-hacker');
  }

  return newlyUnlocked;
}
