'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

// Accordion FAQ — each item expands and collapses on click
export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: t.faq1q, a: t.faq1a },
    { q: t.faq2q, a: t.faq2a },
    { q: t.faq3q, a: t.faq3a },
    { q: t.faq4q, a: t.faq4a },
    { q: t.faq5q, a: t.faq5a },
  ];

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section className="py-20 px-6 bg-bg" id="faq">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-navy mb-10">{t.faqHeading}</h2>
        <div className="flex flex-col">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border">
              <div
                role="button"
                onClick={() => toggle(i)}
                className="flex items-center justify-between py-5 cursor-pointer select-none"
              >
                <span className="font-medium text-dark text-base pr-4">{faq.q}</span>
                <span className="text-muted text-2xl flex-shrink-0 font-light">
                  {open === i ? '−' : '+'}
                </span>
              </div>
              {open === i && (
                <p className="text-muted text-sm pb-5 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
