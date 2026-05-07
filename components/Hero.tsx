'use client';

import { useLanguage } from '@/context/LanguageContext';
import BuyButton from './BuyButton';

// Hero section — NYC taxi photo background with dark overlay for readability
export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      className="relative text-white py-28 px-6 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/hero-bg.webp')", backgroundPosition: "center bottom" }}
    >
      {/* Dark overlay so text stays readable over the photo */}
      <div className="absolute inset-0 bg-navy/75" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            {t.heroHeadline}{' '}
            <span className="text-yellow">{t.heroHighlight}</span>
          </h1>
          <p className="text-lg text-white/80 mb-4">{t.heroSub1}</p>
          <p className="text-lg text-white/80 mb-10">{t.heroSub2}</p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <BuyButton className="bg-yellow text-dark font-bold text-base px-8 py-4 rounded-xl hover:bg-yellow-dark transition-colors min-h-14 cursor-pointer" />
            <a
              href="#email-capture"
              className="border-2 border-white/40 text-white font-semibold text-base px-8 py-4 rounded-xl hover:bg-white/10 transition-colors min-h-14 flex items-center justify-center text-center"
            >
              {t.freeCta}
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span className="w-2 h-2 rounded-full bg-yellow flex-shrink-0" />
              {t.badge1}
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span className="w-2 h-2 rounded-full bg-yellow flex-shrink-0" />
              {t.badge2}
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span className="w-2 h-2 rounded-full bg-yellow flex-shrink-0" />
              {t.badge3}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
