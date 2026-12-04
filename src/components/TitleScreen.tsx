import React, { useCallback, useEffect, useState } from 'react';
import { AnimalId, KeyboardLayoutId, Language, SoundProfile } from '../types';
import { ANIMALS } from '../data/animals';
import { soundEngine } from '../utils/sound';
import { LanguageSwitch } from './LanguageSwitch';
import { AnimalMapGraphic } from './AnimalSprite';
import { Scenery } from './PixelArt';
import { ArrowRight, Keyboard, Moon, Play, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';

interface TitleScreenProps {
  lang: Language;
  keyboardLayout: KeyboardLayoutId;
  selectedAnimal: AnimalId;
  soundProfile: SoundProfile;
  hasStartedBefore: boolean;
  clearedCount: number;
  totalStages: number;
  bestWpm: number;
  theme: 'midnight' | 'light';
  onStartGame: () => void;
  onOpenOnboarding: () => void;
  onQuickPractice: () => void;
  onChangeLang: (lang: Language) => void;
  onChangeKeyboardLayout: (layout: KeyboardLayoutId) => void;
  onToggleSound: () => void;
  onToggleTheme: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  lang,
  keyboardLayout,
  selectedAnimal,
  soundProfile,
  hasStartedBefore,
  clearedCount,
  totalStages,
  bestWpm,
  theme,
  onStartGame,
  onOpenOnboarding,
  onQuickPractice,
  onChangeLang,
  onChangeKeyboardLayout,
  onToggleSound,
  onToggleTheme,
}) => {
  const [isJumping, setIsJumping] = useState(false);
  const [jumpCount, setJumpCount] = useState(0);

  const rightPinkyLabel = keyboardLayout === 'en-us' ? ';' : 'Ñ';
  const activeCompanion = ANIMALS.find((a) => a.id === selectedAnimal) ?? ANIMALS[0];

  const triggerDinoJump = useCallback(() => {
    if (isJumping) return;
    setIsJumping(true);
    setJumpCount((c) => c + 1);
    soundEngine.playKey(soundProfile === 'off' ? 'off' : 'retro', false);
    window.setTimeout(() => {
      setIsJumping(false);
    }, 520);
  }, [isJumping, soundProfile]);

  // Enter starts game; Space makes the pixel animal jump on the horizon just like Chrome Dino!
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'SELECT' || tag === 'INPUT') return;

      if (e.key === 'Enter' && tag !== 'BUTTON') {
        e.preventDefault();
        onStartGame();
      } else if (e.key === ' ' && tag !== 'BUTTON') {
        e.preventDefault();
        triggerDinoJump();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onStartGame, triggerDinoJump]);

  const hiScoreDisplay = String(Math.max(bestWpm, jumpCount)).padStart(5, '0');

  return (
    <section
      className="dino-title-screen"
      tabIndex={-1}
      id="title-screen-root"
      aria-labelledby="dino-stacked-logo"
    >
      {/* Top Bar: Chrome-Dino "HI 00000" Score Readout + Minimalist Controls */}
      <div className="dino-topbar">
        <div className="dino-hi-readout" aria-label="High score WPM">
          <span>HI {hiScoreDisplay}</span>
          <span className="dino-hi-unit">{lang === 'es' ? 'PPM' : 'WPM'}</span>
        </div>

        <div className="dino-top-controls">
          <LanguageSwitch lang={lang} onChange={onChangeLang} />

          <button
            type="button"
            className="pixel-icon-btn"
            onClick={(e) => {
              if (e.detail > 0) e.currentTarget.blur();
              onToggleSound();
            }}
            aria-label={lang === 'es' ? 'Sonido' : 'Sound'}
            title={lang === 'es' ? 'Sonido' : 'Sound'}
          >
            {soundProfile === 'off' ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>

          <button
            type="button"
            className="pixel-icon-btn"
            onClick={(e) => {
              if (e.detail > 0) e.currentTarget.blur();
              onToggleTheme();
            }}
            aria-label={lang === 'es' ? 'Modo Día / Noche' : 'Day / Night Mode'}
            title={lang === 'es' ? 'Invertir Día / Noche' : 'Invert Day / Night'}
          >
            {theme === 'midnight' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </div>

      {/* ==================== CENTERPIECE CHROME-DINO PIXEL STAGE ==================== */}
      <div className="dino-center-stage">
        {/* Stacked Blocky Pixel-Cased Title (Inspired by "DINO / GAME" reference!) */}
        <h1 id="dino-stacked-logo" className="dino-stacked-title">
          <span className="dino-word-top">TYPING</span>
          <span className="dino-word-bottom">
            <span className="zoo-letter zoo-z">Z</span>
            <span className="zoo-letter zoo-o1">O</span>
            <span className="zoo-letter zoo-o2">O</span>
          </span>
        </h1>

        {/* Tactile Pixel Home-Row Keycaps + Physical Distribution Selector */}
        <div className="dino-keycap-strip" aria-hidden="true">
          {['A', 'S', 'D', 'F_', '␣', 'J_', 'K', 'L', rightPinkyLabel].map((cap, idx) => (
            <kbd key={idx} className={`pixel-keycap ${cap.includes('_') ? 'anchor' : ''}`}>
              {cap.replace('_', '')}
              {cap.includes('_') && <i className="pixel-bump-dot" />}
            </kbd>
          ))}
        </div>

        <div className="dino-kb-selector-row" role="group" aria-label="Keyboard layout">
          {(
            [
              { id: 'es-latam', label: 'ES-LATAM (Ñ)' },
              { id: 'es-spain', label: 'ES-ESPAÑA (Ñ)' },
              { id: 'en-us', label: 'EN-US (;)' },
            ] as const
          ).map((kb) => (
            <button
              key={kb.id}
              type="button"
              className={`pixel-pill-choice ${keyboardLayout === kb.id ? 'active' : ''}`}
              onClick={() => onChangeKeyboardLayout(kb.id)}
            >
              {kb.label}
            </button>
          ))}
        </div>

        {/* ==================== DEDICATED PIXEL HORIZON DIORAMA ==================== */}
        <div
          className="dino-horizon-diorama"
          onClick={triggerDinoJump}
          title={
            lang === 'es'
              ? '¡Haz clic o pulsa ESPACIO para saltar!'
              : 'Click or press SPACE to jump!'
          }
        >
          <svg
            viewBox="0 0 920 195"
            className="dino-horizon-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label={
              lang === 'es'
                ? `Escenario pixel art con ${activeCompanion.name.es}`
                : `Pixel art horizon featuring ${activeCompanion.name.en}`
            }
          >
            {/* Night: pixel moon and stars. Day and night: drifting chibi clouds */}
            {theme === 'midnight' && (
              <g>
                <Scenery id="moon" x={790} y={50} px={3.6} />
                <Scenery id="star" x={192} y={30} px={2.6} />
                <Scenery id="star" x={442} y={24} px={2.6} />
                <Scenery id="star" x={632} y={38} px={2.6} />
              </g>
            )}

            <g className="drifting-cloud-slow">
              <Scenery id="cloud" x={130} y={44} px={3.6} />
              <Scenery id="cloud" x={590} y={58} px={3.2} />
            </g>

            {/* Playable Pixel Companion on Left Horizon (Jumps on Space / Click!) */}
            <g
              className={`horizon-runner-group ${isJumping ? 'jumping' : 'trotting'}`}
              transform="translate(148, 134)"
            >
              <g transform="scale(1.38)">
                {/* Render T-Rex on pure initial nostalgic vibe if dino selected, else active animal */}
                <AnimalMapGraphic animal={selectedAnimal} />
              </g>
            </g>

            {/* Subtle "[SPACE] JUMP" pixel prompt above companion */}
            <text
              x="148"
              y="82"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9.5"
              fontFamily="Silkscreen, monospace"
            >
              [SPACE]
            </text>

            {/* A few pieces of the zoo's worlds, drawn at the companion's pixel size (2.6 * 1.38) */}
            <Scenery id="fence" x={440} y={161} px={3.6} />
            <Scenery id="palm" x={515} y={161} px={3.6} />
            <Scenery id="obelisk" x={580} y={161} px={3.6} />
            <Scenery id="acacia" x={660} y={161} px={3.6} />
            <Scenery id="snowPine" x={745} y={161} px={3.6} />
            <Scenery id="reeds" x={808} y={161} px={3.6} />
            <Scenery id="mushroom" x={858} y={161} px={3.6} />

            {/* Continuous Chrome-Dino 2px Ground Horizon Line + Pixel Pebbles */}
            <rect x="0" y="160" width="920" height="2.5" fill="var(--pixel-ink)" />
            <g className="scrolling-pebbles" fill="var(--pixel-cloud)">
              {[
                [24, 168, 12],
                [68, 173, 5],
                [130, 167, 8],
                [210, 172, 14],
                [295, 168, 6],
                [360, 174, 10],
                [435, 167, 7],
                [515, 172, 16],
                [590, 168, 5],
                [675, 173, 11],
                [760, 167, 8],
                [845, 172, 13],
              ].map(([px, py, pw], i) => (
                <rect key={i} x={px} y={py} width={pw} height="2.5" />
              ))}
            </g>
          </svg>
        </div>

        {/* ==================== PIXEL-FRAMED ACTION BUTTONS ==================== */}
        <div className="dino-cta-group">
          <button type="button" className="pixel-btn-primary" onClick={onStartGame}>
            <Play size={19} fill="currentColor" />
            {hasStartedBefore
              ? lang === 'es'
                ? `CONTINUAR (${clearedCount}/${totalStages})`
                : `CONTINUE (${clearedCount}/${totalStages})`
              : lang === 'es'
              ? 'JUGAR AVENTURA'
              : 'START GAME'}
            <ArrowRight size={19} />
          </button>

          <div className="dino-secondary-btns">
            <button type="button" className="pixel-btn-secondary" onClick={onOpenOnboarding}>
              <Sparkles size={15} />
              {lang === 'es' ? 'CÓMO PONER LOS DEDOS' : 'FINGER SETUP'}
            </button>

            <button type="button" className="pixel-btn-secondary" onClick={onQuickPractice}>
              <Keyboard size={15} />
              {lang === 'es' ? 'PRÁCTICA LIBRE' : 'FREE PRACTICE'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
