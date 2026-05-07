'use client';

import { useLanguage } from '@/context/LanguageContext';

// Three-card grid showing who benefits from the guide
export default function WhoIsThisFor() {
  const { t } = useLanguage();

  const cards = [
    { num: '01', title: t.card1Title, text: t.card1Text },
    { num: '02', title: t.card2Title, text: t.card2Text },
    { num: '03', title: t.card3Title, text: t.card3Text },
  ];

  return (
    <section className="py-20 px-6 bg-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-navy mb-12 text-center">
          {t.whoHeading}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.num}
              className="bg-white rounded-2xl border border-border p-8 flex flex-col gap-4 shadow-sm"
            >
              <span className="text-4xl font-bold text-yellow">{card.num}</span>
              <h3 className="text-lg font-bold text-navy">{card.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
