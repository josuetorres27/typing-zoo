import React from 'react';
import { Language } from '../types';
import { useTranslations } from '../i18n';
import { Globe } from 'lucide-react';

interface LanguageSwitchProps {
  lang: Language;
  onChange: (nextLang: Language) => void;
}

/**
 * Clean, unified segmented language pill matching Mecanografíate's rounded card/button design system.
 * Keeps full portfolio i18n functionality while blending seamlessly into the app's visual aesthetic.
 */
export const LanguageSwitch: React.FC<LanguageSwitchProps> = ({ lang, onChange }) => {
  const t = useTranslations(lang);
  const options: { code: Language; label: string; aria: string }[] = [
    { code: 'es', label: 'ES', aria: t.aria_switch_es },
    { code: 'en', label: 'EN', aria: t.aria_switch_en },
  ];

  return (
    <div
      className="idiom-pill-group"
      role="group"
      aria-label={t.aria_lang_selection}
    >
      <Globe size={14} className="idiom-globe-icon" aria-hidden="true" />
      {options.map(({ code, label, aria }) => {
        const isActive = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            data-lang={code}
            aria-label={aria}
            aria-pressed={isActive}
            onClick={() => onChange(code)}
            className={`idiom-pill-option ${isActive ? 'active' : ''}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};
