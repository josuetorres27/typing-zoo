import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FingerId, KeyboardLayoutId, KeyDef, Language, SoundProfile } from '../types';
import { FINGER_INFO, KEYBOARD_LAYOUTS } from '../data/keyboards';
import { soundEngine } from '../utils/sound';
import { AnimalAvatarSvg } from './AnimalSprite';
import { ArrowLeft, ArrowRight, Check, Pause, Play } from 'lucide-react';

interface OnboardingPrologueProps {
  lang: Language;
  keyboardLayout: KeyboardLayoutId;
  soundProfile: SoundProfile;
  onChangeKeyboardLayout: (layout: KeyboardLayoutId) => void;
  onFinishOnboarding: () => void;
  onBackToTitle: () => void;
}

interface PositionedKey extends KeyDef {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

/**
 * Pre-Map Step-by-Step Visual Onboarding Prologue!
 * Explains EVERYTHING the player needs to understand via 4 interactive animated mini-scenes
 * BEFORE they enter any level — with minimal micro-captions and zero walls of text:
 *  - Scene 0: Choose your physical keyboard & watch Ñ / ; / ´ morph live
 *  - Scene 1: Step-by-step interactive finger placement (F&J bumps -> D&K -> S&L -> A&Ñ/; -> Space + Eyes Up!)
 *  - Scene 2: Animated Snap-Back Magnet & Opposite-Hand Shift (+ Dead-Key ´ for Spanish KB)
 *  - Scene 3: Animated Zoo Progression (Accuracy Gate -> Beat Countdown Timer -> Unlock Biome Animals!)
 */
export const OnboardingPrologue: React.FC<OnboardingPrologueProps> = ({
  lang,
  keyboardLayout,
  soundProfile,
  onChangeKeyboardLayout,
  onFinishOnboarding,
  onBackToTitle,
}) => {
  const [scene, setScene] = useState<0 | 1 | 2 | 3>(0);
  // Scene 1 has 5 interactive finger-placement substeps:
  // 0: F & J bumps, 1: D & K, 2: S & L, 3: A & Ñ/;, 4: Space + Eyes on Screen!
  const [handSubstep, setHandSubstep] = useState<number>(0);
  const [pressedInSubstep, setPressedInSubstep] = useState<string[]>([]);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const isSpanishKb = keyboardLayout === 'es-latam' || keyboardLayout === 'es-spain';
  const rightPinkyKey = isSpanishKb ? 'ñ' : ';';

  // Gentle animation ticker for Scene 0, Scene 2, and Scene 3 visual loops
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => {
      setTick((v) => (v + 1) % 12);
    }, 650);
    return () => window.clearInterval(t);
  }, [paused]);

  // Reset finger calibration when keyboard layout changes
  useEffect(() => {
    setHandSubstep(0);
    setPressedInSubstep([]);
  }, [keyboardLayout]);

  useEffect(() => {
    if (scene === 1) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [scene, handSubstep]);

  // Substep definitions for Scene 1 ("Place Your Fingers Step by Step")
  const placementSubsteps = useMemo(
    () => [
      {
        keys: ['f', 'j'],
        fingers: ['left-index', 'right-index'] as FingerId[],
        caption:
          lang === 'es'
            ? 'Paso 1/5: Siente las rayitas en F y J → púlsalas'
            : 'Step 1/5: Feel the bumps on F & J → press both',
      },
      {
        keys: ['d', 'k'],
        fingers: ['left-middle', 'right-middle'] as FingerId[],
        caption:
          lang === 'es'
            ? 'Paso 2/5: Apoya dedos medios en D y K → púlsalas'
            : 'Step 2/5: Rest middle fingers on D & K → press both',
      },
      {
        keys: ['s', 'l'],
        fingers: ['left-ring', 'right-ring'] as FingerId[],
        caption:
          lang === 'es'
            ? 'Paso 3/5: Apoya anulares en S y L → púlsalas'
            : 'Step 3/5: Rest ring fingers on S & L → press both',
      },
      {
        keys: ['a', rightPinkyKey],
        fingers: ['left-pinky', 'right-pinky'] as FingerId[],
        caption:
          lang === 'es'
            ? `Paso 4/5: Apoya meñiques en A y ${rightPinkyKey.toUpperCase()} → púlsalas`
            : `Step 4/5: Rest pinkies on A & ${rightPinkyKey.toUpperCase()} → press both`,
      },
      {
        keys: [' '],
        fingers: ['thumb'] as FingerId[],
        caption:
          lang === 'es'
            ? 'Paso 5/5: Pulgares en Espacio + ¡Ojos siempre en pantalla!'
            : 'Step 5/5: Thumbs on Space + Eyes strictly on screen!',
      },
    ],
    [lang, rightPinkyKey]
  );

  // Full positioned keyboard for Scene 0 & Scene 1
  const { positionedKeys, keyMap } = useMemo(() => {
    const layout = KEYBOARD_LAYOUTS[keyboardLayout];
    const unitW = 54;
    const gapX = 6;
    const keyH = 46;
    const gapY = 7;
    const startY = 22;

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

  const lockedHomeKeys = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < handSubstep && i < placementSubsteps.length; i++) {
      placementSubsteps[i].keys.forEach((k) => set.add(k));
    }
    pressedInSubstep.forEach((k) => set.add(k));
    return set;
  }, [handSubstep, placementSubsteps, pressedInSubstep]);

  const handleCalibrationInput = (val: string) => {
    if (!val || scene !== 1 || handSubstep >= placementSubsteps.length) return;
    const ch = val[val.length - 1].toLowerCase();
    const activeSpec = placementSubsteps[handSubstep];

    if (activeSpec.keys.includes(ch) && !pressedInSubstep.includes(ch)) {
      soundEngine.playKey(soundProfile, ch === ' ');
      const nextPressed = [...pressedInSubstep, ch];
      if (nextPressed.length >= activeSpec.keys.length) {
        setPressedInSubstep([]);
        if (handSubstep + 1 >= placementSubsteps.length) {
          soundEngine.playComplete(soundProfile, 3);
          setHandSubstep(placementSubsteps.length);
        } else {
          setHandSubstep((s) => s + 1);
        }
      } else {
        setPressedInSubstep(nextPressed);
      }
    } else if (!activeSpec.keys.includes(ch)) {
      soundEngine.playError(soundProfile);
    }
  };

  const sceneTitles =
    lang === 'es'
      ? ['① Tu Teclado', '② Tus 10 Dedos', '③ Movimientos', '④ Reglas del Zoo']
      : ['① Your Keyboard', '② Place 10 Fingers', '③ Finger Rules', '④ Zoo Rules'];

  return (
    <section
      className="prologue-deck-card"
      tabIndex={-1}
      id="prologue-root"
      onClick={() => scene === 1 && inputRef.current?.focus()}
    >
      {/* Top Progress Bar & Navigation */}
      <div className="prologue-topbar" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="btn-ghost-back" onClick={onBackToTitle}>
          <ArrowLeft size={16} />
          {lang === 'es' ? 'Inicio' : 'Title'}
        </button>

        <div className="prologue-step-tabs" role="tablist">
          {([0, 1, 2, 3] as const).map((idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={scene === idx}
              className={`visual-step-pill ${scene === idx ? 'active' : ''} ${
                scene > idx ? 'completed' : ''
              }`}
              onClick={() => setScene(idx)}
            >
              {sceneTitles[idx]}
            </button>
          ))}
        </div>

        <div className="prologue-right-btns">
          <button
            type="button"
            className="util-icon-btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play' : 'Pause'}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>

          <button type="button" className="btn-ghost-back" onClick={onFinishOnboarding}>
            {lang === 'es' ? 'Saltar al Mapa →' : 'Skip to Map →'}
          </button>
        </div>
      </div>

      {/* ==================== SCENE 0: CHOOSE KEYBOARD DISTRIBUTION (ANIMATED MORPH) ==================== */}
      {scene === 0 && (
        <div className="prologue-scene-body">
          <h2 className="prologue-visual-heading">
            {lang === 'es'
              ? 'Elige tu teclado real (mira las teclas resaltadas)'
              : 'Pick your physical keyboard (watch the highlighted keys)'}
          </h2>

          <div className="prologue-kb-cards-row">
            {(
              [
                {
                  id: 'es-latam',
                  title: 'Español · Latinoamérica',
                  badge: 'Ñ + ´ junto a P',
                  subEn: 'Ñ next to L · Accent (´) right of P',
                },
                {
                  id: 'es-spain',
                  title: 'Español · España',
                  badge: 'Ñ + ´ junto a Ñ',
                  subEn: 'Ñ next to L · Accent (´) right of Ñ',
                },
                {
                  id: 'en-us',
                  title: 'English · US QWERTY',
                  badge: "; + ' junto a L",
                  subEn: "Semicolon (;) & (') next to L",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`prologue-kb-choice ${keyboardLayout === opt.id ? 'selected' : ''}`}
                onClick={() => onChangeKeyboardLayout(opt.id)}
              >
                <span className="pkb-title">{opt.title}</span>
                <span className="pkb-badge">{lang === 'es' ? opt.badge : opt.subEn}</span>
              </button>
            ))}
          </div>

          <div className="anim-svg-stage-wrap">
            <svg viewBox="0 0 920 295" className="anim-keyboard-svg">
              {positionedKeys.map((k) => {
                const isSpecialSpot =
                  k.id === 'ñ' || k.id === ';' || k.id === 'dead-acute' || k.id === "'";
                const pulseOn = isSpecialSpot && tick % 2 === 0;
                return (
                  <g key={k.id}>
                    <rect
                      x={k.x}
                      y={k.y}
                      width={k.w}
                      height={k.h}
                      rx="8"
                      fill={isSpecialSpot ? '#e08a3c' : k.isHomeKey ? 'rgba(59,130,196,0.18)' : 'var(--surface-key)'}
                      stroke={isSpecialSpot ? '#ffffff' : 'var(--border-subtle)'}
                      strokeWidth={isSpecialSpot ? 2.5 : 1.2}
                    />
                    <text
                      x={k.cx}
                      y={k.cy + 5}
                      textAnchor="middle"
                      fontSize={k.w > 70 ? '11' : '14'}
                      fontWeight="800"
                      fill={isSpecialSpot ? '#2b2b2b' : 'var(--text-main)'}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {k.id === ' ' ? (lang === 'es' ? 'Espacio' : 'Space') : k.label.toUpperCase()}
                    </text>
                    {pulseOn && !paused && (
                      <circle
                        cx={k.cx}
                        cy={k.cy}
                        r="26"
                        fill="none"
                        stroke="#f4c430"
                        strokeWidth="3"
                        className="svg-press-ripple"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* ==================== SCENE 1: STEP-BY-STEP 10-FINGER PLACEMENT ==================== */}
      {scene === 1 && (
        <div className="prologue-scene-body">
          <input
            ref={inputRef}
            type="text"
            className="hidden-typing-input"
            value=""
            autoFocus
            autoComplete="off"
            onChange={(e) => handleCalibrationInput(e.target.value)}
          />

          <div className="hand-calibration-header">
            <h2 className="prologue-visual-heading">
              {handSubstep < placementSubsteps.length
                ? placementSubsteps[handSubstep].caption
                : lang === 'es'
                ? '🎉 ¡10 dedos listos en posición!'
                : '🎉 All 10 fingers locked in position!'}
            </h2>

            {handSubstep < placementSubsteps.length ? (
              <div className="stagger-warmup-bubbles">
                {placementSubsteps[handSubstep].keys.map((kChar) => {
                  const done = pressedInSubstep.includes(kChar);
                  return (
                    <kbd key={kChar} className={`tap-bubble ${done ? 'done' : 'current'}`}>
                      {done ? <Check size={16} strokeWidth={3} /> : kChar === ' ' ? '␣' : kChar.toUpperCase()}
                    </kbd>
                  );
                })}
                <button
                  type="button"
                  className="mini-step-skip-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPressedInSubstep([]);
                    setHandSubstep((s) => Math.min(placementSubsteps.length, s + 1));
                  }}
                >
                  {lang === 'es' ? 'Siguiente dedo →' : 'Next finger →'}
                </button>
              </div>
            ) : (
              <span className="all-calibrated-pill">
                <Check size={16} /> A S D F • ␣ • J K L {rightPinkyKey.toUpperCase()}
              </span>
            )}
          </div>

          <div className="anim-svg-stage-wrap">
            <svg viewBox="0 0 920 335" className="anim-keyboard-svg">
              {/* Eyes-On-Screen Badge during Substep 4 (Thumbs + Eyes Up) */}
              {handSubstep >= 4 && (
                <g transform="translate(460, 14)">
                  <rect x="-135" y="-12" width="270" height="24" rx="12" fill="#2b2b2b" stroke="#5cb85c" strokeWidth="2" />
                  <text y="4" textAnchor="middle" fill="#4ade80" fontSize="11.5" fontWeight="800">
                    {lang === 'es' ? '👀 MIRA A LA PANTALLA · NUNCA AL TECLADO' : '👀 EYES ON SCREEN · NEVER LOOK DOWN'}
                  </text>
                </g>
              )}

              {positionedKeys.map((k) => {
                const isLocked = lockedHomeKeys.has(k.id);
                const activeSpec = placementSubsteps[handSubstep];
                const isCurrentTarget = Boolean(activeSpec && activeSpec.keys.includes(k.id));
                const fColor = FINGER_INFO[k.finger].color;

                return (
                  <g key={k.id}>
                    <rect
                      x={k.x}
                      y={k.y + 16}
                      width={k.w}
                      height={k.h}
                      rx="8"
                      fill={
                        isLocked
                          ? '#5cb85c'
                          : isCurrentTarget
                          ? fColor
                          : 'var(--surface-key)'
                      }
                      stroke={isCurrentTarget || isLocked ? '#ffffff' : 'var(--border-subtle)'}
                      strokeWidth={isCurrentTarget ? 2.6 : 1.2}
                    />
                    <text
                      x={k.cx}
                      y={k.cy + 21}
                      textAnchor="middle"
                      fontSize={k.w > 70 ? '11.5' : '14'}
                      fontWeight="800"
                      fill={isCurrentTarget || isLocked ? '#ffffff' : 'var(--text-main)'}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {k.id === ' ' ? (lang === 'es' ? 'Espacio' : 'Space') : k.label.toUpperCase()}
                    </text>

                    {/* Highlight physical bumps on F and J */}
                    {k.bump && (
                      <rect
                        x={k.cx - 9}
                        y={k.y + k.h + 7}
                        width="18"
                        height="3.5"
                        rx="1.8"
                        fill="#fef08a"
                      />
                    )}

                    {isCurrentTarget && !paused && (
                      <circle
                        cx={k.cx}
                        cy={k.cy + 16}
                        r="26"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        className="svg-press-ripple"
                      />
                    )}
                  </g>
                );
              })}

              {/* Animated Fingers Dropping In One Pair at a Time! */}
              {(
                [
                  { id: 'left-index', keyId: 'f', stepReq: 0, len: 54 },
                  { id: 'right-index', keyId: 'j', stepReq: 0, len: 54 },
                  { id: 'left-middle', keyId: 'd', stepReq: 1, len: 64 },
                  { id: 'right-middle', keyId: 'k', stepReq: 1, len: 64 },
                  { id: 'left-ring', keyId: 's', stepReq: 2, len: 56 },
                  { id: 'right-ring', keyId: 'l', stepReq: 2, len: 56 },
                  { id: 'left-pinky', keyId: 'a', stepReq: 3, len: 44 },
                  { id: 'right-pinky', keyId: rightPinkyKey, stepReq: 3, len: 44 },
                ] as const
              ).map((f) => {
                const targetK = keyMap[f.keyId];
                if (!targetK) return null;
                const visible = handSubstep >= f.stepReq;
                const isActiveStep = handSubstep === f.stepReq;
                const fColor = FINGER_INFO[f.id].color;
                return (
                  <g
                    key={f.id}
                    className="animated-finger-node"
                    style={{
                      transform: `translate(${targetK.cx}px, ${
                        visible ? targetK.cy + 18 : targetK.cy + 65
                      }px)`,
                      opacity: visible ? 0.92 : 0,
                    }}
                  >
                    <rect
                      x="-12"
                      y="-10"
                      width="24"
                      height={f.len + 14}
                      rx="12"
                      fill={fColor}
                      fillOpacity="0.52"
                      stroke={isActiveStep ? '#ffffff' : fColor}
                      strokeWidth={isActiveStep ? 2.5 : 1.6}
                    />
                    <circle cx="0" cy="2" r="6.5" fill="#ffffff" />
                  </g>
                );
              })}

              {/* Thumbs landing on Space at Step 4 */}
              {keyMap[' '] && (
                <g
                  className="animated-finger-node"
                  style={{
                    transform: `translate(${keyMap[' '].cx}px, ${
                      handSubstep >= 4 ? keyMap[' '].cy + 18 : keyMap[' '].cy + 55
                    }px)`,
                    opacity: handSubstep >= 4 ? 0.92 : 0,
                  }}
                >
                  <rect x="-46" y="0" width="34" height="20" rx="10" fill="#94a3b8" stroke="#ffffff" strokeWidth="2" />
                  <rect x="12" y="0" width="34" height="20" rx="10" fill="#94a3b8" stroke="#ffffff" strokeWidth="2" />
                </g>
              )}
            </svg>
          </div>
        </div>
      )}

      {/* ==================== SCENE 2: ANIMATED FINGER RULES (SNAP-BACK + SHIFT + ACCENT) ==================== */}
      {scene === 2 && (
        <div className="prologue-scene-body">
          <h2 className="prologue-visual-heading">
            {lang === 'es'
              ? '3 movimientos clave (mira las animaciones)'
              : '3 golden finger rules (watch the animations)'}
          </h2>

          <div className="mini-animations-grid-3">
            {/* Mini-Anim 1: Snap-Back Magnet to Home Row */}
            <div className="mini-anim-card">
              <span className="mini-anim-tag">
                🧲 {lang === 'es' ? 'Estira y Vuelve a Base' : 'Reach & Snap Back'}
              </span>
              <svg viewBox="0 0 240 165" className="mini-anim-svg">
                {/* Top key R */}
                <rect x="92" y="18" width="56" height="46" rx="9" fill={tick % 2 === 1 ? '#5cb85c' : 'var(--surface-key)'} stroke="#5cb85c" strokeWidth="2.5" />
                <text x="120" y="47" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                  R
                </text>
                {/* Home key F• */}
                <rect x="92" y="96" width="56" height="46" rx="9" fill="rgba(92,184,92,0.22)" stroke="#f4c430" strokeWidth="2.5" />
                <text x="120" y="124" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                  F•
                </text>
                <path d="M 80 118 Q 62 78 82 42" fill="none" stroke="#f4c430" strokeWidth="2.5" strokeDasharray="5 4" />
                <path d="M 160 42 Q 178 78 158 118" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 4" />
                {/* Animated Finger */}
                <g
                  className="animated-finger-node"
                  style={{
                    transform: `translate(120px, ${tick % 2 === 1 ? 42 : 118}px)`,
                  }}
                >
                  <rect x="-12" y="-8" width="24" height="48" rx="12" fill="#5cb85c" fillOpacity="0.65" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="0" cy="2" r="5.5" fill="#ffffff" />
                </g>
              </svg>
            </div>

            {/* Mini-Anim 2: Opposite-Hand Shift */}
            <div className="mini-anim-card">
              <span className="mini-anim-tag">
                ⇧ {lang === 'es' ? 'Shift de Mano Contraria' : 'Opposite-Hand Shift'}
              </span>
              <svg viewBox="0 0 240 165" className="mini-anim-svg">
                {/* Left side */}
                <rect
                  x="22"
                  y="32"
                  width="54"
                  height="44"
                  rx="8"
                  fill={tick % 2 === 0 ? '#f43f5e' : 'var(--surface-key)'}
                  stroke="#f43f5e"
                  strokeWidth="2"
                />
                <text x="49" y="60" textAnchor="middle" fontSize="17" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                  A
                </text>

                <rect
                  x="16"
                  y="96"
                  width="74"
                  height="42"
                  rx="8"
                  fill={tick % 2 === 1 ? '#3b82f6' : 'var(--surface-key)'}
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
                <text x="53" y="122" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                  ⇧ IZQ
                </text>

                {/* Right side */}
                <rect
                  x="164"
                  y="32"
                  width="54"
                  height="44"
                  rx="8"
                  fill={tick % 2 === 1 ? '#06b6d4' : 'var(--surface-key)'}
                  stroke="#06b6d4"
                  strokeWidth="2"
                />
                <text x="191" y="60" textAnchor="middle" fontSize="17" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                  M
                </text>

                <rect
                  x="150"
                  y="96"
                  width="74"
                  height="42"
                  rx="8"
                  fill={tick % 2 === 0 ? '#ec4899' : 'var(--surface-key)'}
                  stroke="#ec4899"
                  strokeWidth="2"
                />
                <text x="187" y="122" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                  DER ⇧
                </text>

                {/* Diagonal cross chord line */}
                {tick % 2 === 0 ? (
                  <line x1="65" y1="62" x2="165" y2="108" stroke="#f4c430" strokeWidth="3" strokeDasharray="5 4" />
                ) : (
                  <line x1="175" y1="62" x2="75" y2="108" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 4" />
                )}
              </svg>
            </div>

            {/* Mini-Anim 3: Dead-Key Tilde (ES) OR Punctuation Flow (EN-US) */}
            <div className="mini-anim-card">
              <span className="mini-anim-tag">
                {isSpanishKb
                  ? lang === 'es'
                    ? '´ ① Toca Tilde → ② Vocal'
                    : '´ ① Tap Accent → ② Vowel'
                  : lang === 'es'
                  ? '👀 Mira una palabra adelante'
                  : '👀 Read One Word Ahead'}
              </span>
              <svg viewBox="0 0 240 165" className="mini-anim-svg">
                {isSpanishKb ? (
                  <>
                    <rect
                      x="30"
                      y="48"
                      width="56"
                      height="50"
                      rx="9"
                      fill={tick % 3 === 0 ? '#ec4899' : 'var(--surface-key)'}
                      stroke="#ec4899"
                      strokeWidth="2.2"
                    />
                    <text x="58" y="80" textAnchor="middle" fontSize="22" fontWeight="800" fill="var(--text-main)">
                      ´
                    </text>
                    <text x="58" y="36" textAnchor="middle" fontSize="11" fontWeight="800" fill="#f4c430">
                      ①
                    </text>

                    <text x="108" y="78" textAnchor="middle" fontSize="18" fill="var(--text-muted)">
                      +
                    </text>

                    <rect
                      x="130"
                      y="48"
                      width="56"
                      height="50"
                      rx="9"
                      fill={tick % 3 === 1 ? '#5cb85c' : 'var(--surface-key)'}
                      stroke="#5cb85c"
                      strokeWidth="2.2"
                    />
                    <text x="158" y="79" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                      {tick % 3 === 2 ? 'Á' : 'A'}
                    </text>
                    <text x="158" y="36" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4ade80">
                      {tick % 3 === 2 ? '✓ Á!' : '②'}
                    </text>
                  </>
                ) : (
                  <>
                    <rect x="20" y="55" width="200" height="52" rx="10" fill="var(--surface-key)" stroke="var(--border-subtle)" strokeWidth="2" />
                    <text x="42" y="87" fontSize="17" fontWeight="800" fill="#4ade80" fontFamily="JetBrains Mono, monospace">
                      fast
                    </text>
                    <text x="98" y="87" fontSize="17" fontWeight="800" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace">
                      flow
                    </text>
                    <circle
                      cx={tick % 2 === 0 ? 118 : 168}
                      cy="42"
                      r="12"
                      fill="#38bdf8"
                    />
                    <text x={tick % 2 === 0 ? 118 : 168} y="46" textAnchor="middle" fontSize="12">
                      👀
                    </text>
                  </>
                )}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SCENE 3: ANIMATED ZOO GAME PROGRESSION ==================== */}
      {scene === 3 && (
        <div className="prologue-scene-body">
          <h2 className="prologue-visual-heading">
            {lang === 'es'
              ? 'Supera niveles, vence al reloj y rescata animales'
              : 'Clear texts, beat countdown clocks & unlock Zoo animals'}
          </h2>

          <div className="mini-animations-grid-3">
            {/* Card 1: Clear Text Accuracy */}
            <div className="mini-anim-card">
              <span className="mini-anim-tag">
                🎯 {lang === 'es' ? 'Nodos Azules: Precisión' : 'Blue Stages: Accuracy'}
              </span>
              <svg viewBox="0 0 240 155" className="mini-anim-svg">
                <circle cx="62" cy="78" r="22" fill="#5cb85c" stroke="#ffffff" strokeWidth="3" />
                <line x1="84" y1="78" x2="156" y2="78" stroke="#fef08a" strokeWidth="10" strokeLinecap="round" />
                <circle cx="178" cy="78" r="22" fill={tick % 2 === 0 ? '#0ea5e9' : '#5cb85c'} stroke="#ffffff" strokeWidth="3" />
                <text x="120" y="42" textAnchor="middle" fill="#4ade80" fontSize="14" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  ≥ 90% ✓
                </text>
                <text x="178" y="122" textAnchor="middle" fontSize="13">
                  ⭐⭐⭐
                </text>
              </svg>
            </div>

            {/* Card 2: Beat the Countdown Timer */}
            <div className="mini-anim-card">
              <span className="mini-anim-tag">
                ⏱️ {lang === 'es' ? 'Nodos Ámbar/Jefe: Reloj' : 'Timer & Boss: Beat 00:00'}
              </span>
              <svg viewBox="0 0 240 155" className="mini-anim-svg">
                <rect x="48" y="34" width="144" height="58" rx="12" fill="#2b2b2b" stroke="#e08a3c" strokeWidth="3" />
                <text x="120" y="71" textAnchor="middle" fill="#fbbf24" fontSize="24" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                  00:{String(Math.max(4, 15 - (tick % 9))).padStart(2, '0')}
                </text>
                <rect x="48" y="108" width="144" height="12" rx="6" fill="var(--surface-key)" />
                <rect
                  x="48"
                  y="108"
                  width={36 + (tick % 5) * 27}
                  height="12"
                  rx="6"
                  fill="#5cb85c"
                />
              </svg>
            </div>

            {/* Card 3: Complete Habitat -> Unlock Animal */}
            <div className="mini-anim-card">
              <span className="mini-anim-tag">
                🐾 {lang === 'es' ? 'Completa Mundo = Animal' : 'Clear World = New Animal'}
              </span>
              <div className="zoo-unlock-preview-box">
                <AnimalAvatarSvg
                  animal={
                    (['turtle', 'toucan', 'kangaroo', 'lion', 'owl', 'zebra', 'crocodile', 'bear', 'hippo'] as const)[
                      tick % 9
                    ]
                  }
                  size={74}
                />
                <span className="unlock-pop-pill">
                  {lang === 'es' ? '9 mundos, 9 animales' : '9 worlds, 9 animals'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Step Navigation Bar */}
      <div className="prologue-footer-bar" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="btn-dark-secondary"
          disabled={scene === 0}
          onClick={() => setScene((s) => Math.max(0, s - 1) as 0 | 1 | 2 | 3)}
        >
          <ArrowLeft size={16} />
          {lang === 'es' ? 'Anterior' : 'Back'}
        </button>

        {scene < 3 ? (
          <button
            type="button"
            className="chunky-next-btn"
            onClick={() => setScene((s) => Math.min(3, s + 1) as 0 | 1 | 2 | 3)}
          >
            {lang === 'es' ? 'Siguiente paso' : 'Next step'}
            <ArrowRight size={18} />
          </button>
        ) : (
          <button type="button" className="chunky-go-btn" onClick={onFinishOnboarding}>
            {lang === 'es' ? '¡Entrar al Mapa del Zoo!' : 'Enter the Zoo Map!'}
            <ArrowRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
};
