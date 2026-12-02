import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import translations from '../i18n/translations.js';

const SettingsContext = createContext(null);

export const LANGUAGES = [
  { code: 'en', label: 'English', dir: 'ltr', locale: 'en-US' },
  // "nu-latn" keeps Western digits so numbers in tables and charts stay easy to scan.
  { code: 'ar', label: 'العربية', dir: 'rtl', locale: 'ar-u-nu-latn' },
];

const systemTheme = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('hn.theme', systemTheme);
  const [lang, setLang] = useLocalStorage('hn.lang', 'en');
  const language = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.dir;
  }, [language]);

  const t = useCallback(
    (key, vars) => {
      let text = translations[language.code]?.[key] ?? translations.en[key] ?? key;
      if (vars) for (const k of Object.keys(vars)) text = text.replaceAll(`{${k}}`, vars[k]);
      return text;
    },
    [language],
  );

  const value = useMemo(() => {
    const number = (n, opts) => new Intl.NumberFormat(language.locale, opts).format(n);
    return {
      theme,
      toggleTheme: () => setTheme((th) => (th === 'dark' ? 'light' : 'dark')),
      lang: language.code,
      setLang,
      dir: language.dir,
      t,
      number,
      money: (n, currency = 'USD') =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(n),
      date: (iso) =>
        new Intl.DateTimeFormat(language.locale, { dateStyle: 'medium' }).format(new Date(iso)),
    };
  }, [theme, language, setTheme, setLang, t]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
};
