import { describe, expect, it } from 'vitest';
import { KeyMetric } from '../types';
import { CODE_SNIPPETS, QUOTES_BANK, analyzeWeakKeys, generateFreePracticeText, generateSmartDrill } from './adaptive';

const metric = (presses: number, errors: number, avgLatencyMs = 200): KeyMetric => ({
  presses,
  errors,
  totalLatencyMs: presses * avgLatencyMs,
});

const words = (text: string) => text.split(' ').filter(Boolean);

describe('analyzeWeakKeys', () => {
  it('ignores the space bar and keys pressed fewer than 3 times', () => {
    const ranked = analyzeWeakKeys({ ' ': metric(50, 40), q: metric(2, 2), a: metric(10, 1) });
    expect(ranked.map((k) => k.char)).toEqual(['a']);
  });

  it('ranks keys by error rate first', () => {
    const ranked = analyzeWeakKeys({ a: metric(10, 1), s: metric(10, 5), d: metric(10, 0) });
    expect(ranked.map((k) => k.char)).toEqual(['s', 'a', 'd']);
    expect(ranked[0].errorRate).toBeCloseTo(0.5);
  });

  it('penalizes slow keys even without errors', () => {
    const ranked = analyzeWeakKeys({ f: metric(10, 0, 200), j: metric(10, 0, 1000) });
    expect(ranked[0].char).toBe('j');
    expect(ranked[0].avgLatencyMs).toBe(1000);
    expect(ranked[1].score).toBe(0);
  });

  it('reports keys in lower case', () => {
    expect(analyzeWeakKeys({ A: metric(5, 1) })[0].char).toBe('a');
  });
});

describe('generateSmartDrill', () => {
  it('writes the requested number of words', () => {
    const { text } = generateSmartDrill({}, 'es', true, 30);
    expect(words(text)).toHaveLength(30);
  });

  it('targets the four weakest keys', () => {
    const metrics = { r: metric(10, 8), s: metric(10, 7), t: metric(10, 6), l: metric(10, 5), m: metric(10, 0) };
    expect(generateSmartDrill(metrics, 'en', false, 20, 'en-us').targetKeys).toEqual(['r', 's', 't', 'l']);
  });

  it('falls back to common keys when there is no history', () => {
    expect(generateSmartDrill({}, 'es', true).targetKeys).toEqual(['r', 's', 'l', 'n']);
    expect(generateSmartDrill({}, 'en', true).targetKeys).toEqual(['r', 's', 't', 'l']);
  });

  it('leaves ñ and accents out on an English keyboard', () => {
    for (let i = 0; i < 20; i++) {
      const { text, targetKeys } = generateSmartDrill({ ñ: metric(10, 9) }, 'es', true, 40, 'en-us');
      expect(text).not.toMatch(/[ñÑáéíóú¿¡]/);
      expect(targetKeys).not.toContain('ñ');
    }
  });

  it('keeps accents on a Spanish keyboard only when they are included', () => {
    const many = (includeAccents: boolean) =>
      Array.from({ length: 20 }, () => generateSmartDrill({}, 'es', includeAccents, 40, 'es-latam').text).join(' ');
    expect(many(true)).toMatch(/[áéíóú]/);
    expect(many(false)).not.toMatch(/[áéíóú]/);
  });

  it('fills most of the drill with words that use the target keys', () => {
    const { text, targetKeys } = generateSmartDrill({}, 'en', true, 200, 'en-us');
    const hits = words(text).filter((w) => targetKeys.some((k) => w.includes(k))).length;
    expect(hits / 200).toBeGreaterThan(0.7);
  });
});

describe('generateFreePracticeText', () => {
  it('writes 25 or 50 words', () => {
    expect(words(generateFreePracticeText('words-25', 'en', true, 'en-us'))).toHaveLength(25);
    expect(words(generateFreePracticeText('words-50', 'es', true))).toHaveLength(50);
  });

  it('picks a quote from the bank for the course language', () => {
    expect(QUOTES_BANK.en).toContain(generateFreePracticeText('quotes', 'en', true, 'en-us'));
  });

  it('removes Spanish-only characters from quotes on an English keyboard', () => {
    for (let i = 0; i < 10; i++) {
      expect(generateFreePracticeText('quotes', 'es', true, 'en-us')).not.toMatch(/[ñÑáéíóú¿¡]/);
    }
  });

  it('joins two different code snippets', () => {
    const text = generateFreePracticeText('code', 'en', true);
    const used = CODE_SNIPPETS.filter((s) => text.includes(s));
    expect(used).toHaveLength(2);
  });
});
