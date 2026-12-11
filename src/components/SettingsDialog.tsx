import React, { useEffect, useRef, useState } from 'react';
import { KeyboardLayoutId, Language, SoundProfile, UserProfileState } from '../types';
import { ANIMALS, isAnimalUnlocked } from '../data/animals';
import { useTranslations } from '../i18n';
import { AnimalAvatarSvg } from './AnimalSprite';
import { AccountPanel, AccountView } from './AccountPanel';
import { Lock, X } from 'lucide-react';

interface SettingsDialogProps {
  open: boolean;
  profile: UserProfileState;
  unlockAll: boolean;
  onClose: () => void;
  onUpdateProfile: (patch: Partial<UserProfileState>) => void;
  onUpdateSettings: (patch: Partial<UserProfileState['settings']>) => void;
  onToggleUnlockAll: () => void;
  onResetProgress: () => void;
  account: AccountView;
  onSignIn: () => void;
  onSignOut: () => void;
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  open,
  profile,
  unlockAll,
  onClose,
  onUpdateProfile,
  onUpdateSettings,
  onToggleUnlockAll,
  onResetProgress,
  account,
  onSignIn,
  onSignOut,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [nameDraft, setNameDraft] = useState(profile.username);
  const [confirmReset, setConfirmReset] = useState(false);

  const lang = profile.settings.uiLanguage;
  const t = useTranslations(lang);

  useEffect(() => {
    setNameDraft(profile.username);
  }, [profile.username]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      setConfirmReset(false);
      onClose();
    };
    dialog.addEventListener('close', handleNativeClose);

