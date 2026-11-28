import React, { useEffect } from 'react';
import { AnimalId, KeyboardLayoutId, Language, Lesson, LessonProgress, SessionRecord, WorldId } from '../types';
import { getLessonNewKeys, LESSONS, WORLD_INFO } from '../data/curriculum';
import { isWorldCleared } from '../data/animals';
import { isLessonUnlocked } from '../utils/gamification';
import { useTranslations } from '../i18n';
import { AnimalMapGraphic } from './AnimalSprite';
import { CharacterSelectorBar } from './CharacterSelectorBar';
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

/** Crisp Pixel-Art Guardian Landmarks for each Habitat Boss */
function renderPixelBossLandmark(world: WorldId, unlocked: boolean, cleared: boolean) {
  const ink = 'var(--pixel-ink)';
  if (world === 1) {
    // Pixel Guardian Oak Tree
    const canopy = unlocked ? '#16a34a' : 'var(--text-muted)';
    return (
      <g transform="translate(0, -40)" shapeRendering="crispEdges">
        <rect x="-6" y="8" width="12" height="18" fill={ink} />
        <rect x="-2" y="16" width="4" height="10" fill="var(--bg-page)" />
        <rect x="-18" y="-4" width="36" height="12" fill={canopy} />
        <rect x="-14" y="-14" width="28" height="10" fill={canopy} />
        <rect x="-8" y="-20" width="16" height="6" fill={ink} />
        {cleared && <rect x="-3" y="-28" width="6" height="6" fill="#ca8a04" />}
      </g>
    );
  }
  if (world === 2) {
    // Stepped Pixel Mayan Jungle Temple
    const stone = unlocked ? '#0d9488' : 'var(--text-muted)';
    return (
      <g transform="translate(0, -42)" shapeRendering="crispEdges">
        <rect x="-22" y="18" width="44" height="10" fill={ink} />
        <rect x="-16" y="8" width="32" height="10" fill={stone} />
        <rect x="-10" y="-2" width="20" height="10" fill={ink} />
        <rect x="-4" y="12" width="8" height="16" fill="var(--bg-page)" />
        {cleared && <rect x="-3" y="-10" width="6" height="6" fill="#ca8a04" />}
      </g>
    );
  }
  if (world === 3) {
    // Stepped Pixel Desert Pyramid
    const sand = unlocked ? '#d97706' : 'var(--text-muted)';
    return (
      <g transform="translate(0, -42)" shapeRendering="crispEdges">
        <rect x="-24" y="20" width="48" height="8" fill={sand} />
        <rect x="-18" y="12" width="36" height="8" fill={ink} />
        <rect x="-12" y="4" width="24" height="8" fill={sand} />
        <rect x="-6" y="-4" width="12" height="8" fill={ink} />
        <rect x="-4" y="16" width="8" height="12" fill="var(--bg-page)" />
      </g>
    );
  }
  // Habitat 4: Pixel Polar Igloo Citadel
  const ice = unlocked ? '#0284c7' : 'var(--text-muted)';
  return (
    <g transform="translate(0, -42)" shapeRendering="crispEdges">
      <rect x="-22" y="14" width="44" height="14" fill={ink} />
      <rect x="-16" y="6" width="32" height="8" fill={ice} />
      <rect x="-8" y="-2" width="16" height="8" fill={ink} />
      <rect x="-6" y="16" width="12" height="12" fill="var(--bg-page)" />
      {cleared && <rect x="-4" y="-10" width="8" height="6" fill="#ca8a04" />}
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

          {/* Stepped Pixel Clouds in Upper Sky */}
          <path
            d="M 330 74 H 410 V 68 H 398 V 60 H 382 V 54 H 356 V 62 H 340 V 68 H 330 Z"
            fill="var(--surface-card)"
            stroke="var(--pixel-cloud)"
            strokeWidth="2"
          />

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
            <rect x="58" y="56" width="36" height="44" fill="var(--pixel-ink)" />
            <text x="76" y="84" textAnchor="middle" fill="var(--bg-page)" fontSize="16" fontFamily="Silkscreen, monospace">
              ★
            </text>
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
              stroke="#0284c7"
              strokeWidth="3"
            />
            <rect x="532" y="96" width="611" height="156" fill="#0284c7" opacity="0.1" />
            {/* Pixel Glacier Peaks */}
            <g transform="translate(675, 106)" fill="#0284c7" opacity="0.75">
              <rect x="16" y="0" width="8" height="8" />
              <rect x="10" y="8" width="20" height="8" />
              <rect x="4" y="16" width="32" height="10" />
            </g>
            <g transform="translate(905, 106)" fill="var(--pixel-ink)" opacity="0.75">
              <rect x="16" y="0" width="8" height="8" />
              <rect x="10" y="8" width="20" height="8" />
              <rect x="4" y="16" width="32" height="10" />
            </g>
            <text x="548" y="118" fill="#0284c7" fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              04 · {lang === 'es' ? 'POLO SUR' : 'SOUTH POLE'}
            </text>
          </g>

          {/* Pixel Bridge 3-🌵 -> 4-1 */}
          <line x1="455" y1="215" x2="545" y2="192" stroke="var(--pixel-ink)" strokeWidth="14" strokeDasharray="8 6" />

          {/* ==================== BIOME 3 (WEST): GOLDEN DESERT (Desert Ochre Tint + Dino Cacti!) ==================== */}
          <g>
            <rect x="131" y="168" width="348" height="284" fill="var(--pixel-shadow)" />
            <rect
              x="125"
              y="162"
              width="348"
              height="284"
              fill="var(--surface-card)"
              stroke="#d97706"
              strokeWidth="3"
            />
            <rect x="127" y="164" width="344" height="280" fill="#d97706" opacity="0.1" />
            {/* Iconic Chrome-Dino Pixel Saguaro Cacti inside Desert Biome! */}
            <g transform="translate(152, 292)" fill="var(--pixel-ink)">
              <rect x="10" y="0" width="6" height="36" />
              <rect x="0" y="10" width="5" height="12" />
              <rect x="5" y="18" width="5" height="4" />
              <rect x="21" y="6" width="5" height="14" />
              <rect x="16" y="16" width="5" height="4" />
            </g>
            <g transform="translate(285, 300)" fill="#d97706">
              <rect x="10" y="0" width="6" height="32" />
              <rect x="2" y="10" width="4" height="10" />
              <rect x="6" y="16" width="4" height="4" />
            </g>
            {/* Pixel pebbles */}
            <rect x="165" y="340" width="12" height="2" fill="var(--pixel-cloud)" />
            <rect x="315" y="346" width="16" height="2" fill="var(--pixel-cloud)" />
            <text x="143" y="186" fill="#d97706" fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              03 · {lang === 'es' ? 'DESIERTO' : 'DESERT'}
            </text>
          </g>

          {/* Pixel Bridge 2-🌴 -> 3-1 */}
          <rect x="470" y="388" width="64" height="18" fill="var(--pixel-ink)" />
          <rect x="476" y="392" width="52" height="10" fill="#d97706" opacity="0.7" />

          {/* ==================== BIOME 2 (EAST): TROPICAL JUNGLE (Jungle Teal Tint) ==================== */}
          <g>
            <rect x="536" y="322" width="535" height="304" fill="var(--pixel-shadow)" />
            <rect
              x="530"
              y="316"
              width="535"
              height="304"
              fill="var(--surface-card)"
              stroke="#0d9488"
              strokeWidth="3"
            />
            <rect x="532" y="318" width="531" height="300" fill="#0d9488" opacity="0.1" />
            {/* Pixel Palm Silhouette */}
            <g transform="translate(998, 344)">
              <rect x="10" y="12" width="6" height="28" fill="var(--pixel-ink)" />
              <rect x="0" y="6" width="26" height="6" fill="#0d9488" />
              <rect x="6" y="0" width="14" height="6" fill="var(--pixel-ink)" />
            </g>
            {/* Pixel Bamboo Ridge Ladder */}
            <g transform="translate(966, 412)">
              <rect x="0" y="0" width="28" height="108" fill="var(--surface-elevated)" stroke="var(--pixel-ink)" strokeWidth="2.5" />
              {[16, 34, 52, 70, 88].map((ry) => (
                <rect key={ry} x="2" y={ry} width="24" height="3" fill="var(--pixel-ink)" />
              ))}
            </g>
            <text x="548" y="340" fill="#0d9488" fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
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
              stroke="#16a34a"
              strokeWidth="3"
            />
            <rect x="46" y="502" width="744" height="132" fill="#16a34a" opacity="0.1" />
            {/* Pixel Pines */}
            {[192, 342, 492, 642].map((tx) => (
              <g key={tx} transform={`translate(${tx - 11}, 516)`}>
                <rect x="9" y="20" width="4" height="8" fill="var(--pixel-ink)" />
                <rect x="2" y="14" width="18" height="6" fill="#16a34a" opacity="0.85" />
                <rect x="5" y="8" width="12" height="6" fill="var(--pixel-ink)" />
                <rect x="8" y="2" width="6" height="6" fill="var(--pixel-ink)" />
              </g>
            ))}
            <text x="60" y="522" fill="#16a34a" fontSize="10.5" fontWeight="700" fontFamily="Silkscreen, monospace">
              01 · {lang === 'es' ? 'BOSQUE' : 'FOREST'}
            </text>
          </g>

          {/* Pixel Start Tile next to 1-1 */}
          <g
            transform="translate(58, 572)"
            onClick={() => onSelectNode(LESSONS[0].id)}
            style={{ cursor: 'pointer' }}
          >
            <rect x="0" y="0" width="34" height="34" fill="var(--pixel-ink)" />
            <text
              x="17"
              y="22"
              textAnchor="middle"
              fill="var(--bg-page)"
              fontSize="13"
              fontWeight="700"
              fontFamily="Silkscreen, monospace"
            >
              GO
            </text>
          </g>
          <rect x="92" y="587" width="28" height="6" fill="var(--pixel-ink)" />

          {/* ==================== PIXEL TRAILS CONNECTING STAGES ==================== */}
          {LESSONS.map((lesson, idx) => {
            if (idx === 0) return null;
            const prev = LESSONS[idx - 1];
            const unlocked = isLessonUnlocked(lesson, lessonProgress, unlockAll);
            return (
              <line
                key={`road-${lesson.id}`}
                x1={prev.mapPos.x}
                y1={prev.mapPos.y}
                x2={lesson.mapPos.x}
                y2={lesson.mapPos.y}
                stroke={unlocked ? 'var(--pixel-ink)' : 'var(--border-subtle)'}
                strokeWidth={unlocked ? '7' : '5'}
                strokeDasharray={unlocked ? undefined : '8 8'}
              />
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
              ? 'var(--border-subtle)'
              : cleared
              ? '#16a34a'
              : isBoss
              ? '#dc2626'
              : isTimer
              ? '#d97706'
              : 'var(--pixel-ink)';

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

                {/* Square Pixel Stage Tile */}
                <rect
                  x={-half}
                  y={-half}
                  width={half * 2}
                  height={half * 2}
                  fill="var(--surface-card)"
                  stroke="var(--pixel-ink)"
                  strokeWidth="3"
                />
                <rect
                  x={-half + 4}
                  y={-half + 4}
                  width={(half - 4) * 2}
                  height={(half - 4) * 2}
                  fill={nodeColor}
                />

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
