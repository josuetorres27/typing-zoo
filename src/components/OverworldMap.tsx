import React, { useEffect } from 'react';
import { AnimalId, KeyboardLayoutId, Language, Lesson, LessonProgress, SessionRecord, WorldId } from '../types';
import { getLessonNewKeys, LESSONS, WORLD_INFO } from '../data/curriculum';
import { isWorldCleared } from '../data/animals';
import { isLessonUnlocked } from '../utils/gamification';
import { useTranslations } from '../i18n';
import { AnimalMapGraphic } from './AnimalSprite';
import { CharacterSelectorBar } from './CharacterSelectorBar';
import { OUTLINE, PixelArt, SCENERY, Scenery, SceneryId, ZOO_COLORS } from './PixelArt';
import { BookOpen, Clock, Crown, Flame, Lock, Play, Sparkles, Star, Trophy } from 'lucide-react';

interface OverworldMapProps {
  lang: Language;
  keyboardLayout: KeyboardLayoutId;
  selectedLessonId: string;
  selectedAnimal: AnimalId;
  lessonProgress: Record<string, LessonProgress>;
  history: SessionRecord[];
  unlockAll: boolean;
  coins: number;
  onSelectNode: (lessonId: string) => void;
  onSelectAnimal: (animalId: AnimalId) => void;
  onPlayLesson: (lesson: Lesson) => void;
  onOpenLessonTutorial: (lesson: Lesson) => void;
  onLaunchSmartDrill: () => void;
}

const BOSS_LANDMARKS: Record<WorldId, SceneryId> = { 1: 'oak', 2: 'temple', 3: 'pyramid', 4: 'igloo' };

/** Chibi pixel landmark standing on top of each habitat's boss tile */
function renderPixelBossLandmark(world: WorldId, unlocked: boolean, cleared: boolean) {
  const id = BOSS_LANDMARKS[world];
  const top = -22 - SCENERY[id].rows.length * 2.6;
  return (
    <g>
      <Scenery id={id} x={0} y={-22} px={2.6} mono={unlocked ? undefined : 'var(--border-subtle)'} />
      {cleared && <Scenery id="star" x={0} y={top - 2} px={2.6} />}
    </g>
  );
}

