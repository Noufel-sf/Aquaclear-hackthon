import { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { TRANSLATIONS, TranslationDictionary } from './translations';

export function useTranslation(): {
  t: TranslationDictionary;
  language: 'en' | 'fr' | 'ar';
  isRTL: boolean;
} {
  const language = useAppStore((state) => state.language);

  return useMemo(
    () => ({
      t: TRANSLATIONS[language],
      language,
      isRTL: language === 'ar',
    }),
    [language]
  );
}

export { TRANSLATIONS };
