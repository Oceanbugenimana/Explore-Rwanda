import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useLang } from '../context/LanguageContext';

export default function Hero({ onSearch }) {
  const { t } = useLang();
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1593069567131-53a0614dde1d?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Animated overlay shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6 text-sm font-medium">
          <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
          {t.hero.badge}
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {t.hero.title1}{' '}
          <span className="text-secondary">{t.hero.title2}</span>
          <br />
          {t.hero.title3}
        </h1>

        <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t.hero.subtitle}
        </p>

        {/* Search Box */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center bg-white rounded-xl shadow-2xl overflow-hidden max-w-xl mx-auto mb-8"
        >
          <FaSearch className="ml-4 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.hero.searchPlaceholder}
            className="flex-1 px-4 py-4 text-gray-800 outline-none text-sm"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dark text-white px-6 py-4 font-medium text-sm transition-colors flex-shrink-0"
          >
            {t.hero.search}
          </button>
        </form>

        {/* Quick Stats */}
        <div className="flex flex-wrap justify-center gap-8 text-center">
          {[
            { value: '5+', label: t.hero.stats.parks },
            { value: '50+', label: t.hero.stats.accommodations },
            { value: '1000+', label: t.hero.stats.travelers },
            { value: '4.9★', label: t.hero.stats.rating },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold text-secondary">{stat.value}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 text-xs animate-bounce">
        <span>{t.hero.scroll}</span>
        <div className="w-0.5 h-8 bg-white/30 rounded-full" />
      </div>
    </section>
  );
}
