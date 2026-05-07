'use client';

import { useLanguage } from '@/context/LanguageContext';

// What's on the TLC exam — topic list and map callout box
export default function ExamCoverage() {
  const { t } = useLanguage();

  const topics = [
    { label: t.topic1Label, note: t.topic1Note },
    { label: t.topic2Label, note: t.topic2Note },
    { label: t.topic3Label, note: t.topic3Note },
    { label: t.topic4Label, note: t.topic4Note },
    { label: t.topic5Label, note: t.topic5Note },
    { label: t.topic6Label, note: t.topic6Note },
  ];

  return (
    <section className="py-20 px-6 bg-white" id="exam">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-navy mb-3">{t.examHeading}</h2>
        <p className="text-muted mb-10">{t.examSub}</p>

        <ul className="flex flex-col gap-3 mb-10">
          {topics.map((topic, i) => (
            <li
              key={i}
              className="flex items-start gap-5 bg-bg rounded-xl px-6 py-4 border border-border"
            >
              <span className="text-yellow font-bold text-sm mt-0.5 w-5 flex-shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-medium text-dark">
                {topic.label}
                {topic.note && (
                  <span className="text-muted font-normal ml-2 text-sm">
                    — {topic.note}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>

        {/* Map callout */}
        <div className="bg-yellow rounded-2xl px-8 py-6 border border-yellow-dark/30">
          <p className="text-navy font-semibold text-base leading-relaxed">
            {t.mapCallout}
          </p>
        </div>
      </div>
    </section>
  );
}
