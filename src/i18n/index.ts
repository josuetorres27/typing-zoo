import { Language } from '../types';
import { I18N, TranslationDictionary } from './translations';

// Mirrors C:\Users\josue\Documents\GitHub\portfolio\src\i18n\index.js + BaseLayout.astro URL/localStorage logic
export const LANGUAGES: Language[] = ['en', 'es'];
export const DEFAULT_LANGUAGE: Language = 'es';
export const LANG_STORAGE_KEY = 'typingzoo_lang';
const LEGACY_LANG_STORAGE_KEY = 'mecanografiate_lang';

export function getLanguage(locale?: string | null): Language {
  if (locale === 'en') return 'en';
  if (locale === 'es') return 'es';
  return DEFAULT_LANGUAGE;
}

export function resolveInitialLanguage(fallback?: Language): Language {
  if (typeof window === 'undefined') return fallback ?? DEFAULT_LANGUAGE;
  // Support ?lang=en|es URL parameter override just like portfolio's BaseLayout.astro!
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'es') {
    window.localStorage.setItem(LANG_STORAGE_KEY, urlLang);
    return urlLang;
  }
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_LANG_STORAGE_KEY);
  if (saved === 'en' || saved === 'es') {
    return saved;
  }
  return fallback ?? DEFAULT_LANGUAGE;
}

export function applyDocumentLanguage(lang: Language): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.title = I18N[lang].page_title;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function useTranslations(locale: Language): TranslationDictionary {
  return I18N[getLanguage(locale)];
}
