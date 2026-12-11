import { describe, expect, it } from 'vitest';
import { LessonProgress, SessionRecord, UserProfileState } from '../types';
import { createDefaultProfile } from './gamification';
import { HISTORY_LIMIT, mergeProfiles } from './profileMerge';
import { Account, AccountBackend, AccountDoc, AccountUser, GuestStore } from './account';

const lesson = (id: string, patch: Partial<LessonProgress> = {}): LessonProgress => ({
  lessonId: id,
  cleared: true,
  stars: 1,
  bestWpm: 20,
  bestAccuracy: 90,
  bestTimeSec: 40,
  completions: 1,
  lastPlayedAt: '2026-12-01',
  ...patch,
});

const session = (id: string, timestamp: string): SessionRecord => ({
  id,
  mode: 'lesson',
  title: id,
  passed: true,
  wpm: 30,
  rawWpm: 32,
  accuracy: 95,
  stars: 2,
  xpEarned: 10,
  maxCombo: 12,
  durationSec: 30,
  mistakes: {},
  timestamp,
});

const profile = (patch: Partial<UserProfileState> = {}): UserProfileState => ({
  ...createDefaultProfile(),
  ...patch,
});

describe('mergeProfiles', () => {
  it('keeps the guest progress when there is no account yet', () => {
    const guest = profile({ xp: 50 });
    expect(mergeProfiles(null, guest)).toBe(guest);
  });

  it('keeps the best result of every stage from both sides', () => {
    const account = profile({
      lessonProgress: { a: lesson('a', { stars: 3, bestWpm: 25, bestTimeSec: 50 }) },
    });
    const guest = profile({
      lessonProgress: {
        a: lesson('a', { stars: 1, bestWpm: 40, bestTimeSec: 30, lastPlayedAt: '2026-12-05' }),
        b: lesson('b'),
      },
    });
    const merged = mergeProfiles(account, guest);
    expect(merged.lessonProgress.a).toMatchObject({ stars: 3, bestWpm: 40, bestTimeSec: 30, lastPlayedAt: '2026-12-05' });
    expect(merged.lessonProgress.b).toBeDefined();
  });

  it('joins achievements, tutorials and sessions without duplicates', () => {
    const account = profile({
      unlockedAchievements: ['first-step'],
      seenTutorials: ['t1'],
      history: [session('s1', '2026-12-01T10:00:00Z')],
    });
    const guest = profile({
      unlockedAchievements: ['first-step', 'speed-40'],
      seenTutorials: ['t2'],
      history: [session('s1', '2026-12-01T10:00:00Z'), session('s2', '2026-12-02T10:00:00Z')],
      usedSpriteEditor: true,
    });
    const merged = mergeProfiles(account, guest);
    expect(merged.unlockedAchievements).toEqual(['first-step', 'speed-40']);
    expect(merged.seenTutorials).toEqual(['t1', 't2']);
    expect(merged.history.map((s) => s.id)).toEqual(['s2', 's1']);
    expect(merged.usedSpriteEditor).toBe(true);
  });

  it('keeps only the newest sessions', () => {
    const many = Array.from({ length: HISTORY_LIMIT + 10 }, (_, i) =>
      session(`s${i}`, `2026-12-01T10:${String(i).padStart(2, '0')}:00Z`)
    );
    const merged = mergeProfiles(profile({ history: many.slice(0, 30) }), profile({ history: many.slice(30) }));
    expect(merged.history).toHaveLength(HISTORY_LIMIT);
    expect(merged.history[0].id).toBe(`s${HISTORY_LIMIT + 9}`);
  });

  it('gives the same result when merged twice, so signing in again never inflates anything', () => {
    const account = profile({ xp: 100, coins: 5, lessonProgress: { a: lesson('a', { completions: 3 }) } });
    const guest = profile({ xp: 40, coins: 9, lessonProgress: { a: lesson('a', { completions: 1 }) } });
    const once = mergeProfiles(account, guest);
    expect(mergeProfiles(once, guest)).toEqual(once);
    expect(once.xp).toBe(100);
    expect(once.coins).toBe(9);
    expect(once.lessonProgress.a.completions).toBe(3);
  });

  it('takes the name, companion and settings from the account', () => {
    const account = profile({ username: 'Ana', selectedAnimal: 'lion' });
    account.settings = { ...account.settings, theme: 'midnight' };
    const merged = mergeProfiles(account, profile({ username: 'Guest', selectedAnimal: 'turtle' }));
    expect(merged.username).toBe('Ana');
    expect(merged.selectedAnimal).toBe('lion');
    expect(merged.settings.theme).toBe('midnight');
  });
});

/** An in-memory Firebase stand-in */
function fakeBackend(docs: Record<string, AccountDoc> = {}) {
  let authCb: (u: AccountUser | null) => void = () => {};
  const saves: Array<{ uid: string; data: AccountDoc }> = [];
  const backend: AccountBackend = {
    init: async () => {},
    onAuth: (cb) => {
      authCb = cb;
    },
    signIn: async () => {},
    signOut: async () => authCb(null),
    load: async (uid) => docs[uid] ?? null,
    save: async (uid, data) => {
      saves.push({ uid, data });
      docs[uid] = { ...docs[uid], ...data };
    },
  };
  return { backend, docs, saves, login: (u: AccountUser | null) => authCb(u) };
}

