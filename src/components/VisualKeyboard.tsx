import React from 'react';
import { FingerId, KeyboardLayoutId, Language } from '../types';
import { FINGER_INFO, KEYBOARD_LAYOUTS, resolveCharToKeys } from '../data/keyboards';
import { useTranslations } from '../i18n';

interface VisualKeyboardProps {
  layoutId: KeyboardLayoutId;
  lang: Language;
  expectedChar: string;
  wrongKeyPressed: string | null;
  showKeyboard: boolean;
  showHands: boolean;
}

const LEFT_FINGERS: { id: FingerId; x: number; y: number; h: number }[] = [
  { id: 'left-pinky', x: 18, y: 38, h: 42 },
  { id: 'left-ring', x: 40, y: 22, h: 56 },
  { id: 'left-middle', x: 62, y: 14, h: 64 },
  { id: 'left-index', x: 84, y: 24, h: 54 },
];

const RIGHT_FINGERS: { id: FingerId; x: number; y: number; h: number }[] = [
  { id: 'right-index', x: 46, y: 24, h: 54 },
  { id: 'right-middle', x: 68, y: 14, h: 64 },
  { id: 'right-ring', x: 90, y: 22, h: 56 },
  { id: 'right-pinky', x: 112, y: 38, h: 42 },
];

export const VisualKeyboard: React.FC<VisualKeyboardProps> = ({
  layoutId,
  lang,
  expectedChar,
  wrongKeyPressed,
  showKeyboard,
  showHands,
}) => {
  if (!showKeyboard && !showHands) return null;

  const t = useTranslations(lang);
  const layout = KEYBOARD_LAYOUTS[layoutId];
  const guidance = resolveCharToKeys(expectedChar, layoutId);
  const activeFingerInfo = FINGER_INFO[guidance.primaryFinger];

  return (
    <div className="guidance-deck">
      {/* Finger Instruction Strip */}
      <div className="finger-callout-bar">
        <div className="finger-callout-pill">
          <span
            className="finger-swatch"
            style={{ backgroundColor: activeFingerInfo.color }}
          />
          <span>
            {t.kb_target_finger}{' '}
            <strong>{activeFingerInfo.name[lang]}</strong>
          </span>
        </div>

        <div className="kb-active-dist-tag">
          {layoutId === 'es-latam'
            ? t.kb_layout_short_latam
            : layoutId === 'es-spain'
            ? t.kb_layout_short_spain
            : t.kb_layout_short_us}
        </div>

        {guidance.hint && (
          <div className="accent-combo-hint">
            💡 {t.kb_combo_hint} <kbd>{guidance.hint}</kbd>
          </div>
        )}
      </div>

      <div className="keyboard-and-hands-row">
        {/* Left Hand SVG */}
        {showHands && (
          <div className="hand-card" aria-hidden="true">
            <svg viewBox="0 0 140 135" className="hand-svg">
              <rect
                x="18"
                y="68"
                width="88"
                height="52"
                rx="22"
                fill="var(--surface-elevated)"
                stroke="var(--border-subtle)"
                strokeWidth="2"
              />
              {LEFT_FINGERS.map((f) => {
                const isPrimary = guidance.primaryFinger === f.id;
                const isSecondary = guidance.secondaryFinger === f.id;
                const active = isPrimary || isSecondary;
                const fColor = FINGER_INFO[f.id].color;
                return (
                  <g key={f.id}>
                    <rect
                      x={f.x}
                      y={f.y}
                      width="16"
                      height={f.h}
                      rx="8"
                      fill={active ? fColor : 'var(--surface-key)'}
                      stroke={fColor}
                      strokeWidth={active ? '3' : '1.6'}
                      opacity={active ? 1 : 0.65}
                    />
                    {active && <circle cx={f.x + 8} cy={f.y + 10} r="3.5" fill="#ffffff" />}
                  </g>
                );
              })}
              <g transform="rotate(32 108 88)">
                <rect
                  x="100"
                  y="68"
                  width="17"
                  height="38"
                  rx="8.5"
                  fill={guidance.primaryFinger === 'thumb' ? FINGER_INFO.thumb.color : 'var(--surface-key)'}
                  stroke={FINGER_INFO.thumb.color}
                  strokeWidth={guidance.primaryFinger === 'thumb' ? '3' : '1.6'}
                />
              </g>
              <text x="62" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontWeight="700">
                {t.kb_hand_left}
              </text>
            </svg>
          </div>
        )}

        {/* Interactive Keyboard */}
        {showKeyboard && (
          <div className="visual-keyboard" aria-hidden="true">
            {layout.rows.map((row, rIdx) => (
              <div key={rIdx} className="kb-row">
                {row.map((k) => {
                  const isTarget = guidance.keyIds.includes(k.id);
                  const isWrong =
                    wrongKeyPressed !== null &&
                    (k.label.toLowerCase() === wrongKeyPressed.toLowerCase() ||
                      k.id === wrongKeyPressed.toLowerCase());
                  const fingerMeta = FINGER_INFO[k.finger];

                  return (
                    <div
                      key={k.id}
                      className={`kb-key ${isTarget ? 'kb-key-target' : ''} ${
                        isWrong ? 'kb-key-wrong' : ''
                      } ${k.isHomeKey ? 'kb-key-home' : ''}`}
                      style={{
                        flex: k.width ?? 1,
                        borderBottomColor: fingerMeta.color,
                        backgroundColor: isTarget ? fingerMeta.color : undefined,
                      }}
                    >
                      {k.shiftLabel && <span className="kb-shift-label">{k.shiftLabel}</span>}
                      <span className="kb-main-label">
                        {k.id === ' ' ? t.kb_space_label : k.label}
                      </span>
                      {k.bump && <span className="kb-tactile-bump" />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Right Hand SVG */}
        {showHands && (
          <div className="hand-card" aria-hidden="true">
            <svg viewBox="0 0 140 135" className="hand-svg">
              <rect
                x="34"
                y="68"
                width="88"
                height="52"
                rx="22"
                fill="var(--surface-elevated)"
                stroke="var(--border-subtle)"
                strokeWidth="2"
              />
              <g transform="rotate(-32 32 88)">
                <rect
                  x="23"
                  y="68"
                  width="17"
                  height="38"
                  rx="8.5"
                  fill={guidance.primaryFinger === 'thumb' ? FINGER_INFO.thumb.color : 'var(--surface-key)'}
                  stroke={FINGER_INFO.thumb.color}
                  strokeWidth={guidance.primaryFinger === 'thumb' ? '3' : '1.6'}
                />
              </g>
              {RIGHT_FINGERS.map((f) => {
                const isPrimary = guidance.primaryFinger === f.id;
                const isSecondary = guidance.secondaryFinger === f.id;
                const active = isPrimary || isSecondary;
                const fColor = FINGER_INFO[f.id].color;
                return (
                  <g key={f.id}>
                    <rect
                      x={f.x}
                      y={f.y}
                      width="16"
                      height={f.h}
                      rx="8"
                      fill={active ? fColor : 'var(--surface-key)'}
                      stroke={fColor}
                      strokeWidth={active ? '3' : '1.6'}
                      opacity={active ? 1 : 0.65}
                    />
                    {active && <circle cx={f.x + 8} cy={f.y + 10} r="3.5" fill="#ffffff" />}
                  </g>
                );
              })}
              <text x="78" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)" fontWeight="700">
                {t.kb_hand_right}
              </text>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
