import { KeyMetric, LessonProgress, SessionRecord, UserProfileState } from '../types';

/** How many sessions the profile keeps, newest first (App.tsx trims to the same size) */
export const HISTORY_LIMIT = 50;

function laterDate(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return a > b ? a : b;
}

function mergeLesson(a: LessonProgress | undefined, b: LessonProgress | undefined): LessonProgress {
  if (!a) return b as LessonProgress;
  if (!b) return a;
  const times = [a.bestTimeSec, b.bestTimeSec].filter((s) => s > 0);
  return {
    lessonId: a.lessonId,
    cleared: a.cleared || b.cleared,
    stars: Math.max(a.stars, b.stars),
    bestWpm: Math.max(a.bestWpm, b.bestWpm),
    bestAccuracy: Math.max(a.bestAccuracy, b.bestAccuracy),
    bestTimeSec: times.length ? Math.min(...times) : 0,
    completions: Math.max(a.completions, b.completions),
    lastPlayedAt: laterDate(a.lastPlayedAt, b.lastPlayedAt) ?? a.lastPlayedAt,
  };
}

/** The same key measured on two devices: keep the one with more presses */
function mergeMetric(a: KeyMetric | undefined, b: KeyMetric | undefined): KeyMetric {
  if (!a) return b as KeyMetric;
  if (!b) return a;
  return b.presses > a.presses ? b : a;
}

function union(a: string[], b: string[]): string[] {
  return Array.from(new Set([...a, ...b]));
}

/**
 * Combines the progress saved in an account with the progress played on this
 * device as a guest. Nothing is lost: every cleared stage keeps its best result,
 * achievements and tutorials are joined, and sessions are joined by id.
 * Merging the same data twice gives the same result, so signing in again on a
 * device never inflates anything. Name, companion and settings come from the
 * account when it has them.
 */
export function mergeProfiles(
  account: UserProfileState | null,
  guest: UserProfileState
): UserProfileState {
  if (!account) return guest;
  const a = account;
  const b = guest;

  const lessonProgress: Record<string, LessonProgress> = {};
  for (const id of union(Object.keys(a.lessonProgress), Object.keys(b.lessonProgress))) {
    lessonProgress[id] = mergeLesson(a.lessonProgress[id], b.lessonProgress[id]);
  }

  const keyMetrics: Record<string, KeyMetric> = {};
  for (const key of union(Object.keys(a.keyMetrics), Object.keys(b.keyMetrics))) {
    keyMetrics[key] = mergeMetric(a.keyMetrics[key], b.keyMetrics[key]);
  }

  const sessions = new Map<string, SessionRecord>();
  [...a.history, ...b.history].forEach((s) => sessions.set(s.id, s));
  const history = [...sessions.values()]
    .sort((x, y) => (x.timestamp < y.timestamp ? 1 : x.timestamp > y.timestamp ? -1 : 0))
    .slice(0, HISTORY_LIMIT);

  const sameDay = a.todayDate !== null && a.todayDate === b.todayDate;

  return {
    ...a,
    xp: Math.max(a.xp, b.xp),
    coins: Math.max(a.coins, b.coins),
    streakDays: Math.max(a.streakDays, b.streakDays),
    lastActiveDate: laterDate(a.lastActiveDate, b.lastActiveDate),
    todayDate: laterDate(a.todayDate, b.todayDate),
    todayTypedSeconds: sameDay
      ? Math.max(a.todayTypedSeconds, b.todayTypedSeconds)
      : (a.todayDate ?? '') >= (b.todayDate ?? '')
        ? a.todayTypedSeconds
        : b.todayTypedSeconds,
    lessonProgress,
    keyMetrics,
    history,
    completedOnboarding: a.completedOnboarding || b.completedOnboarding,
    seenTutorials: union(a.seenTutorials, b.seenTutorials),
    unlockedAchievements: union(a.unlockedAchievements, b.unlockedAchievements),
    usedSpriteEditor: Boolean(a.usedSpriteEditor || b.usedSpriteEditor),
  };
}
