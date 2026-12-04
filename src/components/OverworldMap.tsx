import React, { useEffect, useMemo, useState } from 'react';
import { AnimalId, KeyboardLayoutId, Language, Lesson, LessonProgress, SessionRecord, WorldId } from '../types';
import { getLessonNewKeys, getWorldLessons, LESSONS, WORLD_IDS, WORLD_INFO } from '../data/curriculum';
import { isGameFinished, isWorldCleared, isWorldUnlocked } from '../data/animals';
import { isLessonUnlocked } from '../utils/gamification';
import { useTranslations } from '../i18n';
import { AnimalAvatarSvg, AnimalMapGraphic } from './AnimalSprite';
import { CharacterSelectorBar } from './CharacterSelectorBar';
import { OUTLINE, PixelArt, SCENERY, Scenery, SceneryId, ZOO_COLORS } from './PixelArt';
import { Decor, SCENE, WORLD_SCENES, stagePositions } from './worldScenes';
import { Lock, Play, Star } from 'lucide-react';

interface OverworldMapProps {
  lang: Language;
  keyboardLayout: KeyboardLayoutId;
  selectedLessonId: string;
  selectedAnimal: AnimalId;
  lessonProgress: Record<string, LessonProgress>;
  history: SessionRecord[];
  unlockAll: boolean;
  usedSpriteEditor: boolean;
  onSelectNode: (lessonId: string) => void;
  onSelectAnimal: (animalId: AnimalId) => void;
  onPlayLesson: (lesson: Lesson) => void;
}

/** Chibi pixel landmark standing on top of each world's boss tile */
function renderPixelBossLandmark(id: SceneryId, unlocked: boolean, cleared: boolean) {
  const top = -22 - SCENERY[id].rows.length * 2.6;
  return (
    <g>
      <Scenery id={id} x={0} y={-22} px={2.6} mono={unlocked ? undefined : 'var(--border-subtle)'} />
      {cleared && <Scenery id="star" x={0} y={top - 2} px={2.6} />}
    </g>
  );
}

/** Decorations in fixed slots along the top or the bottom of a world scene */
function renderDecor(slots: number[], ground: number, items: Decor[]) {
  return items.map((item, i) => {
    if (!item) return null;
    const { id, px } = typeof item === 'string' ? { id: item, px: 2.6 } : item;
    return <Scenery key={`${id}-${i}`} id={id} x={slots[i]} y={ground} px={px} />;
  });
}

/** Fixed star field for night scenes */
const NIGHT_STARS = [
  [140, 40],
  [310, 70],
  [470, 30],
  [560, 86],
  [690, 46],
  [860, 74],
  [980, 34],
  [230, 110],
  [760, 112],
];

const pad2 = (n: number) => String(n).padStart(2, '0');

