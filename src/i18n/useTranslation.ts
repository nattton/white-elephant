import { useGameStore } from '../store/useGameStore';
import { translations } from './translations';

export function useTranslation() {
  const locale = useGameStore((state) => state.locale);
  const setLocale = useGameStore((state) => state.setLocale);
  const toggleLocale = useGameStore((state) => state.toggleLocale);

  return {
    t: translations[locale],
    locale,
    setLocale,
    toggleLocale,
  };
}
