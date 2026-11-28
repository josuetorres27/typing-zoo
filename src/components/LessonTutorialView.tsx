import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FingerId, KeyboardLayoutId, KeyDef, Language, Lesson, SoundProfile } from '../types';
import { FINGER_INFO, KEYBOARD_LAYOUTS, resolveCharToKeys } from '../data/keyboards';
import { getStageVisualAnimation } from '../data/tutorials';
import { soundEngine } from '../utils/sound';
import { ArrowLeft, Check, Pause, Play, Sparkles } from 'lucide-react';

interface LessonTutorialViewProps {
  lesson: Lesson;
  lang: Language;
  keyboardLayout: KeyboardLayoutId;
  soundProfile: SoundProfile;
  onChangeKeyboardLayout: (nextLayout: KeyboardLayoutId) => void;
  onStartLesson: () => void;
  onBackToMap: () => void;
}

interface PositionedKey extends KeyDef {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

const FINGER_LENGTH: Record<FingerId, number> = {
  'left-pinky': 46,
  'left-ring': 58,
  'left-middle': 66,
  'left-index': 56,
  thumb: 44,
  'right-index': 56,
  'right-middle': 66,
  'right-ring': 58,
  'right-pinky': 46,
};

export const LessonTutorialView: React.FC<LessonTutorialViewProps> = ({
  lesson,
  lang,
  keyboardLayout,
  soundProfile,
  onChangeKeyboardLayout,
  onStartLesson,
  onBackToMap,
}) => {
  const animSpec = useMemo(
    () => getStageVisualAnimation(lesson.id, lang, keyboardLayout),
    [lesson.id, lang, keyboardLayout]
  );

  // Step 0 = Anchor wave, Step 1 = Reach motion loop, Step 2 = Interactive 4-key tap
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [paused, setPaused] = useState(false);
  const [anchorWaveTick, setAnchorWaveTick] = useState(0); // 0..3 outward from F/J -> D/K -> S/L -> A/Ñ
  const [beatIdx, setBeatIdx] = useState(0);
  const [beatPhase, setBeatPhase] = useState<'reach' | 'press' | 'return'>('reach');
  const [warmupIdx, setWarmupIdx] = useState(0);
  const [wrongKeyId, setWrongKeyId] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const isComposingRef = useRef(false);

  // Reset choreography cleanly when stage or layout changes
  useEffect(() => {
    setStep(0);
    setAnchorWaveTick(0);
    setBeatIdx(0);
    setBeatPhase('reach');
    setWarmupIdx(0);
    setWrongKeyId(null);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [lesson.id, keyboardLayout]);

  // Step 0: 4-tick outward home-row wave (F&J -> D&K -> S&L -> A&Ñ/;), then auto-advance to Step 1!
  useEffect(() => {
    if (paused || step !== 0) return;
    const timer = window.setInterval(() => {
      setAnchorWaveTick((prev) => {
        if (prev >= 3) {
          setStep(1);
          return 3;
        }
        return prev + 1;
      });
    }, 620);
    return () => window.clearInterval(timer);
  }, [paused, step]);

  // Step 1: Looping 3-phase finger choreography (reach -> press -> return)
  useEffect(() => {
    if (paused || step !== 1) return;
    const durations: Record<'reach' | 'press' | 'return', number> = {
      reach: 340,
      press: 460,
      return: 300,
    };
    const timeout = window.setTimeout(() => {
      if (beatPhase === 'reach') {
        setBeatPhase('press');
      } else if (beatPhase === 'press') {
        setBeatPhase('return');
      } else {
        setBeatPhase('reach');
        setBeatIdx((b) => (b + 1) % animSpec.beats.length);
      }
    }, durations[beatPhase]);

    return () => window.clearTimeout(timeout);
  }, [paused, step, beatPhase, animSpec.beats.length]);

  // Compute exact SVG layout coordinates for the active physical keyboard
  const { positionedKeys, keyMap } = useMemo(() => {
    const layout = KEYBOARD_LAYOUTS[keyboardLayout];
    const unitW = 54;
    const gapX = 6;
    const keyH = 48;
    const gapY = 7;
    const startY = 26;

    const all: PositionedKey[] = [];
    const map: Record<string, PositionedKey> = {};

    layout.rows.forEach((row, rIdx) => {
      const totalRowWidth =
        row.reduce((acc, k) => acc + (k.width ?? 1) * unitW, 0) + (row.length - 1) * gapX;
      let curX = (920 - totalRowWidth) / 2;
      const y = startY + rIdx * (keyH + gapY);

      row.forEach((k) => {
        const w = (k.width ?? 1) * unitW;
        const pk: PositionedKey = {
          ...k,
          x: curX,
          y,
          w,
          h: keyH,
          cx: curX + w / 2,
          cy: y + keyH / 2,
        };
        all.push(pk);
        map[k.id] = pk;
        curX += w + gapX;
      });
    });

    return { positionedKeys: all, keyMap: map };
  }, [keyboardLayout]);

  const rightPinkyHomeId = keyboardLayout === 'en-us' ? ';' : 'ñ';

  // Resting home key coordinates for all fingers
  const homePosByFinger = useMemo(() => {
    const spaceKey = keyMap[' '];
    return {
      'left-pinky': keyMap['a'],
      'left-ring': keyMap['s'],
      'left-middle': keyMap['d'],
      'left-index': keyMap['f'],
      thumb: spaceKey
        ? { ...spaceKey, cx: spaceKey.cx, cy: spaceKey.cy }
        : keyMap['f'],
      'right-index': keyMap['j'],
      'right-middle': keyMap['k'],
      'right-ring': keyMap['l'],
      'right-pinky': keyMap[rightPinkyHomeId] ?? keyMap['l'],
    } as Record<FingerId, PositionedKey>;
  }, [keyMap, rightPinkyHomeId]);

  const currentBeat = animSpec.beats[beatIdx % animSpec.beats.length];
  const expectedWarmupChar = animSpec.warmupKeys[warmupIdx] ?? '';
  const warmupGuidance = useMemo(
    () => resolveCharToKeys(expectedWarmupChar, keyboardLayout),
    [expectedWarmupChar, keyboardLayout]
  );

  // Determine which keys are highlighted / depressed in the current step
  const getKeyVisualState = (k: PositionedKey) => {
    if (wrongKeyId && (k.id === wrongKeyId || k.label.toLowerCase() === wrongKeyId)) {
      return { active: false, pressed: true, wrong: true, anchorGlow: false };
    }

    if (step === 0) {
      // Outward home-row wave: 0=F/J, 1=D/K, 2=S/L, 3=A/Ñ(;)+Space
      const pairRank: Record<string, number> = {
        f: 0,
        j: 0,
        d: 1,
        k: 1,
        s: 2,
        l: 2,
        a: 3,
        [rightPinkyHomeId]: 3,
        ' ': 3,
      };
      const rank = pairRank[k.id];
      const lit = rank !== undefined && rank <= anchorWaveTick;
      const justLit = rank === anchorWaveTick;
      return { active: lit, pressed: justLit, wrong: false, anchorGlow: lit };
    }

    if (step === 1) {
      const isTarget = k.id === currentBeat.toKeyId;
      const isHeld = k.id === currentBeat.holdKeyId;
      const isPressedNow = isTarget && beatPhase === 'press';
      return {
        active: isTarget || isHeld,
        pressed: isPressedNow || Boolean(isHeld),
        wrong: false,
        anchorGlow: Boolean(k.isHomeKey),
      };
    }

    // Step 2: Interactive warm-up tap
    const isWarmupTarget = warmupGuidance.keyIds.includes(k.id);
    return {
      active: isWarmupTarget,
      pressed: false,
      wrong: false,
      anchorGlow: Boolean(k.isHomeKey),
    };
  };

  // Compute animated finger offset (dx, dy) & press scale on compositor!
  const getFingerTransform = (fingerId: FingerId) => {
    const homeKey = homePosByFinger[fingerId];
    if (!homeKey) return { x: 0, y: 0, pressing: false, active: false };

    if (step === 0) {
      const fingerOrder: Record<FingerId, number> = {
        'left-index': 0,
        'right-index': 0,
        'left-middle': 1,
        'right-middle': 1,
        'left-ring': 2,
        'right-ring': 2,
        'left-pinky': 3,
        'right-pinky': 3,
        thumb: 3,
      };
      const unlocked = fingerOrder[fingerId] <= anchorWaveTick;
      const justLanded = fingerOrder[fingerId] === anchorWaveTick;
      return {
        x: homeKey.cx,
        y: unlocked ? homeKey.cy : homeKey.cy + 26,
        pressing: justLanded,
        active: unlocked,
      };
    }

    if (step === 1) {
      if (currentBeat.finger === fingerId) {
        const destKey = keyMap[currentBeat.toKeyId] ?? homeKey;
        const atTarget = beatPhase === 'reach' || beatPhase === 'press';
        return {
          x: atTarget ? destKey.cx : homeKey.cx,
          y: atTarget ? destKey.cy : homeKey.cy,
          pressing: beatPhase === 'press',
          active: true,
        };
      }
      if (currentBeat.holdFinger === fingerId && currentBeat.holdKeyId) {
        const heldKey = keyMap[currentBeat.holdKeyId] ?? homeKey;
        return {
          x: heldKey.cx,
          y: heldKey.cy,
          pressing: true,
          active: true,
        };
      }
      return { x: homeKey.cx, y: homeKey.cy, pressing: false, active: false };
    }

    // Step 2: Interactive mode — point target finger straight at the next warm-up key!
    if (warmupGuidance.primaryFinger === fingerId) {
      const primaryKeyId = warmupGuidance.keyIds[0];
      const dest = (primaryKeyId && keyMap[primaryKeyId]) || homeKey;
      return { x: dest.cx, y: dest.cy, pressing: false, active: true };
    }
    if (warmupGuidance.secondaryFinger === fingerId) {
      const secKeyId = warmupGuidance.keyIds[1];
      const dest = (secKeyId && keyMap[secKeyId]) || homeKey;
      return { x: dest.cx, y: dest.cy, pressing: false, active: true };
    }

    return { x: homeKey.cx, y: homeKey.cy, pressing: false, active: false };
  };

  // Motion arrow coordinates when Step 1 shows a reach away from Home Row
  const activeReachArrow = useMemo(() => {
    if (step !== 1) return null;
    const fromK = keyMap[currentBeat.fromKeyId];
    const toK = keyMap[currentBeat.toKeyId];
    if (!fromK || !toK || fromK.id === toK.id) return null;
    const color = FINGER_INFO[currentBeat.finger].color;
    const midX = (fromK.cx + toK.cx) / 2 + (toK.cy < fromK.cy ? -10 : 10);
    const midY = (fromK.cy + toK.cy) / 2 - 14;
    return {
      path: `M ${fromK.cx} ${fromK.cy} Q ${midX} ${midY} ${toK.cx} ${toK.cy}`,
      toX: toK.cx,
      toY: toK.cy,
      color,
    };
  }, [step, currentBeat, keyMap]);

  const handlePhysicalKey = (val: string) => {
    if (!val) return;
    const ch = val[val.length - 1];
    const target = animSpec.warmupKeys[warmupIdx];
    if (!target) return;

    // Jump straight into interactive step highlight as soon as user starts typing!
    if (step !== 2) {
      setStep(2);
    }

    if (ch === target) {
      soundEngine.playKey(soundProfile, ch === ' ');
      setWrongKeyId(null);
      const next = warmupIdx + 1;
      setWarmupIdx(next);
      if (next >= animSpec.warmupKeys.length) {
        soundEngine.playComplete(soundProfile, 2);
        window.setTimeout(() => {
          onStartLesson();
        }, 280);
      }
    } else {
      soundEngine.playError(soundProfile);
      setWrongKeyId(ch.toLowerCase());
    }
  };

  const stepLabels =
    lang === 'es'
      ? ['① Posición Base', '② Movimiento', '③ ¡Pruébalo!']
      : ['① Home Base', '② Watch Motion', '③ Tap 4 Keys!'];

  const activeBeatTargetKey = keyMap[currentBeat.toKeyId];

  return (
    <section
      className="anim-coach-card"
      onClick={() => inputRef.current?.focus()}
      aria-label={lesson.title[lang]}
    >
      {/* Hidden input so physical keystrokes work immediately at any step */}
      <label htmlFor="anim-coach-input" className="sr-only">
        {animSpec.stepCaptions[2]}
      </label>
      <input
        id="anim-coach-input"
        ref={inputRef}
        type="text"
        className="hidden-typing-input"
        value=""
        autoFocus
        autoComplete="off"
        onCompositionStart={() => {
          isComposingRef.current = true;
        }}
        onCompositionEnd={(e) => {
          isComposingRef.current = false;
          handlePhysicalKey(e.currentTarget.value);
        }}
        onChange={(e) => {
          if (isComposingRef.current) return;
          handlePhysicalKey(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
            e.preventDefault();
            onStartLesson();
          }
        }}
      />

      {/* Compact Single-Row Header */}
      <div className="anim-coach-topbar" onClick={(e) => e.stopPropagation()}>
        <div className="anim-coach-left">
          <button
            type="button"
            className="btn-ghost-back"
            onClick={onBackToMap}
            aria-label={lang === 'es' ? 'Volver al mapa' : 'Back to map'}
          >
            <ArrowLeft size={16} />
          </button>
          <span className="stage-code-pill">{lesson.code}</span>
          <h1 className="anim-stage-title">{lesson.title[lang]}</h1>
        </div>

        <div className="anim-coach-controls">
          {/* Instant 1-Click Keyboard Distribution Switcher */}
          <div className="pills-inline" role="group">
            {(
              [
                { id: 'es-latam', label: 'ES-LatAm' },
                { id: 'es-spain', label: 'ES-España' },
                { id: 'en-us', label: 'EN-US' },
              ] as const
            ).map((kb) => (
              <button
                key={kb.id}
                type="button"
                className={`kb-chip-btn ${keyboardLayout === kb.id ? 'active' : ''}`}
                onClick={() => onChangeKeyboardLayout(kb.id)}
              >
                {kb.label}
              </button>
            ))}
          </div>

          {/* Pause / Play animation control (WCAG 2.2.2 compliant — no aria-pressed when label changes) */}
          <button
            type="button"
            className="util-icon-btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={
              paused
                ? lang === 'es'
                  ? 'Reproducir animación'
                  : 'Play animation'
                : lang === 'es'
                ? 'Pausar animación'
                : 'Pause animation'
            }
            title={paused ? 'Play' : 'Pause'}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>

          <button type="button" className="btn-primary-play compact-play" onClick={onStartLesson}>
            {lang === 'es' ? 'Jugar ya' : 'Skip & Play'} <kbd className="enter-kbd">↵</kbd>
          </button>
        </div>
      </div>

      {/* 3-Step Visual Stepper + Micro-Caption + 4 Interactive Key Bubbles */}
      <div className="anim-stepper-strip" onClick={(e) => e.stopPropagation()}>
        <div className="step-pills-track" role="tablist">
          {([0, 1, 2] as const).map((idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={step === idx}
              className={`visual-step-pill ${step === idx ? 'active' : ''} ${
                step > idx ? 'completed' : ''
              }`}
              onClick={() => {
                setStep(idx);
                if (idx === 0) setAnchorWaveTick(0);
                inputRef.current?.focus();
              }}
            >
              {stepLabels[idx]}
            </button>
          ))}
        </div>

        <div className="micro-caption-and-keys" onClick={() => inputRef.current?.focus()}>
          <span className="anim-micro-caption">
            <Sparkles size={15} className="icon-gold" />
            {animSpec.stepCaptions[step]}
          </span>

          <div className="stagger-warmup-bubbles">
            {animSpec.warmupKeys.map((ch, idx) => {
              const done = idx < warmupIdx;
              const current = idx === warmupIdx;
              return (
                <kbd
                  key={`${lesson.id}-${keyboardLayout}-${idx}`}
                  className={`tap-bubble ${done ? 'done' : current ? 'current' : ''}`}
                >
                  {done ? <Check size={16} strokeWidth={3} /> : ch === ' ' ? '␣' : ch}
                </kbd>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==================== ANIMATED KEYBOARD & HANDS SVG THEATER ==================== */}
      <div className="anim-svg-stage-wrap">
        <svg
          viewBox="0 0 920 358"
          className="anim-keyboard-svg"
          role="img"
          aria-label={animSpec.stepCaptions[step]}
        >
          <defs>
            <marker
              id="reachArrowHead"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#facc15" />
            </marker>
          </defs>

          {/* 1. Render Physical Keys */}
          {positionedKeys.map((k) => {
            const vState = getKeyVisualState(k);
            const fColor = FINGER_INFO[k.finger].color;
            return (
              <g
                key={k.id}
                className={`svg-key-group ${vState.pressed ? 'is-pressed' : ''}`}
                style={{
                  transform: vState.pressed ? 'translateY(3px)' : 'translateY(0px)',
                  transition: 'transform 120ms ease-out',
                }}
              >
                {/* Key base bevel */}
                <rect
                  x={k.x}
                  y={k.y + 3}
                  width={k.w}
                  height={k.h}
                  rx="8"
                  fill={fColor}
                  opacity={vState.active ? 0.9 : 0.45}
                />
                {/* Key cap face */}
                <rect
                  x={k.x}
                  y={k.y}
                  width={k.w}
                  height={k.h}
                  rx="8"
                  fill={
                    vState.wrong
                      ? '#ef4444'
                      : vState.active
                      ? fColor
                      : vState.anchorGlow
                      ? 'rgba(59, 130, 246, 0.16)'
                      : 'var(--surface-key)'
                  }
                  stroke={vState.active ? '#ffffff' : 'var(--border-subtle)'}
                  strokeWidth={vState.active ? 2 : 1.2}
                />

                {k.shiftLabel && (
                  <text
                    x={k.x + 9}
                    y={k.y + 14}
                    fontSize="10"
                    fontWeight="700"
                    fill={vState.active ? '#ffffff' : 'var(--text-muted)'}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {k.shiftLabel}
                  </text>
                )}

                <text
                  x={k.cx}
                  y={k.cy + (k.shiftLabel ? 6 : 4)}
                  textAnchor="middle"
                  fontSize={k.w > 70 ? '11.5' : '14'}
                  fontWeight="800"
                  fill={vState.active || vState.wrong ? '#ffffff' : 'var(--text-main)'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {k.id === ' ' ? (lang === 'es' ? 'Espacio' : 'Space') : k.label.toUpperCase()}
                </text>

                {/* Tactile F & J physical bump bar */}
                {k.bump && (
                  <rect
                    x={k.cx - 8}
                    y={k.y + k.h - 8}
                    width="16"
                    height="3"
                    rx="1.5"
                    fill={vState.active ? '#ffffff' : '#facc15'}
                  />
                )}

                {/* Expanding shockwave ring when pressed */}
                {vState.pressed && !paused && (
                  <circle
                    cx={k.cx}
                    cy={k.cy}
                    r="24"
                    fill="none"
                    stroke={vState.wrong ? '#ef4444' : '#ffffff'}
                    strokeWidth="2.5"
                    className="svg-press-ripple"
                  />
                )}
              </g>
            );
          })}

          {/* 2. Curved Reach Motion Trail Arrow (Step 2) */}
          {activeReachArrow && (
            <g className="reach-arrow-layer">
              <path
                d={activeReachArrow.path}
                fill="none"
                stroke="#facc15"
                strokeWidth="3.5"
                strokeDasharray="6 4"
                markerEnd="url(#reachArrowHead)"
              />
            </g>
          )}

          {/* 3. Translucent Animated Ergonomic Finger Pads Hovering Over Keys */}
          {(
            [
              'left-pinky',
              'left-ring',
              'left-middle',
              'left-index',
              'thumb',
              'right-index',
              'right-middle',
              'right-ring',
              'right-pinky',
            ] as FingerId[]
          ).map((fId) => {
            const tf = getFingerTransform(fId);
            const fMeta = FINGER_INFO[fId];
            const fLen = FINGER_LENGTH[fId];
            const isThumb = fId === 'thumb';

            return (
              <g
                key={fId}
                className="animated-finger-node"
                style={{
                  transform: `translate(${tf.x}px, ${tf.y}px) scale(${tf.pressing ? 0.91 : 1})`,
                }}
              >
                {/* Translucent finger silhouette extending downward toward palm */}
                {isThumb ? (
                  <g opacity={tf.active ? 0.9 : 0.42}>
                    <rect
                      x="-46"
                      y="2"
                      width="34"
                      height="20"
                      rx="10"
                      fill={fMeta.color}
                      stroke="#ffffff"
                      strokeWidth={tf.active ? 2 : 1}
                    />
                    <rect
                      x="12"
                      y="2"
                      width="34"
                      height="20"
                      rx="10"
                      fill={fMeta.color}
                      stroke="#ffffff"
                      strokeWidth={tf.active ? 2 : 1}
                    />
                  </g>
                ) : (
                  <g opacity={tf.active ? 0.92 : 0.36}>
                    <rect
                      x="-12"
                      y="-10"
                      width="24"
                      height={fLen + 18}
                      rx="12"
                      fill={fMeta.color}
                      fillOpacity="0.45"
                      stroke={tf.active ? '#ffffff' : fMeta.color}
                      strokeWidth={tf.active ? 2.4 : 1.5}
                    />
                    {/* Fingertip pad target dot */}
                    <circle
                      cx="0"
                      cy="2"
                      r={tf.active ? 7.5 : 5}
                      fill={tf.active ? '#ffffff' : fMeta.color}
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* 4. Floating Micro-Callout Pill over Active Beat Key (Step 2) */}
          {step === 1 && currentBeat.floatingBadge && activeBeatTargetKey && (
            <g
              transform={`translate(${activeBeatTargetKey.cx}, ${Math.max(
                18,
                activeBeatTargetKey.y - 14
              )})`}
            >
              <rect
                x="-44"
                y="-15"
                width="88"
                height="24"
                rx="12"
                fill="#0f172a"
                stroke="#facc15"
                strokeWidth="2"
              />
              <text
                y="1"
                textAnchor="middle"
                fill="#fef08a"
                fontSize="11.5"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {currentBeat.floatingBadge}
              </text>
            </g>
          )}
        </svg>
      </div>
    </section>
  );
};
