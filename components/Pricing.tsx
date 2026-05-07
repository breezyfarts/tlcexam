'use client';

import { useLanguage } from '@/context/LanguageContext';
import BuyButton from './BuyButton';

// Pricing card with feature list and buy CTA
export default function Pricing() {
  const { t } = useLanguage();

  const features = [t.pricingFeat1, t.pricingFeat2, t.pricingFeat3, t.pricingFeat4];

  return (
    <section className="py-20 px-6 bg-white" id="pricing">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="text-4xl font-bold text-navy mb-12">{t.pricingHeading}</h2>

        {/* Pricing card */}
        <div className="bg-bg rounded-3xl border-2 border-navy p-10 shadow-lg">
          <div className="text-6xl font-bold text-navy mb-1">$24.99</div>
          <p className="text-muted text-sm mb-8">{t.pricingSub}</p>

          <ul className="flex flex-col gap-3 mb-10 text-left">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-dark text-sm">
                <span className="w-4 h-4 rounded-full bg-navy flex-shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>

          <BuyButton className="w-full bg-yellow text-dark font-bold text-lg py-5 px-8 rounded-xl hover:bg-yellow-dark transition-colors min-h-16 cursor-pointer" />
        </div>
      </div>
    </section>
  );
}
