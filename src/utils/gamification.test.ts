import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LESSONS } from '../data/curriculum';
import { Lesson, LessonProgress, SessionRecord } from '../types';
import {
  ACHIEVEMENTS,
  checkNewAchievements,
  createDefaultProfile,
  evaluateStageAttempt,
  getRankInfo,
  getTodayIso,
  isLessonUnlocked,
  loadProfile,
  saveProfile,
} from './gamification';

const STORAGE_KEY = 'typingzoo_profile_v1';
const LEGACY_STORAGE_KEY = 'mecanografiate_profile_v1';

const byMode = (mode: Lesson['stageMode']) => {
  const lesson = LESSONS.find((l) => l.stageMode === mode);
  if (!lesson) throw new Error(`No ${mode} lesson in the curriculum`);
  return lesson;
};

const cleared = (lessonId: string, stars = 1): LessonProgress => ({
  lessonId,
  cleared: true,
  stars,
  bestWpm: 30,
  bestAccuracy: 95,
  bestTimeSec: 40,
  completions: 1,
  lastPlayedAt: '2026-11-01T00:00:00.000Z',
});

const session = (overrides: Partial<SessionRecord> = {}): SessionRecord => ({
  id: 's1',
  mode: 'lesson',
  title: 'Stage',
  passed: true,
  wpm: 20,
  rawWpm: 22,
  accuracy: 90,
  stars: 1,
  xpEarned: 50,
  maxCombo: 10,
  durationSec: 60,
  mistakes: {},
  timestamp: '2026-11-01T00:00:00.000Z',
  ...overrides,
});

describe('getRankInfo', () => {
  it('starts at level 1 as a Beginner', () => {
    const rank = getRankInfo(0);
    expect(rank).toMatchObject({ level: 1, currentLevelXp: 0, nextLevelXp: 250, progressPct: 0 });
    expect(rank.title).toEqual({ es: 'Principiante', en: 'Beginner' });
  });

  it('treats negative XP as zero', () => {
    expect(getRankInfo(-500)).toEqual(getRankInfo(0));
  });

  it('levels up at 250 XP, and each level needs 75 XP more than the last', () => {
    expect(getRankInfo(249).level).toBe(1);
    expect(getRankInfo(250)).toMatchObject({ level: 2, currentLevelXp: 0, nextLevelXp: 325 });
    expect(getRankInfo(250 + 325)).toMatchObject({ level: 3, nextLevelXp: 400 });
  });

  it('reports the progress inside the current level as a percentage', () => {
    expect(getRankInfo(125).progressPct).toBe(50);
  });

  it('uses the title of the highest rank reached', () => {
    expect(getRankInfo(250 + 325).title.en).toBe('Explorer');
    expect(getRankInfo(10_000_000).title.en).toBe('Grand Legend');
  });
});

describe('isLessonUnlocked', () => {
  const ordered = [...LESSONS].sort((a, b) => a.order - b.order);

  it('always unlocks the first lesson', () => {
    expect(isLessonUnlocked(ordered[0], {})).toBe(true);
  });

  it('locks a lesson until the previous one is cleared', () => {
    expect(isLessonUnlocked(ordered[1], {})).toBe(false);
    expect(isLessonUnlocked(ordered[1], { [ordered[0].id]: cleared(ordered[0].id) })).toBe(true);
  });

  it('unlocks everything when unlockAll is on', () => {
    expect(isLessonUnlocked(ordered[ordered.length - 1], {}, true)).toBe(true);
  });
});

describe('evaluateStageAttempt', () => {
  const standard = byMode('standard');

  it('fails a timed-out attempt with a small consolation reward', () => {
    expect(evaluateStageAttempt({ lesson: standard, wpm: 80, accuracy: 100, durationSec: 5, timedOut: true })).toEqual({
      passed: false,
      failedReason: 'timeout',
      stars: 0,
      xpEarned: 15,
      coinsEarned: 1,
    });
  });

  it('fails below the minimum accuracy', () => {
    const result = evaluateStageAttempt({ lesson: standard, wpm: 80, accuracy: standard.minAccuracy - 1, durationSec: 10, timedOut: false });
    expect(result).toMatchObject({ passed: false, failedReason: 'accuracy', stars: 0 });
  });

  it('fails a time-trial or boss stage that runs over its time limit', () => {
    for (const mode of ['time-trial', 'boss'] as const) {
      const lesson = byMode(mode);
      const result = evaluateStageAttempt({ lesson, wpm: 90, accuracy: 100, durationSec: lesson.timeLimitSec + 1, timedOut: false });
      expect(result, mode).toMatchObject({ passed: false, failedReason: 'timeout' });
    }
  });

  it('gives one star for a slow but accurate pass', () => {
    const result = evaluateStageAttempt({ lesson: standard, wpm: 1, accuracy: standard.minAccuracy, durationSec: standard.timeLimitSec, timedOut: false });
    expect(result).toMatchObject({ passed: true, stars: 1 });
    expect(result.xpEarned).toBe(Math.round(standard.xpReward * 0.9));
  });

  it('gives three stars when fast and very accurate', () => {
    const result = evaluateStageAttempt({ lesson: standard, wpm: standard.targetWpm * 2, accuracy: 100, durationSec: 1, timedOut: false });
    expect(result).toMatchObject({ passed: true, stars: 3 });
    expect(result.xpEarned).toBe(Math.round(standard.xpReward * 1.3));
  });

  it('pays more coins for boss stages than for standard ones', () => {
    const boss = byMode('boss');
    const win = (lesson: Lesson) => evaluateStageAttempt({ lesson, wpm: lesson.targetWpm * 2, accuracy: 100, durationSec: 1, timedOut: false });
    expect(win(boss).coinsEarned).toBeGreaterThan(win(standard).coinsEarned);
  });

  it('grades free practice (no lesson) on accuracy alone', () => {
    expect(evaluateStageAttempt({ wpm: 10, accuracy: 79, durationSec: 60, timedOut: false })).toMatchObject({ passed: false, failedReason: 'accuracy' });
    expect(evaluateStageAttempt({ wpm: 10, accuracy: 80, durationSec: 60, timedOut: false })).toMatchObject({ passed: true, stars: 1 });
    expect(evaluateStageAttempt({ wpm: 50, accuracy: 97, durationSec: 60, timedOut: false })).toMatchObject({ passed: true, stars: 3 });
  });
});