export const OverworldMap: React.FC<OverworldMapProps> = ({
  lang,
  keyboardLayout,
  selectedLessonId,
  selectedAnimal,
  lessonProgress,
  history,
  unlockAll,
  coins,
  onSelectNode,
  onSelectAnimal,
  onPlayLesson,
  onOpenLessonTutorial,
  onLaunchSmartDrill,
}) => {
  const t = useTranslations(lang);
  const selectedLesson = LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0];

  const totalStars = Object.values(lessonProgress).reduce((sum, p) => sum + (p.stars || 0), 0);
  const maxStars = LESSONS.length * 3;
  const clearedStages = Object.values(lessonProgress).filter((p) => p.cleared).length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const currentIdx = LESSONS.findIndex((l) => l.id === selectedLesson.id);
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'd' || e.key === 'w') {
        const next = LESSONS[currentIdx + 1];
        if (next && isLessonUnlocked(next, lessonProgress, unlockAll)) {
          e.preventDefault();
          onSelectNode(next.id);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 'a' || e.key === 's') {
        const prev = LESSONS[currentIdx - 1];
        if (prev) {
          e.preventDefault();
          onSelectNode(prev.id);
        }
      } else if (e.key === 'Enter') {
        if (isLessonUnlocked(selectedLesson, lessonProgress, unlockAll)) {
          e.preventDefault();
          onPlayLesson(selectedLesson);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLesson, lessonProgress, unlockAll, onSelectNode, onPlayLesson]);

  const selectedProgress = lessonProgress[selectedLesson.id];
  const worldMeta = WORLD_INFO[selectedLesson.world];
  const stageNewKeys = getLessonNewKeys(selectedLesson, keyboardLayout);
  const worldDone = isWorldCleared(selectedLesson.world, lessonProgress);

  return (
    <section className="overworld-wrapper" aria-label={t.map_aria_label}>
      {/* Pixel Zoo Companion Selector */}
      <CharacterSelectorBar
        lang={lang}
        selectedAnimal={selectedAnimal}
        lessonProgress={lessonProgress}
        history={history}
        unlockAll={unlockAll}
        onSelectAnimal={onSelectAnimal}
      />

      {/* Top Habitat Status Strip */}
      <div className="map-hud-bar">
        <div className="map-world-pill" style={{ borderColor: worldMeta.color }}>
          <span className="biome-emoji-icon" aria-hidden="true">
            {worldMeta.biomeBadge}
          </span>
          <div className="map-world-inline">
            <span className="map-world-title">{worldMeta.name[lang]}</span>
            <span
              className="world-reward-chip"
              style={{ color: worldDone ? '#16a34a' : worldMeta.color }}
            >
              🎁 {worldMeta.rewardAnimalName[lang]}
            </span>
          </div>
        </div>

        <div className="map-counters">
          <div className="map-counter-chip" title={t.map_stages_cleared}>
            <Trophy size={15} className="icon-emerald" />
            <span>
              {clearedStages}/{LESSONS.length}
            </span>
          </div>
          <div className="map-counter-chip" title={t.map_golden_stars}>
            <Star size={15} className="icon-gold" fill="#ca8a04" />
            <span>
              {totalStars}/{maxStars}
            </span>
          </div>
          <div className="map-counter-chip" title={t.map_coins_earned}>
            <span className="coin-glyph">◆</span>
            <span>{coins}</span>
          </div>
        </div>
      </div>

      {/* ==================== DINO MONOCHROME + SUBTLE BIOME DUOTONE PIXEL MAP ==================== */}
      <div className="overworld-canvas-card">
        <svg
          viewBox="0 0 1200 665"
          className="overworld-svg"
          shapeRendering="crispEdges"
          role="img"
          aria-label={t.map_svg_aria}
        >
          <defs>
            {/* Minimalist Chrome-Dino Pixel Dot-Matrix Water */}
            <pattern id="dinoGridSea" width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill="var(--surface-elevated)" />
              <rect x="6" y="10" width="8" height="2" fill="var(--border-subtle)" />
              <rect x="20" y="24" width="6" height="2" fill="var(--border-subtle)" />
            </pattern>
          </defs>

          {/* Monochrome Pixel Background Grid */}
          <rect width="1200" height="665" fill="url(#dinoGridSea)" />

          {/* Chibi pixel cloud in the upper sky */}
          <Scenery id="cloud" x={372} y={80} px={2.6} />

          {/* ==================== TOP-LEFT BONUS SANCTUARY ISLAND (Weak Keys) ==================== */}
          <g
            className="star-island-group"
            onClick={onLaunchSmartDrill}
            style={{ cursor: 'pointer' }}
          >
            <rect x="50" y="44" width="236" height="82" fill="var(--pixel-shadow)" />
            <rect
              x="44"
              y="38"
              width="236"
              height="82"
              fill="var(--surface-card)"
              stroke="var(--pixel-ink)"
              strokeWidth="3"
            />
            <Scenery id="star" x={76} y={79} px={6} anchor="center" />
            <text
              x="108"
              y="73"
              fill="var(--text-main)"
              fontWeight="700"
              fontSize="12"
              fontFamily="Silkscreen, monospace"
            >
              {t.map_star_island_title}
            </text>
            <text
              x="108"
              y="93"
              fill="var(--text-muted)"
              fontWeight="700"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              {t.map_star_island_sub}
            </text>
          </g>

          {/* ==================== BIOME 4 (NORTH): GLACIAL SOUTH POLE (Polar Cyan Tint) ==================== */}
          <g>
            <rect x="536" y="100" width="615" height="160" fill="var(--pixel-shadow)" />
            <rect
              x="530"
              y="94"
              width="615"
              height="160"
              fill="var(--surface-card)"
              stroke={ZOO_COLORS.polar}
              strokeWidth="3"
            />
            <rect x="532" y="96" width="611" height="156" fill={ZOO_COLORS.polar} opacity="0.12" />
            {/* Chibi pixel glaciers */}
            <Scenery id="glacier" x={695} y={134} px={2.6} />
            <Scenery id="glacier" x={925} y={134} px={2.6} />
            <Scenery id="glacier" x={958} y={134} px={1.8} />
            <text x="548" y="118" fill={ZOO_COLORS.polar} fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              04 · {lang === 'es' ? 'POLO SUR' : 'SOUTH POLE'}
            </text>
          </g>

          {/* Pixel Bridge 3-🌵 -> 4-1 */}
          <line x1="455" y1="215" x2="545" y2="192" stroke={OUTLINE} strokeWidth="16" />
          <line x1="455" y1="215" x2="545" y2="192" stroke={ZOO_COLORS.wood} strokeWidth="10" strokeDasharray="8 3" />

          {/* ==================== BIOME 3 (WEST): GOLDEN DESERT (Desert Ochre Tint + Dino Cacti!) ==================== */}
          <g>
            <rect x="131" y="168" width="348" height="284" fill="var(--pixel-shadow)" />
            <rect
              x="125"
              y="162"
              width="348"
              height="284"
              fill="var(--surface-card)"
              stroke={ZOO_COLORS.desert}
              strokeWidth="3"
            />
            <rect x="127" y="164" width="344" height="280" fill={ZOO_COLORS.desert} opacity="0.12" />
            {/* Chibi pixel cacti and rocks */}
            <Scenery id="cactus" x={168} y={332} px={2.6} />
            <Scenery id="cactusSmall" x={300} y={334} px={2.6} />
            <Scenery id="rock" x={200} y={346} px={2.6} />
            <Scenery id="rock" x={330} y={350} px={2} />
            <text x="143" y="186" fill={ZOO_COLORS.desert} fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              03 · {lang === 'es' ? 'DESIERTO' : 'DESERT'}
            </text>
          </g>

          {/* Pixel Bridge 2-🌴 -> 3-1 */}
          <rect x="470" y="388" width="64" height="18" fill={OUTLINE} />
          <rect x="474" y="391" width="56" height="12" fill={ZOO_COLORS.wood} />
          {[488, 502, 516].map((bx) => (
            <rect key={bx} x={bx} y="391" width="2.6" height="12" fill={OUTLINE} />
          ))}

          {/* ==================== BIOME 2 (EAST): TROPICAL JUNGLE (Jungle Teal Tint) ==================== */}
          <g>
            <rect x="536" y="322" width="535" height="304" fill="var(--pixel-shadow)" />
            <rect
              x="530"
              y="316"
              width="535"
              height="304"
              fill="var(--surface-card)"
              stroke={ZOO_COLORS.jungle}
              strokeWidth="3"
            />
            <rect x="532" y="318" width="531" height="300" fill={ZOO_COLORS.jungle} opacity="0.12" />
            {/* Chibi pixel palm, bamboo grove and bush */}
            <Scenery id="palm" x={1011} y={386} px={2.6} />
            <Scenery id="bamboo" x={972} y={520} px={2.6} />
            <Scenery id="bamboo" x={992} y={512} px={2.6} />
            <Scenery id="bush" x={1010} y={600} px={2.6} />
            <text x="548" y="340" fill={ZOO_COLORS.jungle} fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              02 · {lang === 'es' ? 'SELVA' : 'JUNGLE'}
            </text>
          </g>

          {/* ==================== BIOME 1 (SOUTH-WEST): EMERALD FOREST (Forest Sage Tint) ==================== */}
          <g>
            <rect x="50" y="506" width="748" height="136" fill="var(--pixel-shadow)" />
            <rect
              x="44"
              y="500"
              width="748"
              height="136"
              fill="var(--surface-card)"
              stroke={ZOO_COLORS.forest}
              strokeWidth="3"
            />
            <rect x="46" y="502" width="744" height="132" fill={ZOO_COLORS.forest} opacity="0.12" />
            {/* Chibi pixel pines and bushes */}
            {[192, 342, 492, 642].map((tx) => (
              <Scenery key={tx} id="pine" x={tx} y={552} px={2.6} />
            ))}
            <Scenery id="bush" x={267} y={552} px={2.2} />
            <Scenery id="bush" x={567} y={552} px={2.2} />
            <text x="60" y="522" fill={ZOO_COLORS.forest} fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              01 · {lang === 'es' ? 'BOSQUE' : 'FOREST'}
            </text>
          </g>

          {/* Pixel Start Tile next to 1-1 */}
          <g
            transform="translate(58, 572)"
            onClick={() => onSelectNode(LESSONS[0].id)}
            style={{ cursor: 'pointer' }}
          >
            <Scenery id="flag" x={17} y={34} px={3} />
          </g>
          <rect x="92" y="587" width="28" height="6" fill="var(--pixel-ink)" />

          {/* ==================== PIXEL TRAILS CONNECTING STAGES ==================== */}
          {LESSONS.map((lesson, idx) => {
            if (idx === 0) return null;
            const prev = LESSONS[idx - 1];
            const unlocked = isLessonUnlocked(lesson, lessonProgress, unlockAll);
            return (
              <g key={`road-${lesson.id}`}>
                {unlocked && (
                  <line
                    x1={prev.mapPos.x}
                    y1={prev.mapPos.y}
                    x2={lesson.mapPos.x}
                    y2={lesson.mapPos.y}
                    stroke={OUTLINE}
                    strokeWidth="11"
                  />
                )}
                <line
                  x1={prev.mapPos.x}
                  y1={prev.mapPos.y}
                  x2={lesson.mapPos.x}
                  y2={lesson.mapPos.y}
                  stroke={unlocked ? ZOO_COLORS.trail : 'var(--border-subtle)'}
                  strokeWidth={unlocked ? '6' : '5'}
                  strokeDasharray={unlocked ? undefined : '8 8'}
                />
              </g>
            );
          })}

          {/* ==================== PIXEL STAGE NODES & GUARDIAN LANDMARKS ==================== */}
          {LESSONS.map((lesson) => {
            const unlocked = isLessonUnlocked(lesson, lessonProgress, unlockAll);
            const prog = lessonProgress[lesson.id];
            const cleared = Boolean(prog?.cleared);
            const isSelected = lesson.id === selectedLesson.id;
            const isBoss = lesson.stageMode === 'boss';
            const isTimer = lesson.stageMode === 'time-trial';

            const nodeColor = !unlocked
              ? ZOO_COLORS.locked
              : cleared
              ? ZOO_COLORS.cleared
              : isBoss
              ? ZOO_COLORS.boss
              : isTimer
              ? ZOO_COLORS.timer
              : ZOO_COLORS.standard;

            const half = isBoss ? 17 : 14;

            return (
              <g
                key={lesson.id}
                transform={`translate(${lesson.mapPos.x}, ${lesson.mapPos.y})`}
                onClick={() => {
                  onSelectNode(lesson.id);
                  if (isSelected && unlocked) {
                    onPlayLesson(lesson);
                  }
                }}
                style={{ cursor: unlocked ? 'pointer' : 'not-allowed' }}
              >
                {/* Selection pixel bracket ring */}
                {isSelected && (
                  <rect
                    x={-half - 7}
                    y={-half - 7}
                    width={(half + 7) * 2}
                    height={(half + 7) * 2}
                    fill="none"
                    stroke="var(--pixel-ink)"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                )}

                {isBoss && renderPixelBossLandmark(lesson.world, unlocked, cleared)}

                {/* Chibi pixel stage tile (12x12 sprite, filled with the stage color) */}
                <PixelArt grid={SCENERY.tile} anchor="center" px={(half * 2) / 12} colors={{ F: nodeColor }} />

                {/* Stage Code Label */}
                <g transform="translate(0, 29)">
                  <rect x="-26" y="-9" width="52" height="17" fill="var(--pixel-ink)" />
                  <text
                    y="3"
                    textAnchor="middle"
                    fill="var(--bg-page)"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lesson.code.replace(/[🌲🌴🌵❄️]/gu, '★')}
                  </text>
                </g>

                {prog && prog.stars > 0 && (
                  <text
                    y="46"
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="#ca8a04"
                    fontFamily="Silkscreen, monospace"
                  >
                    {'★'.repeat(prog.stars)}
                  </text>
                )}
              </g>
            );
          })}

          {/* ==================== ANIMATED PIXEL COMPANION SPRITE ==================== */}
          <g
            className="map-hero-avatar"
            style={{
              transform: `translate(${selectedLesson.mapPos.x}px, ${selectedLesson.mapPos.y - 34}px)`,
              transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: 'none',
            }}
          >
            <g className="hero-bob-anim">
              <AnimalMapGraphic animal={selectedAnimal} />
            </g>
          </g>
        </svg>

        {/* Minimalist Pixel Legend Strip */}
        <div className="map-legend-strip">
          <span>
            <i className="legend-dot std" /> {t.map_legend_clear_text}
          </span>
          <span>
            <i className="legend-dot timer" /> {t.map_legend_beat_timer}
          </span>
          <span>
            <i className="legend-dot boss" /> {t.map_legend_boss}
          </span>
          <span className="map-kb-hint">
            <kbd>←</kbd> <kbd>→</kbd> {t.map_hint_move} • <kbd>Enter</kbd> {t.map_hint_play}
          </span>
        </div>
      </div>

      {/* Selected Stage Inspector Card */}
      <div className="stage-inspector-card">
        <div className="stage-inspector-left">
          <div className="stage-badge-row">
            <span className="stage-code-pill">
              {t.map_stage_prefix} {selectedLesson.code}
            </span>

            {selectedLesson.stageMode === 'time-trial' && (
              <span className="stage-mode-pill timer">
                <Clock size={14} />
                {t.map_goal_time_trial} 00:{String(selectedLesson.timeLimitSec).padStart(2, '0')}
              </span>
            )}
            {selectedLesson.stageMode === 'boss' && (
              <span className="stage-mode-pill boss">
                <Crown size={14} />
                {t.map_goal_boss} (00:{String(selectedLesson.timeLimitSec).padStart(2, '0')})
              </span>
            )}
            {selectedLesson.stageMode === 'standard' && (
              <span className="stage-mode-pill standard">
                <Flame size={14} />
                {t.map_goal_accuracy} {selectedLesson.minAccuracy}%
              </span>
            )}
          </div>

          <h2 className="stage-inspector-title">{selectedLesson.title[lang]}</h2>

          <div className="stage-meta-chips">
            {stageNewKeys.length > 0 && (
              <div className="stage-keys-group">
                <span className="meta-label">{t.map_new_keys}</span>
                {stageNewKeys.map((k) => (
                  <kbd key={k} className="key-mini-cap">
                    {k.toUpperCase()}
                  </kbd>
                ))}
              </div>
            )}
            <div className="stage-stat-pill">
              🎯 {selectedLesson.targetWpm} {t.map_for_two_stars}
            </div>
            <div className="stage-stat-pill">+{selectedLesson.xpReward} XP</div>
            {selectedProgress?.cleared && (
              <div className="stage-stat-pill best">
                ★ {t.map_best_record} {selectedProgress.bestWpm} {t.metric_wpm} (
                {selectedProgress.bestAccuracy}%)
              </div>
            )}
          </div>
        </div>

        <div className="stage-inspector-actions">
          {isLessonUnlocked(selectedLesson, lessonProgress, unlockAll) ? (
            <div className="inspector-play-btn-row">
              <button
                type="button"
                className="btn-primary-play"
                onClick={() => onPlayLesson(selectedLesson)}
              >
                <Play size={17} fill="currentColor" />
                {selectedProgress?.cleared ? t.map_btn_replay : t.map_btn_play}
              </button>

              <button
                type="button"
                className="btn-tutorial-outline"
                onClick={() => onOpenLessonTutorial(selectedLesson)}
              >
                <BookOpen size={16} />
                {t.map_btn_tutorial}
              </button>
            </div>
          ) : (
            <button type="button" className="btn-locked-stage" disabled>
              <Lock size={16} />
              {t.map_btn_locked}
            </button>
          )}

          <button type="button" className="btn-smart-secondary" onClick={onLaunchSmartDrill}>
            <Sparkles size={15} />
            {t.map_btn_star_island}
          </button>
        </div>
      </div>
    </section>
  );
};
