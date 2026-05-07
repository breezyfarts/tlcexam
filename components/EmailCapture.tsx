'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

// Email capture form — POSTs to /api/subscribe and shows inline success message
export default function EmailCapture() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async () => {
    if (!email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('subscribe failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-20 px-6 bg-navy text-white" id="email-capture">
      <div className="max-w-lg mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">{t.emailHeading}</h2>
        <p className="text-white/70 mb-10 text-base">{t.emailSub}</p>

        {status === 'success' ? (
          <div className="bg-white/10 border border-white/20 rounded-2xl px-8 py-6 text-white text-base font-medium">
            {t.emailSuccess}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-white placeholder:text-white/40 text-base outline-none focus:border-yellow transition-colors"
            />
            <button
              onClick={handleSubmit}
              disabled={status === 'loading'}
              className="bg-yellow text-dark font-bold px-8 py-4 rounded-xl hover:bg-yellow-dark transition-colors disabled:opacity-60 min-h-14 cursor-pointer whitespace-nowrap"
            >
              {status === 'loading' ? t.emailLoading : t.emailBtn}
            </button>
          </div>
        )}

        {status === 'error' && (
          <p className="text-red-400 text-sm mt-4">{t.emailError}</p>
        )}
      </div>
    </section>
  );
}
