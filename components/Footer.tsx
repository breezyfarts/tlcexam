'use client';

import { useLanguage } from '@/context/LanguageContext';

// Site footer with wordmark, navigation links, and legal disclaimer
export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-dark text-white py-12 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-8 border-b border-white/10">
          <span className="font-bold text-xl text-white">{t.brandName}</span>
          <div className="flex flex-wrap gap-6 text-sm text-white/60">
            <a href="#" className="hover:text-white transition-colors">{t.privacyPolicy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.refundPolicy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.contact}</a>
          </div>
          <span className="text-white/40 text-sm">{t.copyright}</span>
        </div>

        {/* Legal disclaimer */}
        <p className="text-white/30 text-xs leading-relaxed max-w-3xl">
          {t.disclaimer}
        </p>

      </div>
    </footer>
  );
}
