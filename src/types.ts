export type Language = 'es' | 'en';

export type KeyboardLayoutId = 'es-latam' | 'es-spain' | 'en-us';

export type AnimalId =
  | 'turtle'
  | 'toucan'
  | 'kangaroo'
  | 'lion'
  | 'owl'
  | 'zebra'
  | 'crocodile'
  | 'bear'
  | 'hippo'
  | 'penguin'
  | 'cheetah'
  | 'dino'
  | 'panda';

export type BiomeId =
  | 'backyard'
  | 'jungle'
  | 'scrubland'
  | 'desert'
  | 'tundra'
  | 'savanna'
  | 'swamp'
  | 'forest'
  | 'river'
  | 'arctic';

export type FingerId =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export type ThemeId = 'midnight' | 'light';

export type SoundProfile = 'mechanical' | 'retro' | 'soft' | 'off';

export interface KeyDef {
  id: string;
  label: string;
  shiftLabel?: string;
  finger: FingerId;
  width?: number;
  isHomeKey?: boolean;
  bump?: boolean;
}

export type LessonCategory =
  | 'home-row'
  | 'top-row'
  | 'bottom-row'
  | 'capitals-punctuation'
  | 'accents-special'
  | 'numbers'
  | 'fluency'
  | 'code';

export type StageMode = 'standard' | 'time-trial' | 'boss';

export type WorldId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface Lesson {
  id: string;
  code: string;
  order: number;
  world: WorldId;
  stageMode: StageMode;
  category: LessonCategory;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  targetKeys: string[];
  newKeys: string[];
  targetWpm: number;
  minAccuracy: number;
  timeLimitSec: number;
  xpReward: number;
  exercises: Record<Language, string[]>;
  accentsOptional?: boolean;
}

export interface KeyMetric {
  presses: number;
  errors: number;
  totalLatencyMs: number;
}

export interface LessonProgress {
  lessonId: string;
  cleared: boolean;
  stars: number;
  bestWpm: number;
  bestAccuracy: number;
  bestTimeSec: number;
  completions: number;
  lastPlayedAt: string;
}

export interface SessionRecord {
  id: string;
  mode: 'lesson' | 'smart-drill' | 'free-practice';
  lessonId?: string;
  stageCode?: string;
  title: string;
  passed: boolean;
  failedReason?: 'timeout' | 'accuracy';
  wpm: number;
  rawWpm: number;
  accuracy: number;
  stars: number;
  xpEarned: number;
  maxCombo: number;
  durationSec: number;
  mistakes: Record<string, number>;
  timestamp: string;
}

export interface Achievement {
  id: string;
  /** Companion drawn next to the achievement */
  animal: AnimalId;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface UserSettings {
  uiLanguage: Language;
  courseLanguage: Language;
  keyboardLayout: KeyboardLayoutId;
  includeAccents: boolean;
  autoShowTutorial: boolean;
  soundProfile: SoundProfile;
  showKeyboard: boolean;
  showHands: boolean;
  strictBackspace: boolean;
  theme: ThemeId;
}

export interface UserProfileState {
  username: string;
  selectedAnimal: AnimalId;
  currentNodeId: string;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string | null;
  dailyGoalMinutes: number;
  todayTypedSeconds: number;
  todayDate: string | null;
  lessonProgress: Record<string, LessonProgress>;
  completedOnboarding: boolean;
  seenTutorials: string[];
  keyMetrics: Record<string, KeyMetric>;
  history: SessionRecord[];
  unlockedAchievements: string[];
  /** Opened the sprite editor at least once, which unlocks the Panda */
  usedSpriteEditor?: boolean;
  settings: UserSettings;
}
