import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  KeyMetric,
  Lesson,
  SessionRecord,
  UserSettings,
} from '../types';
import { getLessonNewKeys, getLessonText, LESSONS } from '../data/curriculum';
import { generateFreePracticeText, generateSmartDrill } from '../utils/adaptive';
import { evaluateStageAttempt, RankInfo } from '../utils/gamification';
import { useTranslations } from '../i18n';
import { soundEngine } from '../utils/sound';
import { VisualKeyboard } from './VisualKeyboard';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Eye,
  FileText,
  Flame,
  Hand,
  Map as MapIcon,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';

export type PracticeSubMode = 'quotes' | 'words-25' | 'timer-30' | 'code';

interface TypingArenaProps {
  mode: 'lesson' | 'smart-drill' | 'free-practice';
  lesson?: Lesson;
  rankInfo: RankInfo;
  settings: UserSettings;
  keyMetrics: Record<string, KeyMetric>;
  onToggleSetting: (key: 'showKeyboard' | 'showHands' | 'includeAccents') => void;
  onSessionComplete: (
    record: SessionRecord,
    sessionKeyMetrics: Record<string, KeyMetric>,
    coinsEarned: number
  ) => void;
  onBackToMap: () => void;
  onOpenTutorial?: () => void;
  onNextLesson?: (next: Lesson) => void;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const TypingArena: React.FC<TypingArenaProps> = ({
  mode,
  lesson,
  rankInfo,
  settings,
  keyMetrics,
  onToggleSetting,
  onSessionComplete,
  onBackToMap,
  onOpenTutorial,
  onNextLesson,
}) => {
  const lang = settings.uiLanguage;
  const courseLang = settings.courseLanguage;
  const kbLayout = settings.keyboardLayout;
  const t = useTranslations(lang);

  const [practiceSubMode, setPracticeSubMode] = useState<PracticeSubMode>('quotes');
  const [drillSeed, setDrillSeed] = useState(0);

  const { targetText, focusKeys, countdownLimitSec } = useMemo(() => {
    if (mode === 'lesson' && lesson) {
      const hasCountdown = lesson.stageMode === 'time-trial' || lesson.stageMode === 'boss';
      return {
        targetText: getLessonText(lesson, courseLang, settings.includeAccents, kbLayout),
        focusKeys: getLessonNewKeys(lesson, kbLayout),
        countdownLimitSec: hasCountdown ? lesson.timeLimitSec : null,
      };
    }
    if (mode === 'smart-drill') {
      const generated = generateSmartDrill(
        keyMetrics,
        courseLang,
        settings.includeAccents,
        28,
        kbLayout
      );
      return {
        targetText: generated.text,
        focusKeys: generated.targetKeys,
        countdownLimitSec: null,
      };
    }
    if (practiceSubMode === 'timer-30') {
      return {
        targetText: generateFreePracticeText(
          'words-50',
          courseLang,
          settings.includeAccents,
          kbLayout
        ),
        focusKeys: [],
        countdownLimitSec: 35,
      };
    }
    return {
      targetText: generateFreePracticeText(
        practiceSubMode,
        courseLang,
        settings.includeAccents,
        kbLayout
      ),
      focusKeys: [],
      countdownLimitSec: null,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, lesson, courseLang, settings.includeAccents, kbLayout, practiceSubMode, drillSeed]);

  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [wrongKeyFlash, setWrongKeyFlash] = useState<string | null>(null);
  const [finishedResult, setFinishedResult] = useState<{
    record: SessionRecord;
    coinsEarned: number;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const isComposingRef = useRef(false);
  const lastKeyTimeRef = useRef<number | null>(null);
  const sessionMetricsRef = useRef<Record<string, KeyMetric>>({});
  const mistakesMapRef = useRef<Record<string, number>>({});
  const activeCharRef = useRef<HTMLSpanElement | null>(null);
  const textBoxRef = useRef<HTMLDivElement | null>(null);

  const resetAttempt = useCallback((regenerate = false) => {
    setTyped('');
    setStartedAt(null);
    setElapsedSec(0);
    setTotalKeystrokes(0);
    setErrorCount(0);
    setCombo(0);
    setMaxCombo(0);
    setWrongKeyFlash(null);
    setFinishedResult(null);
    isComposingRef.current = false;
    lastKeyTimeRef.current = null;
    sessionMetricsRef.current = {};
    mistakesMapRef.current = {};
    if (regenerate) {
      setDrillSeed((s) => s + 1);
    }
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    resetAttempt(false);
  }, [mode, lesson?.id, practiceSubMode, settings.includeAccents, courseLang, kbLayout, resetAttempt]);

  const finalizeSession = useCallback(
    (
      finalTyped: string,
      finalElapsed: number,
      finalKeystrokes: number,
      finalErrors: number,
      finalMaxCombo: number,
      timedOut: boolean
    ) => {
      const safeSec = Math.max(1, finalElapsed);
      setElapsedSec(finalElapsed);
      let correctChars = 0;
      for (let i = 0; i < finalTyped.length; i++) {
        if (finalTyped[i] === targetText[i]) correctChars++;
      }

      const wpm = Math.round(correctChars / 5 / (safeSec / 60));
      const rawWpm = Math.round(finalKeystrokes / 5 / (safeSec / 60));
      const accuracy =
        finalKeystrokes > 0
          ? Math.max(0, Math.round(((finalKeystrokes - finalErrors) / finalKeystrokes) * 100))
          : 100;

      const evalRes = evaluateStageAttempt({
        lesson: mode === 'lesson' ? lesson : undefined,
        wpm,
        accuracy,
        durationSec: safeSec,
        timedOut,
      });

      const title =
        mode === 'lesson' && lesson
          ? `${lesson.code} ${lesson.title[lang]}`
          : mode === 'smart-drill'
          ? t.map_btn_star_island
          : t.nav_practice;

      const record: SessionRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        mode,
        lessonId: lesson?.id,
        stageCode: lesson?.code,
        title,
        passed: evalRes.passed,
        failedReason: evalRes.failedReason,
        wpm,
        rawWpm,
        accuracy,
        stars: evalRes.stars,
        xpEarned: evalRes.xpEarned,
        maxCombo: finalMaxCombo,
        durationSec: Math.round(safeSec),
        mistakes: { ...mistakesMapRef.current },
        timestamp: new Date().toISOString(),
      };

      soundEngine.playComplete(settings.soundProfile, evalRes.passed ? evalRes.stars : 0);

      if (evalRes.passed && evalRes.stars >= 1) {
        confetti({
          particleCount: evalRes.stars === 3 ? 95 : 55,
          spread: 70,
          origin: { y: 0.62 },
        });
      }

      setFinishedResult({ record, coinsEarned: evalRes.coinsEarned });
      onSessionComplete(record, sessionMetricsRef.current, evalRes.coinsEarned);
    },
    [lesson, mode, lang, t, targetText, settings.soundProfile, onSessionComplete]
  );

  useEffect(() => {
    if (!startedAt || finishedResult) return;

    const timer = window.setInterval(() => {
      const nowSec = (performance.now() - startedAt) / 1000;
      setElapsedSec(nowSec);

      if (countdownLimitSec !== null && nowSec >= countdownLimitSec) {
        window.clearInterval(timer);
        finalizeSession(typed, countdownLimitSec, totalKeystrokes, errorCount, maxCombo, true);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [
    startedAt,
    finishedResult,
    countdownLimitSec,
    typed,
    totalKeystrokes,
    errorCount,
    maxCombo,
    finalizeSession,
  ]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      if (e.key === 'Tab') {
        e.preventDefault();
        resetAttempt(false);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [resetAttempt]);

  useEffect(() => {
    if (activeCharRef.current && textBoxRef.current) {
      const charEl = activeCharRef.current;
      const boxEl = textBoxRef.current;
      const offsetTop = charEl.offsetTop;
      const targetScroll = Math.max(0, offsetTop - 54);
      if (Math.abs(boxEl.scrollTop - targetScroll) > 36) {
        boxEl.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  }, [typed.length]);

  const processIncomingText = (nextVal: string) => {
    if (finishedResult) return;
    if (nextVal.length > targetText.length) {
      nextVal = nextVal.slice(0, targetText.length);
    }

    const now = performance.now();
    let currentStartedAt = startedAt;
    if (!currentStartedAt && nextVal.length > 0) {
      currentStartedAt = now;
      setStartedAt(now);
      lastKeyTimeRef.current = now;
    }

    if (nextVal.length < typed.length) {
      if (settings.strictBackspace) return;
      setTyped(nextVal);
      return;
    }

    const added = nextVal.slice(typed.length);
    if (!added) return;

    let newKeystrokes = totalKeystrokes;
    let newErrors = errorCount;
    let newCombo = combo;
    let newMaxCombo = maxCombo;

    for (let i = 0; i < added.length; i++) {
      const charIdx = typed.length + i;
      const expected = targetText[charIdx];
      const actual = added[i];
      if (!expected) break;

      newKeystrokes += 1;
      const latency = lastKeyTimeRef.current ? Math.min(2500, now - lastKeyTimeRef.current) : 200;
      lastKeyTimeRef.current = now;

      const metricKey = expected.toLowerCase();
      const prevMetric = sessionMetricsRef.current[metricKey] ?? {
        presses: 0,
        errors: 0,
        totalLatencyMs: 0,
      };
      prevMetric.presses += 1;
      prevMetric.totalLatencyMs += latency;

      if (actual === expected) {
        newCombo += 1;
        if (newCombo > newMaxCombo) newMaxCombo = newCombo;
        soundEngine.playKey(settings.soundProfile, actual === ' ');
        setWrongKeyFlash(null);
      } else {
        newErrors += 1;
        newCombo = 0;
        prevMetric.errors += 1;
        mistakesMapRef.current[expected] = (mistakesMapRef.current[expected] ?? 0) + 1;
        soundEngine.playError(settings.soundProfile);
        setWrongKeyFlash(actual);
      }

      sessionMetricsRef.current[metricKey] = prevMetric;
    }

    setTyped(nextVal);
    setTotalKeystrokes(newKeystrokes);
    setErrorCount(newErrors);
    setCombo(newCombo);
    setMaxCombo(newMaxCombo);

    if (nextVal.length >= targetText.length && currentStartedAt) {
      const totalSec = Math.max(0.5, (now - currentStartedAt) / 1000);
      finalizeSession(nextVal, totalSec, newKeystrokes, newErrors, newMaxCombo, false);
    }
  };

  const liveWpm = useMemo(() => {
    if (!startedAt || elapsedSec < 0.4) return 0;
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) correct++;
    }
    return Math.round(correct / 5 / (elapsedSec / 60));
  }, [startedAt, elapsedSec, typed, targetText]);

  const liveAccuracyText = useMemo(() => {
    if (totalKeystrokes === 0) return '—%';
    const pct = Math.max(0, Math.round(((totalKeystrokes - errorCount) / totalKeystrokes) * 100));
    return `${pct}%`;
  }, [totalKeystrokes, errorCount]);

  const remainingSec =
    countdownLimitSec !== null ? Math.max(0, countdownLimitSec - elapsedSec) : null;

  const isUrgentTimer = remainingSec !== null && remainingSec <= 10 && !finishedResult;
  const isCriticalTimer = remainingSec !== null && remainingSec <= 5 && !finishedResult;

  const progressRatio =
    targetText.length > 0 ? Math.min(100, (typed.length / targetText.length) * 100) : 0;
  const expectedChar = targetText[typed.length] ?? '';

  const nextLessonObj = useMemo(() => {
    if (mode !== 'lesson' || !lesson) return undefined;
    return LESSONS.find((l) => l.order === lesson.order + 1);
  }, [mode, lesson]);

  return (
    <section
      className="arena-section"
      onClick={() => !finishedResult && inputRef.current?.focus()}
    >
      {/* Mode / Stage Header Pill Bar */}
      <div className="arena-context-bar">
        {mode === 'lesson' && lesson ? (
          <div className="arena-stage-banner">
            <button type="button" className="btn-ghost-back" onClick={onBackToMap}>
              <MapIcon size={16} />
              {t.arena_back_map}
            </button>
            <span className="stage-tag-chip">{lesson.code}</span>
            <strong className="stage-banner-name">{lesson.title[lang]}</strong>
            {(lesson.stageMode === 'time-trial' || lesson.stageMode === 'boss') && (
              <span className="countdown-mode-badge">
                <Clock size={14} />
                {t.arena_beat_timer_badge}
              </span>
            )}
          </div>
        ) : mode === 'smart-drill' ? (
          <div className="arena-stage-banner">
            <button type="button" className="btn-ghost-back" onClick={onBackToMap}>
              <MapIcon size={16} />
              {t.arena_back_map}
            </button>
            <span className="stage-tag-chip star">★ SMART</span>
            <strong className="stage-banner-name">
              {t.arena_smart_title} {focusKeys.map((k) => k.toUpperCase()).join(' • ')}
            </strong>
          </div>
        ) : (
          <div className="free-practice-pills" role="tablist" aria-label="Practice modes">
            {(
              [
                { id: 'quotes', label: t.arena_practice_quotes },
                { id: 'words-25', label: t.arena_practice_words25 },
                { id: 'timer-30', label: t.arena_practice_timer35 },
                { id: 'code', label: t.arena_practice_code },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`practice-pill-btn ${practiceSubMode === tab.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPracticeSubMode(tab.id);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Quick View Toggles + Tutorial Re-open Button */}
        <div className="arena-toggles" onClick={(e) => e.stopPropagation()}>
          {mode === 'lesson' && onOpenTutorial && (
            <button
              type="button"
              className="mini-toggle-btn tutorial-btn"
              onClick={onOpenTutorial}
            >
              <BookOpen size={14} />
              {t.tut_reopen_btn}
            </button>
          )}
          <button
            type="button"
            className={`mini-toggle-btn ${settings.showKeyboard ? 'on' : ''}`}
            onClick={() => onToggleSetting('showKeyboard')}
          >
            <Eye size={14} />
            {t.arena_toggle_keyboard}
          </button>
          <button
            type="button"
            className={`mini-toggle-btn ${settings.showHands ? 'on' : ''}`}
            onClick={() => onToggleSetting('showHands')}
          >
            <Hand size={14} />
            {t.arena_toggle_hands}
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="metrics-grid-4">
        <div className="metric-card">
          <span className="metric-label">{t.metric_wpm}</span>
          <div className="metric-value-row">
            <span className="metric-value">{liveWpm}</span>
            {combo >= 15 && (
              <span className="combo-pill" title="Combo">
                <Flame size={13} /> x{combo}
              </span>
            )}
          </div>
        </div>

        <div className="metric-card">
          <span className="metric-label">{t.metric_accuracy}</span>
          <span className="metric-value">{liveAccuracyText}</span>
        </div>

        <div
          className={`metric-card ${isUrgentTimer ? 'timer-urgent' : ''} ${
            isCriticalTimer ? 'timer-critical' : ''
          }`}
        >
          <span className="metric-label">
            {remainingSec !== null ? t.metric_countdown : t.metric_time}
          </span>
          <span className="metric-value mono">
            {remainingSec !== null ? formatClock(remainingSec) : formatClock(elapsedSec)}
          </span>
        </div>

        <div className="metric-card level-card">
          <span className="metric-label">{t.metric_level}</span>
          <span className="metric-rank-title">{rankInfo.title[lang]}</span>
          <div className="metric-progress-track" title={`${Math.round(progressRatio)}%`}>
            <div
              className="metric-progress-fill"
              style={{ width: `${startedAt ? progressRatio : rankInfo.progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="tab-restart-hint-row">
        <kbd>Tab</kbd>
        <span>{t.hint_restart}</span>
      </div>

      {/* Main Typing Box */}
      <div className="typing-box-container" ref={textBoxRef}>
        <label htmlFor="hidden-typing-input" className="sr-only">
          {t.sr_type_prompt}
        </label>
        <input
          id="hidden-typing-input"
          ref={inputRef}
          type="text"
          className="hidden-typing-input"
          value={typed}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onCompositionStart={() => {
            isComposingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            isComposingRef.current = false;
            processIncomingText(e.currentTarget.value);
          }}
          onChange={(e) => {
            if (isComposingRef.current) return;
            processIncomingText(e.target.value);
          }}
        />

        <div className="typing-text-display" aria-live="off">
          {targetText.split('').map((char, idx) => {
            let stateClass = 'char-pending';
            if (idx < typed.length) {
              stateClass = typed[idx] === char ? 'char-correct' : 'char-wrong';
            } else if (idx === typed.length && !finishedResult) {
              stateClass = 'char-current';
            }

            return (
              <span
                key={idx}
                ref={idx === typed.length ? activeCharRef : null}
                className={`t-char ${stateClass} ${
                  char === ' ' && stateClass === 'char-wrong' ? 'space-wrong' : ''
                }`}
              >
                {char}
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="arena-actions-row" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="btn-blue-restart" onClick={() => resetAttempt(false)}>
          <RotateCcw size={16} />
          {t.btn_restart}
        </button>

        {mode === 'lesson' ? (
          <button type="button" className="btn-dark-secondary" onClick={onBackToMap}>
            <MapIcon size={16} />
            {t.btn_world_map}
          </button>
        ) : (
          <button type="button" className="btn-dark-secondary" onClick={() => resetAttempt(true)}>
            <FileText size={16} />
            {t.btn_new_text}
          </button>
        )}
      </div>

      {/* Visual Keyboard & Color-Coded Hands */}
      {!finishedResult && (
        <VisualKeyboard
          layoutId={kbLayout}
          lang={lang}
          expectedChar={expectedChar}
          wrongKeyPressed={wrongKeyFlash}
          showKeyboard={settings.showKeyboard}
          showHands={settings.showHands}
        />
      )}

      {/* Stage Complete / Timeout Result Banner */}
      {finishedResult && (
        <div
          className={`result-banner-card ${finishedResult.record.passed ? 'passed' : 'failed'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="result-banner-header">
            <div className="result-title-block">
              {finishedResult.record.passed ? (
                <>
                  <div className="result-stars-row">
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        size={30}
                        className={n <= finishedResult.record.stars ? 'star-earned' : 'star-empty'}
                        fill={n <= finishedResult.record.stars ? '#facc15' : 'none'}
                      />
                    ))}
                  </div>
                  <h3>
                    <Trophy size={22} className="icon-gold" /> {t.res_stage_cleared}
                  </h3>
                </>
              ) : (
                <h3>
                  <XCircle size={22} className="icon-danger" />{' '}
                  {finishedResult.record.failedReason === 'timeout'
                    ? t.res_timeout
                    : `${t.res_low_accuracy} (≥ ${lesson?.minAccuracy ?? 80}%)`}
                </h3>
              )}
            </div>

            <div className="result-rewards-chips">
              <span className="reward-chip xp">+{finishedResult.record.xpEarned} XP</span>
              <span className="reward-chip coins">+{finishedResult.coinsEarned} 🪙</span>
            </div>
          </div>

          <div className="result-stats-strip">
            <div>
              <span>{t.res_speed}</span>
              <strong>
                {finishedResult.record.wpm} {t.metric_wpm}
              </strong>
            </div>
            <div>
              <span>{t.res_accuracy}</span>
              <strong>{finishedResult.record.accuracy}%</strong>
            </div>
            <div>
              <span>{t.res_time}</span>
              <strong>{finishedResult.record.durationSec}s</strong>
            </div>
            <div>
              <span>{t.res_max_combo}</span>
              <strong>x{finishedResult.record.maxCombo}</strong>
            </div>
          </div>

          <div className="result-cta-row">
            {finishedResult.record.passed && nextLessonObj && onNextLesson && (
              <button
                type="button"
                className="btn-primary-play"
                onClick={() => onNextLesson(nextLessonObj)}
              >
                {t.btn_next_stage} ({nextLessonObj.code})
                <ArrowRight size={18} />
              </button>
            )}

            <button type="button" className="btn-blue-restart" onClick={() => resetAttempt(false)}>
              <RotateCcw size={16} />
              {t.btn_try_again}
            </button>

            <button type="button" className="btn-dark-secondary" onClick={onBackToMap}>
              <MapIcon size={16} />
              {t.btn_back_to_map}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
