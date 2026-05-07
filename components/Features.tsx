'use client';

import { useLanguage } from '@/context/LanguageContext';

// 4-feature differentiator grid — 2 columns on desktop, stacked on mobile
export default function Features() {
  const { t } = useLanguage();

  const features = [
    { title: t.feat1Title, text: t.feat1Text },
    { title: t.feat2Title, text: t.feat2Text },
    { title: t.feat3Title, text: t.feat3Text },
    { title: t.feat4Title, text: t.feat4Text },
  ];

  return (
    <section className="py-20 px-6 bg-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-navy mb-12">{t.featuresHeading}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl border border-border p-8 shadow-sm"
            >
              <h3 className="font-bold text-navy text-lg mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