export const OverworldMap: React.FC<OverworldMapProps> = ({
  lang,
  keyboardLayout,
  selectedLessonId,
  selectedAnimal,
  lessonProgress,
  history,
  unlockAll,
  usedSpriteEditor,
  onSelectNode,
  onSelectAnimal,
  onPlayLesson,
}) => {
  const t = useTranslations(lang);
  const selectedLesson = LESSONS.find((l) => l.id === selectedLessonId) ?? LESSONS[0];

  // The secret Arctic only shows up once the game is finished
  const secretOpen = unlockAll || isGameFinished(lessonProgress);
  const visibleWorlds = WORLD_IDS.filter((w) => !WORLD_INFO[w].secret || secretOpen);

  // The world on screen follows the selected stage, and the tabs can show any other world
  const [viewWorld, setViewWorld] = useState<WorldId>(selectedLesson.world);
  useEffect(() => setViewWorld(selectedLesson.world), [selectedLesson.world]);

  const showWorld = (target: WorldId) => {
    setViewWorld(target);
    if (target === selectedLesson.world || !isWorldUnlocked(target, lessonProgress, unlockAll)) return;
    const stages = getWorldLessons(target);
    const next =
      stages.find((l) => !lessonProgress[l.id]?.cleared && isLessonUnlocked(l, lessonProgress, unlockAll)) ?? stages[0];
    onSelectNode(next.id);
  };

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
  const selectedUnlocked = isLessonUnlocked(selectedLesson, lessonProgress, unlockAll);
  const stageNewKeys = getLessonNewKeys(selectedLesson, keyboardLayout);

  const world = WORLD_INFO[viewWorld];
  const scene = WORLD_SCENES[world.biome];
  const worldStages = getWorldLessons(viewWorld);
  const positions = useMemo(() => stagePositions(worldStages.length), [worldStages.length]);
  const first = positions[0];
  const last = positions[positions.length - 1];
  const worldOpen = isWorldUnlocked(viewWorld, lessonProgress, unlockAll);
  const worldDone = isWorldCleared(viewWorld, lessonProgress);
  const nextWorld = visibleWorlds[visibleWorlds.indexOf(viewWorld) + 1];
  const selectedPos =
    selectedLesson.world === viewWorld ? positions[worldStages.findIndex((l) => l.id === selectedLesson.id)] : null;

  return (
    <section className="overworld-wrapper" aria-label={t.map_aria_label}>
      {/* Pixel Zoo Companion Selector */}
      <CharacterSelectorBar
        lang={lang}
        selectedAnimal={selectedAnimal}
        lessonProgress={lessonProgress}
        history={history}
        unlockAll={unlockAll}
        usedSpriteEditor={usedSpriteEditor}
        onSelectAnimal={onSelectAnimal}
      />

      {/* World tabs: one per world, each with its companion */}
      <nav className="world-tabs" aria-label={t.map_worlds_aria}>
        {visibleWorlds.map((w) => {
          const info = WORLD_INFO[w];
          const open = isWorldUnlocked(w, lessonProgress, unlockAll);
          const done = isWorldCleared(w, lessonProgress);
          return (
            <button
              key={w}
              type="button"
              className={`world-tab ${w === viewWorld ? 'active' : ''} ${open ? '' : 'locked'}`}
              style={{ '--world-color': info.color } as React.CSSProperties}
              onClick={() => showWorld(w)}
              aria-current={w === viewWorld ? 'true' : undefined}
              title={`${t.map_world} ${w}: ${info.name[lang]}`}
            >
              <AnimalAvatarSvg animal={info.animal} size={30} monoOnly={!open} />
              <span className="world-tab-num">{pad2(w)}</span>
              {done && <Star size={11} className="world-tab-star" fill="currentColor" />}
            </button>
          );
        })}
      </nav>

      {/* ==================== WORLD SCENE ==================== */}
      <div className="overworld-canvas-card">
        <svg
          viewBox={`0 0 ${SCENE.width} ${SCENE.height}`}
          className="overworld-svg"
          shapeRendering="crispEdges"
          role="img"
          aria-label={`${t.map_svg_aria}: ${world.name[lang]}`}
        >
          <defs>
            <pattern id="dinoGridSea" width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill="var(--surface-elevated)" />
              <rect x="6" y="10" width="8" height="2" fill="var(--border-subtle)" />
              <rect x="20" y="24" width="6" height="2" fill="var(--border-subtle)" />
            </pattern>
          </defs>

          <rect width={SCENE.width} height={SCENE.height} fill="url(#dinoGridSea)" />
          <rect width={SCENE.width} height={SCENE.height} fill={world.color} opacity="0.14" />

          {scene.night ? (
            <g>
              <rect width={SCENE.width} height={SCENE.height} fill="#1b1d3a" opacity="0.38" />
              {NIGHT_STARS.map(([sx, sy]) => (
                <Scenery key={`${sx}-${sy}`} id="star" x={sx} y={sy} px={1.4} />
              ))}
              <Scenery id="moon" x={1110} y={76} px={3} />
            </g>
          ) : (
            <Scenery id="cloud" x={1090} y={72} px={2.6} />
          )}

          {scene.water && (
            <g>
              <rect x="0" y="352" width={SCENE.width} height={SCENE.height - 352} fill={scene.water} opacity="0.35" />
              {[60, 260, 470, 690, 900, 1110].map((wx) => (
                <rect key={wx} x={wx} y="378" width="34" height="3" fill="var(--surface-card)" opacity="0.7" />
              ))}
            </g>
          )}

          <text
            x="24"
            y="36"
            fill={world.color}
            fontSize="14"
            fontWeight="700"
            fontFamily="Silkscreen, monospace"
            stroke="var(--surface-card)"
            strokeWidth="4"
            paintOrder="stroke"
          >
            {pad2(viewWorld)} · {world.name[lang].toUpperCase()}
          </text>

          {renderDecor(SCENE.topSlots, SCENE.topGround, scene.top)}
          {renderDecor(SCENE.bottomSlots, SCENE.bottomGround, scene.bottom)}

          {/* Path in from the previous world and out to the next one */}
          {worldOpen && <line x1="0" y1={first.y} x2={first.x} y2={first.y} stroke={OUTLINE} strokeWidth="11" />}
          <line
            x1="0"
            y1={first.y}
            x2={first.x}
            y2={first.y}
            stroke={worldOpen ? ZOO_COLORS.trail : 'var(--border-subtle)'}
            strokeWidth={worldOpen ? 6 : 5}
            strokeDasharray={worldOpen ? undefined : '8 8'}
          />
          {nextWorld && (
            <g>
              {worldDone && <line x1={last.x} y1={last.y} x2={SCENE.width} y2={last.y} stroke={OUTLINE} strokeWidth="11" />}
              <line
                x1={last.x}
                y1={last.y}
                x2={SCENE.width}
                y2={last.y}
                stroke={worldDone ? ZOO_COLORS.trail : 'var(--border-subtle)'}
                strokeWidth={worldDone ? 6 : 5}
                strokeDasharray={worldDone ? undefined : '8 8'}
              />
            </g>
          )}

          {viewWorld === 1 && (
            <g onClick={() => onSelectNode(LESSONS[0].id)} style={{ cursor: 'pointer' }}>
              <Scenery id="flag" x={64} y={first.y + 4} px={3} />
            </g>
          )}

          {/* Trails between the stages of this world */}
          {worldStages.map((lesson, idx) => {
            if (idx === 0) return null;
            const a = positions[idx - 1];
            const b = positions[idx];
            const unlocked = isLessonUnlocked(lesson, lessonProgress, unlockAll);
            return (
              <g key={`road-${lesson.id}`}>
                {unlocked && <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={OUTLINE} strokeWidth="11" />}
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={unlocked ? ZOO_COLORS.trail : 'var(--border-subtle)'}
                  strokeWidth={unlocked ? '6' : '5'}
                  strokeDasharray={unlocked ? undefined : '8 8'}
                />
              </g>
            );
          })}

          {/* Stage tiles and the boss landmark */}
          {worldStages.map((lesson, idx) => {
            const pos = positions[idx];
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
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => {
                  onSelectNode(lesson.id);
                  if (isSelected && unlocked) onPlayLesson(lesson);
                }}
                style={{ cursor: unlocked ? 'pointer' : 'not-allowed' }}
              >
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

                {isBoss && renderPixelBossLandmark(scene.landmark, unlocked, cleared)}

                <PixelArt grid={SCENERY.tile} anchor="center" px={(half * 2) / 12} colors={{ F: nodeColor }} />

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
                    {lesson.code}
                  </text>
                </g>

                {prog && prog.stars > 0 && (
                  <text y="46" textAnchor="middle" fontSize="10.5" fill="#ca8a04" fontFamily="Silkscreen, monospace">
                    {'★'.repeat(prog.stars)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Companion standing on the selected stage */}
          {selectedPos && (
            <g
              className="map-hero-avatar"
              style={{
                transform: `translate(${selectedPos.x}px, ${selectedPos.y - 34}px)`,
                transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: 'none',
              }}
            >
              <g className="hero-bob-anim">
                <AnimalMapGraphic animal={selectedAnimal} />
              </g>
            </g>
          )}

          {!worldOpen && (
            <g>
              <rect x="330" y="150" width="540" height="50" fill="var(--surface-card)" stroke="var(--pixel-ink)" strokeWidth="3" />
              <text
                x="600"
                y="181"
                textAnchor="middle"
                fill="var(--text-main)"
                fontSize="13"
                fontWeight="700"
                fontFamily="Silkscreen, monospace"
              >
                {t.map_world_locked}
              </text>
            </g>
          )}
        </svg>

      </div>

      {/* Selected stage: its name, its new keys and a play button */}
      <div className="stage-inspector-card">
        <div className="stage-inspector-left">
          <h2 className="stage-inspector-title">
            <span className="stage-code-pill">{selectedLesson.code}</span>
            {selectedLesson.title[lang]}
          </h2>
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
        </div>

        {selectedUnlocked ? (
          <button type="button" className="btn-primary-play" onClick={() => onPlayLesson(selectedLesson)}>
            <Play size={17} fill="currentColor" />
            {selectedProgress?.cleared ? t.map_btn_replay : t.map_btn_play}
          </button>
        ) : (
          <button type="button" className="btn-locked-stage" disabled>
            <Lock size={16} />
            {t.map_btn_locked}
          </button>
        )}
      </div>
    </section>
  );
};
