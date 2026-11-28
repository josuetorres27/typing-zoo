import React from 'react';
import { AnimalId, Language, LessonProgress, SessionRecord } from '../types';
import {
  ANIMALS,
  getMaxRecordedWpm,
  getWorldProgressCount,
  isAnimalUnlocked,
} from '../data/animals';
import { useTranslations } from '../i18n';
import { AnimalAvatarSvg } from './AnimalSprite';
import { Check, Lock } from 'lucide-react';

interface CharacterSelectorBarProps {
  lang: Language;
  selectedAnimal: AnimalId;
  lessonProgress: Record<string, LessonProgress>;
  history: SessionRecord[];
  unlockAll: boolean;
  onSelectAnimal: (animalId: AnimalId) => void;
}

export const CharacterSelectorBar: React.FC<CharacterSelectorBarProps> = ({
  lang,
  selectedAnimal,
  lessonProgress,
  history,
  unlockAll,
  onSelectAnimal,
}) => {
  const t = useTranslations(lang);
  const unlockedCount = ANIMALS.filter((a) =>
    isAnimalUnlocked(a.id, lessonProgress, unlockAll, history)
  ).length;
  const bestWpm = getMaxRecordedWpm(lessonProgress, history);

  return (
    <div className="zoo-selector-card" role="region" aria-label={t.zoo_selector_title}>
      <div className="zoo-selector-header">
        <span className="zoo-selector-title">{t.zoo_selector_title}</span>
        <span className="zoo-unlocked-counter">
          {unlockedCount}/{ANIMALS.length}
        </span>
      </div>

      <div className="zoo-animals-grid-6" role="radiogroup" aria-label={t.zoo_selector_title}>
        {ANIMALS.map((animal) => {
          const unlocked = isAnimalUnlocked(animal.id, lessonProgress, unlockAll, history);
          const isSelected = selectedAnimal === animal.id;
          const reqProgress = animal.requiredClearedWorld
            ? getWorldProgressCount(animal.requiredClearedWorld, lessonProgress)
            : null;

          return (
            <button
              key={animal.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!unlocked}
              onClick={() => unlocked && onSelectAnimal(animal.id)}
              title={
                unlocked
                  ? `${animal.name[lang]} — ${animal.habitatName[lang]}`
                  : animal.unlockRequirementText[lang]
              }
              className={`zoo-animal-btn ${isSelected ? 'selected' : ''} ${
                unlocked ? 'unlocked' : 'locked'
              }`}
              style={
                isSelected
                  ? {
                      borderColor: 'var(--pixel-ink)',
                      boxShadow: '3px 3px 0 var(--pixel-shadow)',
                    }
                  : undefined
              }
            >
              <div className="zoo-avatar-circle">
                <div className={unlocked ? '' : 'silhouette-avatar'}>
                  <AnimalAvatarSvg animal={animal.id} size={36} monoOnly={!unlocked} />
                </div>
                {isSelected && unlocked && (
                  <span
                    className="zoo-active-check"
                    style={{ backgroundColor: animal.accentColor }}
                  >
                    <Check size={10} strokeWidth={3} />
                  </span>
                )}
                {!unlocked && (
                  <span className="zoo-lock-pill">
                    <Lock size={10} />
                  </span>
                )}
              </div>

              <div className="zoo-animal-info">
                <div className="zoo-animal-name">{animal.name[lang]}</div>
                {unlocked ? (
                  <div className="zoo-animal-habitat" style={{ color: animal.accentColor }}>
                    {animal.habitatName[lang]}
                  </div>
                ) : animal.bonusWpmUnlock ? (
                  <div className="zoo-unlock-hint">
                    🔒 {bestWpm}/{animal.bonusWpmUnlock} {t.metric_wpm}
                  </div>
                ) : (
                  <div className="zoo-unlock-hint">
                    {reqProgress
                      ? `🔒 W${animal.requiredClearedWorld} (${reqProgress.cleared}/${reqProgress.total})`
                      : '🔒'}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