describe('checkNewAchievements', () => {
  it('unlocks the first step once a stage is cleared', () => {
    const state = { ...createDefaultProfile(), lessonProgress: { [LESSONS[0].id]: cleared(LESSONS[0].id) } };
    expect(checkNewAchievements(state, session())).toContain('first-step');
  });

  it('never repeats an achievement that is already unlocked', () => {
    const state = {
      ...createDefaultProfile(),
      lessonProgress: { [LESSONS[0].id]: cleared(LESSONS[0].id) },
      unlockedAchievements: ['first-step'],
    };
    expect(checkNewAchievements(state, session())).not.toContain('first-step');
  });

  it('unlocks the speed, accuracy and combo awards from the session', () => {
    const unlocked = checkNewAchievements(createDefaultProfile(), session({ wpm: 70, accuracy: 99, maxCombo: 60 }));
    expect(unlocked).toEqual(expect.arrayContaining(['speed-40', 'speed-65', 'sniper-98', 'combo-50']));
  });

  it('only counts speed awards for passed sessions', () => {
    expect(checkNewAchievements(createDefaultProfile(), session({ passed: false, wpm: 90 }))).not.toContain('speed-40');
  });

  it('unlocks the grand champion when every stage is cleared', () => {
    const all = Object.fromEntries(LESSONS.map((l) => [l.id, cleared(l.id, 3)]));
    const unlocked = checkNewAchievements({ ...createDefaultProfile(), lessonProgress: all }, session());
    expect(unlocked).toEqual(expect.arrayContaining(['grand-champion', 'arctic-hacker', 'three-stars-5']));
  });

  it('crowns the champion at the end of world 9, before the secret Arctic', () => {
    const main = Object.fromEntries(LESSONS.filter((l) => l.world <= 9).map((l) => [l.id, cleared(l.id, 3)]));
    const unlocked = checkNewAchievements({ ...createDefaultProfile(), lessonProgress: main }, session());
    expect(unlocked).toContain('grand-champion');
    expect(unlocked).not.toContain('arctic-hacker');
  });

  it('only unlocks achievements that exist', () => {
    const ids = new Set(ACHIEVEMENTS.map((a) => a.id));
    const all = Object.fromEntries(LESSONS.map((l) => [l.id, cleared(l.id, 3)]));
    const unlocked = checkNewAchievements(
      { ...createDefaultProfile(), lessonProgress: all },
      session({ wpm: 90, accuracy: 100, maxCombo: 99, mode: 'smart-drill' }),
      byMode('boss')
    );
    unlocked.forEach((id) => expect(ids.has(id), id).toBe(true));
  });
});

describe('profile storage', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.useRealTimers());

  it('returns a fresh default profile when nothing is saved', () => {
    const profile = loadProfile();
    expect(profile).toMatchObject({ xp: 0, selectedAnimal: 'turtle', completedOnboarding: false, lessonProgress: {} });
  });

  it('saves and loads a profile', () => {
    const profile = { ...createDefaultProfile(), xp: 1234, username: 'Ana' };
    saveProfile(profile);
    expect(loadProfile()).toMatchObject({ xp: 1234, username: 'Ana' });
  });

  it('keeps progress saved under the old Mecanografiate key', () => {
    localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify({ xp: 777 }));
    expect(loadProfile().xp).toBe(777);
  });

  it('prefers the current key over the old one', () => {
    localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify({ xp: 1 }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ xp: 2 }));
    expect(loadProfile().xp).toBe(2);
  });

  it('replaces an unknown animal with the turtle', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ selectedAnimal: 'unicorn' }));
    expect(loadProfile().selectedAnimal).toBe('turtle');
  });

  it('fills in settings added after the profile was saved', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ settings: { keyboardLayout: 'en-us' } }));
    const { settings } = loadProfile();
    expect(settings.keyboardLayout).toBe('en-us');
    expect(settings.showKeyboard).toBe(createDefaultProfile().settings.showKeyboard);
  });

  it('resets the typed time on a new day', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ todayDate: '2000-01-01', todayTypedSeconds: 500 }));
    const profile = loadProfile();
    expect(profile.todayTypedSeconds).toBe(0);
    expect(profile.todayDate).toBe(getTodayIso());
  });

  it('falls back to a default profile when the saved data is corrupted', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadProfile().xp).toBe(0);
  });

  it('formats today as YYYY-MM-DD in local time', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 5, 23, 30));
    expect(getTodayIso()).toBe('2026-01-05');
  });
});
