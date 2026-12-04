import React from 'react';
import { AnimalId, Language, LessonProgress, SessionRecord } from '../types';
import { ANIMALS, AnimalCharacter, getBestBossWpm, getWorldProgressCount, isAnimalUnlocked } from '../data/animals';
import { useTranslations } from '../i18n';
import { AnimalAvatarSvg } from './AnimalSprite';
import { Lock, Paintbrush } from 'lucide-react';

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
  const bestBossWpm = getBestBossWpm(lessonProgress, history);

  /** Progress toward unlocking a companion, shown on hover */
  const lockedHint = (animal: AnimalCharacter): string => {
    switch (animal.unlock.kind) {
      case 'world': {
        const { cleared, total } = getWorldProgressCount(animal.unlock.world, lessonProgress);
        return `${t.map_world} ${animal.unlock.world} (${cleared}/${total})`;
      }
      case 'boss-wpm':
        return `${bestBossWpm}/${animal.unlock.wpm} ${t.metric_wpm}`;
      default:
        return '';
    }
  };

  return (
    <div className="zoo-selector-card" role="region" aria-label={t.zoo_selector_title}>
      <div className="zoo-animals-row" role="radiogroup" aria-label={t.zoo_selector_title}>
        {ANIMALS.map((animal) => {
          const isUnlocked = unlocked(animal);
          const hidden = animal.secret && !isUnlocked;
          const isSelected = selectedAnimal === animal.id;
          const name = hidden ? t.zoo_secret_name : animal.name[lang];
          const progress = lockedHint(animal);
          const label = isUnlocked
            ? name
            : `${name}: ${animal.unlockRequirementText[lang]}${progress && !hidden ? ` (${progress})` : ''}`;

          return (
            <button
              key={animal.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={label}
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onSelectAnimal(animal.id)}
              title={label}
              className={`zoo-animal-chip ${isSelected ? 'selected' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
            >
              <AnimalAvatarSvg animal={animal.id} size={34} monoOnly={!isUnlocked} />
              {!isUnlocked && (
                <span className="zoo-lock-pill">
                  <Lock size={10} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <a className="zoo-editor-link" href="#editor" title={t.zoo_editor_link} aria-label={t.zoo_editor_link}>
        <Paintbrush size={16} />
      </a>
    </div>
  );
};
