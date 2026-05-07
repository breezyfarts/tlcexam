'use client';

import { useLanguage } from '@/context/LanguageContext';

// Routes to the order summary page before checkout
export default function BuyButton({ className }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <a href="/order" className={className}>
      {t.buyCta}
    </a>
  );
}