    let cleanupFallback: (() => void) | undefined;
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      const onBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isDialogContent) {
          dialog.close();
        }
      };
      dialog.addEventListener('click', onBackdropClick);
      cleanupFallback = () => dialog.removeEventListener('click', onBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  const commitUsername = () => {
    const trimmed = nameDraft.trim();
    if (trimmed) {
      onUpdateProfile({ username: trimmed });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby="settings-dialog-title"
      className="native-modal-dialog"
    >
      <div className="modal-inner">
        <div className="modal-header">
          <h1 id="settings-dialog-title">{t.settings_title}</h1>
          <button
            type="button"
            className="icon-close-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.settings_close_aria}
            autoFocus
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <AccountPanel lang={lang} account={account} onSignIn={onSignIn} onSignOut={onSignOut} />

          {/* Player Name */}
          <div className="setting-group">
            <label htmlFor="player-name-input">{t.settings_player_name}</label>
            <div className="inline-input-row">
              <input
                id="player-name-input"
                type="text"
                value={nameDraft}
                maxLength={24}
                onChange={(e) => setNameDraft(e.target.value)}
                onBlur={commitUsername}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    if (event.nativeEvent.isComposing || event.keyCode === 229) {
                      return;
                    }
                    commitUsername();
                  }
                }}
              />
            </div>
          </div>

          {/* 1. Independent Page Idiom (i18n) */}
          <div className="setting-group">
            <label htmlFor="ui-idiom-select">{t.settings_ui_idiom}</label>
            <select
              id="ui-idiom-select"
              value={profile.settings.uiLanguage}
              onChange={(e) => onUpdateSettings({ uiLanguage: e.target.value as Language })}
            >
              <option value="en">English (EN)</option>
              <option value="es">Español (ES)</option>
            </select>
            <p className="stat-sub-note">{t.settings_ui_idiom_note}</p>
          </div>

          {/* 2. Independent Physical Keyboard Distribution */}
          <div className="setting-group">
            <label htmlFor="kb-layout-select">{t.settings_kb_layout}</label>
            <select
              id="kb-layout-select"
              value={profile.settings.keyboardLayout}
              onChange={(e) =>
                onUpdateSettings({ keyboardLayout: e.target.value as KeyboardLayoutId })
              }
            >
              <option value="es-latam">{t.kb_layout_name_latam}</option>
              <option value="es-spain">{t.kb_layout_name_spain}</option>
              <option value="en-us">{t.kb_layout_name_us}</option>
            </select>
            <p className="stat-sub-note">{t.settings_kb_layout_note}</p>
          </div>

          {/* 3. Independent Practice Prose Language */}
          <div className="setting-group">
            <label htmlFor="course-lang-select">{t.settings_practice_lang}</label>
            <select
              id="course-lang-select"
              value={profile.settings.courseLanguage}
              onChange={(e) => onUpdateSettings({ courseLanguage: e.target.value as Language })}
            >
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>

          {/* Zoo Companion Selector */}
          <div className="setting-group">
            <span className="setting-label">{t.settings_animal_label}</span>
            <div className="avatar-color-row">
              {ANIMALS.map((animal) => {
                const unlocked = isAnimalUnlocked(
                  animal.id,
                  profile.lessonProgress,
                  unlockAll,
                  profile.history,
                  Boolean(profile.usedSpriteEditor)
                );
                const selected = profile.selectedAnimal === animal.id;
                return (
                  <button
                    key={animal.id}
                    type="button"
                    disabled={!unlocked}
                    title={
                      unlocked
                        ? animal.habitatName[lang]
                        : animal.unlockRequirementText[lang]
                    }
                    className={`color-choice-btn ${selected ? 'selected' : ''} ${
                      !unlocked ? 'locked-choice' : ''
                    }`}
                    onClick={() => unlocked && onUpdateProfile({ selectedAnimal: animal.id })}
                  >
                    <AnimalAvatarSvg animal={animal.id} size={26} />
                    <span>{animal.secret && !unlocked ? '???' : animal.name[lang]}</span>
                    {!unlocked && <Lock size={13} style={{ marginLeft: 'auto', opacity: 0.6 }} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sound Profile */}
          <div className="setting-group">
            <label htmlFor="sound-select">{t.settings_sound}</label>
            <select
              id="sound-select"
              value={profile.settings.soundProfile}
              onChange={(e) => onUpdateSettings({ soundProfile: e.target.value as SoundProfile })}
            >
              <option value="mechanical">{t.settings_sound_mech}</option>
              <option value="retro">{t.settings_sound_retro}</option>
              <option value="soft">{t.settings_sound_soft}</option>
              <option value="off">{t.settings_sound_off}</option>
            </select>
          </div>

          {/* Auto-Show Tutorial Toggle */}
          <div className="setting-toggle-line">
            <div>
              <strong>{t.settings_auto_tutorial}</strong>
              <p className="stat-sub-note">{t.settings_auto_tutorial_note}</p>
            </div>
            <input
              type="checkbox"
              checked={profile.settings.autoShowTutorial}
              onChange={(e) => onUpdateSettings({ autoShowTutorial: e.target.checked })}
              aria-label={t.settings_auto_tutorial}
            />
          </div>

          {/* Sandbox Unlock Toggle */}
          <div className="setting-toggle-line">
            <div>
              <strong>{t.settings_sandbox}</strong>
              <p className="stat-sub-note">{t.settings_sandbox_note}</p>
            </div>
            <input
              type="checkbox"
              checked={unlockAll}
              onChange={onToggleUnlockAll}
              aria-label={t.settings_sandbox}
            />
          </div>

          {/* Danger Zone Reset */}
          <div className="setting-danger-zone">
            {!confirmReset ? (
              <button
                type="button"
                className="btn-danger-outline"
                onClick={() => setConfirmReset(true)}
              >
                {t.settings_reset_btn}
              </button>
            ) : (
              <div className="confirm-reset-row">
                <span>{t.settings_reset_confirm}</span>
                <button
                  type="button"
                  className="btn-danger-solid"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    dialogRef.current?.close();
                  }}
                >
                  {t.settings_reset_yes}
                </button>
                <button
                  type="button"
                  className="btn-dark-secondary"
                  onClick={() => setConfirmReset(false)}
                >
                  {t.settings_reset_cancel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};
