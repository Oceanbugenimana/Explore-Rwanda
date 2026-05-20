import { createContext, useContext, useState } from 'react';
import { translations, defaultLang } from '../i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem('rw_lang') || defaultLang
  );

  const changeLang = (code) => {
    setLang(code);
    localStorage.setItem('rw_lang', code);
  };

  const t = translations[lang] || translations[defaultLang];

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
