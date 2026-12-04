import { describe, expect, it } from 'vitest';
import { I18N } from '../i18n/translations';
import { KeyboardLayoutId, LessonProgress, WorldId } from '../types';
import {
  ANIMALS,
  CHEETAH_BOSS_WPM,
  TREX_BOSS_WPM,
  getBestBossWpm,
  getMaxRecordedWpm,
  getWorldProgressCount,
  isAnimalUnlocked,
  isGameFinished,
  isWorldCleared,
  isWorldUnlocked,
} from './animals';
import { FINAL_WORLD, LESSONS, WORLD_IDS, WORLD_INFO, getLessonNewKeys, getLessonText, stripAccents } from './curriculum';
import { KEYBOARD_LAYOUTS, resolveCharToKeys } from './keyboards';

const LAYOUTS: KeyboardLayoutId[] = ['es-latam', 'es-spain', 'en-us'];
const WORLDS: WorldId[] = WORLD_IDS;

const cleared = (lessonId: string, bestWpm = 20): LessonProgress => ({
  lessonId,
  cleared: true,
  stars: 1,
  bestWpm,
  bestAccuracy: 95,
  bestTimeSec: 40,
  completions: 1,
  lastPlayedAt: '2026-11-01T00:00:00.000Z',
});
const clearWorld = (world: WorldId, bestWpm = 20) =>
  Object.fromEntries(LESSONS.filter((l) => l.world === world).map((l) => [l.id, cleared(l.id, bestWpm)]));
const clearUpTo = (world: WorldId) =>
  Object.assign({}, ...WORLDS.filter((w) => w <= world).map((w) => clearWorld(w)));
const firstBoss = LESSONS.find((l) => l.stageMode === 'boss')!;
const firstStandard = LESSONS.find((l) => l.stageMode === 'standard')!;

describe('curriculum', () => {
  it('has unique lesson ids and codes', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    expect(new Set(LESSONS.map((l) => l.code)).size).toBe(LESSONS.length);
  });

  it('numbers the lessons 1..n with no gaps', () => {
    const orders = LESSONS.map((l) => l.order).sort((a, b) => a - b);
    expect(orders).toEqual(orders.map((_, i) => i + 1));
  });

  it('has ten worlds in order, each ending with exactly one boss', () => {
    expect(WORLDS).toHaveLength(10);
    WORLDS.forEach((w) => {
      const stages = LESSONS.filter((l) => l.world === w);
      expect(stages.length, `world ${w}`).toBeGreaterThanOrEqual(3);
      expect(stages.filter((l) => l.stageMode === 'boss'), `world ${w}`).toHaveLength(1);
      expect(stages[stages.length - 1].stageMode, `world ${w}`).toBe('boss');
      expect(WORLD_INFO[w].name.es && WORLD_INFO[w].name.en).toBeTruthy();
    });
    const worldsInOrder = LESSONS.map((l) => l.world);
    expect(worldsInOrder).toEqual([...worldsInOrder].sort((a, b) => a - b));
  });

  it('keeps only the Arctic secret, right after the final world', () => {
    expect(WORLDS.filter((w) => WORLD_INFO[w].secret)).toEqual([10]);
    expect(FINAL_WORLD).toBe(9);
  });

  it('gives every timed stage enough time to finish at its target speed', () => {
    LESSONS.filter((l) => l.stageMode !== 'standard').forEach((l) =>
      (
        [
          ['es', 'es-latam'],
          ['en', 'en-us'],
        ] as const
      ).forEach(([lang, layout]) => {
        const words = getLessonText(l, lang, true, layout).length / 5;
        const secondsAtTarget = (words / l.targetWpm) * 60;
        expect(secondsAtTarget, `${l.id} ${lang}`).toBeLessThanOrEqual(l.timeLimitSec);
      })
    );
  });

  it('gives every lesson sensible goals and exercises in both languages', () => {
    LESSONS.forEach((l) => {
      expect(l.minAccuracy, l.id).toBeGreaterThan(0);
      expect(l.minAccuracy, l.id).toBeLessThanOrEqual(100);
      expect(l.targetWpm, l.id).toBeGreaterThan(0);
      expect(l.timeLimitSec, l.id).toBeGreaterThan(0);
      expect(l.xpReward, l.id).toBeGreaterThan(0);
      expect(l.exercises.es.length, l.id).toBeGreaterThan(0);
      expect(l.exercises.en.length, l.id).toBeGreaterThan(0);
      expect(l.title.es && l.title.en, l.id).toBeTruthy();
    });
  });

  it('keeps every lesson typable on every keyboard layout', () => {
    LESSONS.forEach((l) =>
      LAYOUTS.forEach((layout) =>
        [...getLessonText(l, 'es', true, layout)].forEach((ch) =>
          expect(resolveCharToKeys(ch, layout).keyIds.length, `${l.id} ${layout} "${ch}"`).toBeGreaterThan(0)
        )
      )
    );
  });

  it('strips accents but keeps ñ', () => {
    expect(stripAccents('Árbol café niño pingüino')).toBe('Arbol cafe niño pinguino');
  });

  it('removes ñ, accents and inverted marks on an English keyboard', () => {
    LESSONS.forEach((l) => expect(getLessonText(l, 'es', true, 'en-us'), l.id).not.toMatch(/[ñÑáéíóúÁÉÍÓÚ¿¡]/));
  });

  it('keeps accents on a Spanish keyboard unless they are turned off', () => {
    const accented = LESSONS.find((l) => /[áéíóú]/.test(getLessonText(l, 'es', true, 'es-latam')) && l.accentsOptional !== false);
    expect(accented).toBeDefined();
    expect(getLessonText(accented!, 'es', false, 'es-latam')).not.toMatch(/[áéíóú]/);
  });

  it('collapses the exercises into one line of text', () => {
    LESSONS.forEach((l) => expect(getLessonText(l, 'en', true, 'en-us'), l.id).not.toMatch(/\s{2,}|^\s|\s$/));
  });

  it('teaches ñ on Spanish keyboards and ; on an English one', () => {
    const lesson = LESSONS.find((l) => l.id === 'hr-4-an')!;
    expect(getLessonNewKeys(lesson, 'es-latam')).toEqual(['a', 'ñ']);
    expect(getLessonNewKeys(lesson, 'en-us')).toEqual(['a', ';']);
  });
});

