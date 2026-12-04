import React from 'react';
import { AnimalId, Language, LessonProgress, SessionRecord } from '../types';
import { ANIMALS, AnimalCharacter, getBestBossWpm, getWorldProgressCount, isAnimalUnlocked } from '../data/animals';
import { useTranslations } from '../i18n';
import { AnimalAvatarSvg } from './AnimalSprite';
import { Check, Lock, Paintbrush } from 'lucide-react';

interface CharacterSelectorBarProps {
  lang: Language;
  selectedAnimal: AnimalId;
  lessonProgress: Record<string, LessonProgress>;
  history: SessionRecord[];
  unlockAll: boolean;
  usedSpriteEditor: boolean;
  onSelectAnimal: (animalId: AnimalId) => void;
}

export const CharacterSelectorBar: React.FC<CharacterSelectorBarProps> = ({
  lang,
  selectedAnimal,
  lessonProgress,
  history,
  unlockAll,
  usedSpriteEditor,
  onSelectAnimal,
}) => {
  const t = useTranslations(lang);
  const unlocked = (a: AnimalCharacter) => isAnimalUnlocked(a.id, lessonProgress, unlockAll, history, usedSpriteEditor);
  const unlockedCount = ANIMALS.filter(unlocked).length;
  const bestBossWpm = getBestBossWpm(lessonProgress, history);

  /** Short progress hint under a locked companion */
  const lockedHint = (animal: AnimalCharacter): string => {
    switch (animal.unlock.kind) {
      case 'world': {
        const { cleared, total } = getWorldProgressCount(animal.unlock.world, lessonProgress);
        return `${t.map_world} ${animal.unlock.world} (${cleared}/${total})`;
      }
      case 'boss-wpm':
        return `${bestBossWpm}/${animal.unlock.wpm} ${t.metric_wpm}`;
      case 'editor':
        return t.zoo_editor_link;
      default:
        return '';
    }
  };

  return (
    <div className="zoo-selector-card" role="region" aria-label={t.zoo_selector_title}>
      <div className="zoo-selector-header">
        <span className="zoo-selector-title">{t.zoo_selector_title}</span>
        <span className="zoo-selector-tools">
          <a className="zoo-editor-link" href="#editor" title={t.zoo_editor_link}>
            <Paintbrush size={13} /> <span>{t.zoo_editor_link}</span>
          </a>
          <span className="zoo-unlocked-counter">
            {unlockedCount}/{ANIMALS.length}
          </span>
        </span>
      </div>

      <div className="zoo-animals-grid-6" role="radiogroup" aria-label={t.zoo_selector_title}>
        {ANIMALS.map((animal) => {
          const isUnlocked = unlocked(animal);
          const hidden = animal.secret && !isUnlocked;
          const isSelected = selectedAnimal === animal.id;
          const name = hidden ? t.zoo_secret_name : animal.name[lang];

          return (
            <button
              key={animal.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onSelectAnimal(animal.id)}
              title={isUnlocked ? `${name} — ${animal.habitatName[lang]}` : animal.unlockRequirementText[lang]}
              className={`zoo-animal-btn ${isSelected ? 'selected' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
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
                <div className={isUnlocked ? '' : 'silhouette-avatar'}>
                  <AnimalAvatarSvg animal={animal.id} size={36} monoOnly={!isUnlocked} />
                </div>
                {isSelected && isUnlocked && (
                  <span className="zoo-active-check" style={{ backgroundColor: animal.accentColor }}>
                    <Check size={10} strokeWidth={3} />
                  </span>
                )}
                {!isUnlocked && (
                  <span className="zoo-lock-pill">
                    <Lock size={10} />
                  </span>
                )}
              </div>

              <div className="zoo-animal-info">
                <div className="zoo-animal-name">{name}</div>
                {isUnlocked ? (
                  <div className="zoo-animal-habitat" style={{ color: animal.accentColor }}>
                    {animal.habitatName[lang]}
                  </div>
                ) : (
                  <div className="zoo-unlock-hint">🔒 {hidden ? animal.unlockRequirementText[lang] : lockedHint(animal)}</div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
