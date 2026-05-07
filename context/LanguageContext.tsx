'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, T, translations, langMeta } from '@/lib/translations';

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: T;
  dir: 'ltr' | 'rtl';
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

// Returns current language, translation object, and text direction
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}

// Wraps the app; shows LanguageSelect until a language is chosen
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language | null>(null);
  // Guard prevents the splash from flashing before localStorage is checked
  const [mounted, setMounted] = useState(false);

  // Restore persisted language choice from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tlc-lang') as Language | null;
    if (saved && saved in translations) {
      setLangState(saved as Language);
    }
    setMounted(true);
  }, []);

  // Persist choice and update html attributes
  const setLang = (next: Language) => {
    localStorage.setItem('tlc-lang', next);
    const { dir, htmlLang } = langMeta[next];
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;
    setLangState(next);
  };

  // Update html attributes when lang is restored from storage
  useEffect(() => {
    if (!lang) return;
    const { dir, htmlLang } = langMeta[lang];
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;
  }, [lang]);

  // Hold render until localStorage check is complete (avoids hydration mismatch)
  if (!mounted) return null;

  if (lang === null) {
    return <LanguageSplash onSelect={setLang} />;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang], dir: langMeta[lang].dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Inline splash so LanguageSelect doesn't need to import context (avoids circular dep)
function LanguageSplash({ onSelect }: { onSelect: (lang: Language) => void }) {
  const [selected, setSelected] = useState<Language>('en');

  const options: { value: Language; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
    { value: 'ru', label: 'Русский' },
    { value: 'bn', label: 'বাংলা' },
    { value: 'ar', label: 'العربية' },
  ];

  const t = translations[selected];
  const isRtl = langMeta[selected].dir === 'rtl';

  return (
    <div
      className="min-h-screen bg-navy flex items-center justify-center px-6"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-sm text-center">
        <span className="block text-white/30 text-sm font-semibold tracking-widest uppercase mb-8">
          TLC Exam Prep
        </span>

        <h1 className="text-4xl font-bold text-white mb-2">{t.welcome}</h1>
        <p className="text-white/60 text-base mb-8">{t.selectLanguage}</p>

        {/* Language dropdown */}
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value as Language)}
          className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-5 py-4 text-base mb-5 outline-none focus:border-yellow appearance-none cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-navy text-white">
              {opt.label}
            </option>
          ))}
        </select>

        {/* Continue button */}
        <button
          onClick={() => onSelect(selected)}
          className="w-full bg-yellow text-dark font-bold text-lg py-4 rounded-xl hover:bg-yellow-dark transition-colors min-h-14 cursor-pointer"
        >
          {t.continueCta}
        </button>
      </div>
    </div>
  );
}