describe('keyboard guidance', () => {
  it('puts the index fingers on the F and J bumps', () => {
    LAYOUTS.forEach((layout) => {
      expect(resolveCharToKeys('f', layout).primaryFinger, layout).toBe('left-index');
      expect(resolveCharToKeys('j', layout).primaryFinger, layout).toBe('right-index');
    });
  });

  it('uses the thumb for space and nothing for an empty character', () => {
    expect(resolveCharToKeys(' ', 'en-us')).toEqual({ keyIds: [' '], primaryFinger: 'thumb' });
    expect(resolveCharToKeys('', 'en-us').keyIds).toEqual([]);
  });

  it('presses the opposite Shift for capital letters', () => {
    expect(resolveCharToKeys('A', 'en-us').keyIds).toEqual(['a', 'shift-right']);
    expect(resolveCharToKeys('J', 'en-us').keyIds).toEqual(['j', 'shift-left']);
  });

  it('types accented vowels with the dead key first', () => {
    const guide = resolveCharToKeys('é', 'es-latam');
    expect(guide.keyIds.slice(0, 2)).toEqual(['dead-acute', 'e']);
    expect(guide.hint).toBe('´ + E');
    expect(resolveCharToKeys('É', 'es-latam').keyIds).toContain('shift-right');
  });

  it('has an ñ key on the Spanish layouts only', () => {
    expect(resolveCharToKeys('ñ', 'es-latam').keyIds).toEqual(['ñ']);
    expect(KEYBOARD_LAYOUTS['en-us'].rows.flat().some((k) => k.label === 'ñ')).toBe(false);
  });

  it('gives every key a unique id within its layout', () => {
    LAYOUTS.forEach((layout) => {
      const ids = KEYBOARD_LAYOUTS[layout].rows.flat().map((k) => k.id);
      expect(new Set(ids).size, layout).toBe(ids.length);
    });
  });
});

