import { describe, expect, it } from 'vitest';
import { I18N } from '../i18n/translations';
import { KeyboardLayoutId, LessonProgress, WorldId } from '../types';
import {
  ANIMALS,
  getMaxRecordedAccuracy,
  getMaxRecordedWpm,
  getWorldProgressCount,
  isAnimalUnlocked,
  isWorldCleared,
} from './animals';
import { LESSONS, WORLD_INFO, getLessonNewKeys, getLessonText, stripAccents } from './curriculum';
import { KEYBOARD_LAYOUTS, resolveCharToKeys } from './keyboards';

const LAYOUTS: KeyboardLayoutId[] = ['es-latam', 'es-spain', 'en-us'];
const WORLDS: WorldId[] = [1, 2, 3, 4];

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
const clearWorld = (world: WorldId) =>
  Object.fromEntries(LESSONS.filter((l) => l.world === world).map((l) => [l.id, cleared(l.id)]));

describe('curriculum', () => {
  it('has unique lesson ids and codes', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    expect(new Set(LESSONS.map((l) => l.code)).size).toBe(LESSONS.length);
  });

  it('numbers the lessons 1..n with no gaps', () => {
    const orders = LESSONS.map((l) => l.order).sort((a, b) => a - b);
    expect(orders).toEqual(orders.map((_, i) => i + 1));
  });

  it('places every lesson in one of the four habitats, each with a boss', () => {
    WORLDS.forEach((w) => {
      const stages = LESSONS.filter((l) => l.world === w);
      expect(stages.length, `world ${w}`).toBeGreaterThan(0);
      expect(stages.some((l) => l.stageMode === 'boss'), `world ${w}`).toBe(true);
      expect(WORLD_INFO[w].name.es && WORLD_INFO[w].name.en).toBeTruthy();
    });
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

  it('starts with the turtle and unlocks each animal with its habitat', () => {
    expect(isAnimalUnlocked('turtle', {})).toBe(true);
    expect(isAnimalUnlocked('toucan', {})).toBe(false);
    expect(isAnimalUnlocked('toucan', clearWorld(1))).toBe(true);
    expect(isAnimalUnlocked('lion', clearWorld(4))).toBe(true);
  });

  it('unlocks the dinosaur at 40 WPM, from a stage or from a passed session', () => {
    expect(isAnimalUnlocked('dino', { x: cleared('x', 39) })).toBe(false);
    expect(isAnimalUnlocked('dino', { x: cleared('x', 40) })).toBe(true);
    expect(getMaxRecordedWpm({}, [{ passed: true, wpm: 55 } as never, { passed: false, wpm: 90 } as never])).toBe(55);
  });

  it('unlocks the owl at 98% accuracy, from a cleared stage or from a passed session', () => {
    expect(isAnimalUnlocked('owl', { x: { ...cleared('x'), bestAccuracy: 97 } })).toBe(false);
    expect(isAnimalUnlocked('owl', { x: { ...cleared('x'), bestAccuracy: 98 } })).toBe(true);
    expect(isAnimalUnlocked('owl', { x: { ...cleared('x'), cleared: false, bestAccuracy: 100 } })).toBe(false);
    expect(
      getMaxRecordedAccuracy({}, [{ passed: true, accuracy: 99 } as never, { passed: false, accuracy: 100 } as never])
    ).toBe(99);
  });

  it('has a reward animal for every habitat', () => {
    WORLDS.forEach((w) => expect(ANIMALS.some((a) => a.requiredClearedWorld === w), `world ${w}`).toBe(true));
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
