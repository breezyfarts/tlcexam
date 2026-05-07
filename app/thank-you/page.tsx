'use client';

import { useLanguage } from '@/context/LanguageContext';

// Post-purchase confirmation page — shown after successful Stripe checkout
export default function ThankYou() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center px-6">
      <div className="max-w-lg text-center text-white">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-4xl font-bold mb-4">{t.thankYouHeading}</h1>
        <p className="text-white/70 text-lg mb-10">{t.thankYouText}</p>
        <a
          href="/"
          className="inline-block bg-yellow text-dark font-bold px-8 py-4 rounded-xl hover:bg-yellow-dark transition-colors"
        >
          {t.thankYouBtn}
        </a>
      </div>
    </div>
  );
}