function memoryGuest(initial: UserProfileState = createDefaultProfile()) {
  let stored = initial;
  const store: GuestStore = {
    read: () => stored,
    write: (p) => {
      stored = p;
    },
  };
  return { store, get: () => stored };
}

const immediateTimers = {
  setTimeout: (fn: () => void) => {
    fn();
    return 1;
  },
  clearTimeout: () => {},
};

const ana: AccountUser = { uid: 'u1', name: 'Ana Pérez', photoURL: null };
const tick = () => new Promise((r) => setTimeout(r, 0));

describe('Account', () => {
  it('stays a guest and saves on the device when accounts are off', async () => {
    const guest = memoryGuest();
    const acc = new Account({ guest: guest.store });
    await acc.init();
    expect(acc.cloudAvailable).toBe(false);
    await expect(acc.signIn()).rejects.toThrow();
    acc.persist(profile({ xp: 12 }));
    expect(guest.get().xp).toBe(12);
  });

  it('merges the guest progress into a new account on sign-in', async () => {
    const fb = fakeBackend();
    const guest = memoryGuest(profile({ xp: 30, unlockedAchievements: ['first-step'] }));
    const acc = new Account({ backend: fb.backend, guest: guest.store, now: () => 1000 });
    const events: string[] = [];
    acc.onChange((ev) => events.push(ev.type));
    await acc.init();
    fb.login(ana);
    await tick();

    expect(acc.signedIn).toBe(true);
    expect(events).toEqual(['auth']);
    expect(fb.docs.u1).toMatchObject({ name: 'Ana Pérez', createdAt: 1000, updatedAt: 1000 });
    expect(fb.docs.u1.profile?.xp).toBe(30);
    expect(fb.docs.u1.profile?.unlockedAchievements).toEqual(['first-step']);
  });

  it('brings an existing account onto a new device', async () => {
    const fb = fakeBackend({ u1: { name: 'Ana', profile: profile({ xp: 500, username: 'Ana' }), createdAt: 1 } });
    const guest = memoryGuest();
    const acc = new Account({ backend: fb.backend, guest: guest.store });
    let loaded: UserProfileState | null = null;
    acc.onChange((ev) => {
      if (ev.type === 'auth') loaded = ev.profile;
    });
    await acc.init();
    fb.login(ana);
    await tick();
    expect(loaded!.xp).toBe(500);
    expect(guest.get().xp).toBe(500);
    expect(fb.docs.u1.createdAt).toBe(1);
  });

  it('saves every change to the account while signed in, without undefined fields', async () => {
    const fb = fakeBackend();
    const acc = new Account({ backend: fb.backend, guest: memoryGuest().store, timers: immediateTimers });
    await acc.init();
    fb.login(ana);
    await tick();
    acc.persist(profile({ xp: 77, usedSpriteEditor: undefined }));
    await tick();
    const last = fb.saves[fb.saves.length - 1];
    expect(last.data.profile?.xp).toBe(77);
    expect(JSON.stringify(last.data)).toEqual(JSON.stringify(JSON.parse(JSON.stringify(last.data))));
    expect('usedSpriteEditor' in (last.data.profile ?? {})).toBe(false);
  });

  it('starts a fresh guest on sign-out but keeps the device settings', async () => {
    const fb = fakeBackend();
    const start = profile({ xp: 90, completedOnboarding: true });
    start.settings = { ...start.settings, uiLanguage: 'en' };
    const guest = memoryGuest(start);
    const acc = new Account({ backend: fb.backend, guest: guest.store, timers: immediateTimers });
    let last: UserProfileState | null = null;
    acc.onChange((ev) => {
      if (ev.type === 'auth') last = ev.profile;
    });
    await acc.init();
    fb.login(ana);
    await tick();
    await acc.signOut();
    await tick();

    expect(acc.signedIn).toBe(false);
    expect(last!.xp).toBe(0);
    expect(last!.completedOnboarding).toBe(true);
    expect(last!.settings.uiLanguage).toBe('en');
    expect(guest.get().xp).toBe(0);
    expect(fb.docs.u1.profile?.xp).toBe(90);
  });

  it('keeps playing as a guest when the account cannot be reached', async () => {
    const fb = fakeBackend();
    fb.backend.load = async () => {
      throw new Error('offline');
    };
    const guest = memoryGuest(profile({ xp: 5 }));
    const acc = new Account({ backend: fb.backend, guest: guest.store });
    const events: string[] = [];
    acc.onChange((ev) => events.push(ev.type));
    await acc.init();
    fb.login(ana);
    await tick();
    expect(events).toEqual(['error']);
    expect(acc.signedIn).toBe(false);
    expect(guest.get().xp).toBe(5);
  });

  it('falls back to guest mode when Firebase fails to start', async () => {
    const fb = fakeBackend();
    fb.backend.init = async () => {
      throw new Error('blocked');
    };
    const acc = new Account({ backend: fb.backend, guest: memoryGuest().store });
    await acc.init();
    expect(acc.cloudAvailable).toBe(false);
  });
});