describe('animals and habitats', () => {
  it('counts the cleared stages of a habitat', () => {
    const progress = clearWorld(1);
    expect(isWorldCleared(1, progress)).toBe(true);
    expect(isWorldCleared(2, progress)).toBe(false);
    const { cleared: done, total } = getWorldProgressCount(1, progress);
    expect(done).toBe(total);
  });

  it('starts with the turtle and unlocks each world animal by clearing the world before it', () => {
    expect(isAnimalUnlocked('turtle', {})).toBe(true);
    expect(isAnimalUnlocked('toucan', {})).toBe(false);
    expect(isAnimalUnlocked('toucan', clearWorld(1))).toBe(true);
    expect(isAnimalUnlocked('owl', clearWorld(4))).toBe(true);
    expect(isAnimalUnlocked('hippo', clearWorld(8))).toBe(true);
  });

  it('gives every world its own animal, unlocked by the world before it', () => {
    const owners = WORLDS.map((w) => WORLD_INFO[w].animal);
    expect(new Set(owners).size).toBe(WORLDS.length);
    WORLDS.forEach((w) => {
      const animal = ANIMALS.find((a) => a.id === WORLD_INFO[w].animal)!;
      expect(animal.unlock, `world ${w}`).toEqual(w === 1 ? { kind: 'starter' } : { kind: 'world', world: w - 1 });
    });
  });

  it('opens each world when the one before it is cleared', () => {
    expect(isWorldUnlocked(1, {})).toBe(true);
    expect(isWorldUnlocked(2, {})).toBe(false);
    expect(isWorldUnlocked(2, clearWorld(1))).toBe(true);
    expect(isWorldUnlocked(10, {}, true)).toBe(true);
  });

  it('reveals Tux and the Arctic only after the final world', () => {
    expect(isGameFinished(clearUpTo(8))).toBe(false);
    expect(isAnimalUnlocked('penguin', clearUpTo(8))).toBe(false);
    expect(isGameFinished(clearUpTo(9))).toBe(true);
    expect(isAnimalUnlocked('penguin', clearUpTo(9))).toBe(true);
    expect(ANIMALS.find((a) => a.id === 'penguin')!.name.es).toBe('Tux');
  });

  it('unlocks the cheetah and then the T-Rex for speed in boss stages only', () => {
    expect(CHEETAH_BOSS_WPM).toBeLessThan(TREX_BOSS_WPM);
    const boss = (wpm: number) => ({ [firstBoss.id]: cleared(firstBoss.id, wpm) });
    expect(isAnimalUnlocked('cheetah', boss(CHEETAH_BOSS_WPM - 1))).toBe(false);
    expect(isAnimalUnlocked('cheetah', boss(CHEETAH_BOSS_WPM))).toBe(true);
    expect(isAnimalUnlocked('dino', boss(CHEETAH_BOSS_WPM))).toBe(false);
    expect(isAnimalUnlocked('dino', boss(TREX_BOSS_WPM))).toBe(true);
    // A fast regular stage does not count
    expect(isAnimalUnlocked('cheetah', { [firstStandard.id]: cleared(firstStandard.id, 99) })).toBe(false);
    expect(ANIMALS.find((a) => a.id === 'dino')!.name.en).toBe('T-Rex');
  });

  it('reads boss speed from the session history too', () => {
    const history = [
      { passed: true, wpm: 70, lessonId: firstBoss.id } as never,
      { passed: true, wpm: 90, lessonId: firstStandard.id } as never,
      { passed: false, wpm: 99, lessonId: firstBoss.id } as never,
    ];
    expect(getBestBossWpm({}, history)).toBe(70);
    expect(getMaxRecordedWpm({}, history)).toBe(90);
  });

  it('unlocks the panda by opening the sprite editor', () => {
    expect(isAnimalUnlocked('panda', clearUpTo(9))).toBe(false);
    expect(isAnimalUnlocked('panda', {}, false, [], true)).toBe(true);
  });
});

describe('translations', () => {
  it('has the same keys in English and Spanish, none of them empty', () => {
    expect(Object.keys(I18N.es).sort()).toEqual(Object.keys(I18N.en).sort());
    (['en', 'es'] as const).forEach((lang) =>
      Object.entries(I18N[lang]).forEach(([key, value]) => {
        if (typeof value === 'string') expect(value.trim(), `${lang}.${key}`).not.toBe('');
      })
    );
  });
});

describe('the look of the game', () => {
  const sources = import.meta.glob(['../**/*.{ts,tsx}', '!../**/*.test.ts'], {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>;

  it('uses no emojis anywhere, only pixel art and plain symbols', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(20);
    Object.entries(sources).forEach(([file, text]) => {
      const hit = text.match(/\p{Emoji_Presentation}|️/u);
      expect(hit?.[0], file).toBeUndefined();
    });
  });
});
