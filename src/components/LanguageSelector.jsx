import { useRef, useEffect, useState } from 'react';
import { FaGlobe, FaTimes, FaCheck } from 'react-icons/fa';
import { useLang } from '../context/LanguageContext';

const languages = [
  { code: 'en', label: 'English',     nativeLabel: 'English',    flag: '🇬🇧' },
  { code: 'rw', label: 'Kinyarwanda', nativeLabel: 'Ikinyarwanda', flag: '🇷🇼' },
  { code: 'fr', label: 'Français',    nativeLabel: 'Français',   flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch',     nativeLabel: 'Deutsch',    flag: '🇩🇪' },
];

export default function LanguageSelector() {
  const { lang, changeLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = languages.find((l) => l.code === lang) || languages[0];

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40" ref={ref}>
      {/* Options panel */}
      <div
        className={`absolute bottom-14 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-200 origin-bottom-right ${
          open
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
        style={{ minWidth: '200px' }}
      >
        {/* Header */}
        <div className="px-4 py-3 bg-primary flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaGlobe className="text-white/80" size={12} />
            <span className="text-xs font-semibold text-white uppercase tracking-wider">Language</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-white/70 hover:text-white transition-colors"
          >
            <FaTimes size={12} />
          </button>
        </div>

        {/* Language options */}
        <div className="py-1">
          {languages.map((language) => {
            const isActive = lang === language.code;
            return (
              <button
                key={language.code}
                onClick={() => { changeLang(language.code); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl leading-none">{language.flag}</span>
                <div className="flex-1 text-left">
                  <div className={`font-medium text-sm ${isActive ? 'text-primary' : 'text-gray-800'}`}>
                    {language.nativeLabel}
                  </div>
                  {language.nativeLabel !== language.label && (
                    <div className="text-xs text-gray-400">{language.label}</div>
                  )}
                </div>
                {isActive && (
                  <FaCheck size={11} className="text-primary flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className={`w-12 h-12 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
          open ? 'bg-primary-dark' : 'bg-primary hover:bg-primary-dark'
        }`}
        aria-label="Select language"
        title={`Language: ${current.label}`}
      >
        {open ? (
          <FaTimes size={15} />
        ) : (
          <span className="text-lg leading-none">{current.flag}</span>
        )}
      </button>
    </div>
  );
}
