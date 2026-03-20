'use client';

import { RULES_LAST_UPDATED } from '@/lib/constants';
import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-edge mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="gold-line mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left space-y-1">
            <p className="text-xs text-txt-muted leading-relaxed max-w-lg">
              {t('footer.disclaimer')}
            </p>
            <p className="text-[10px] text-txt-faint font-mono">
              {t('footer.rulesDate', { date: RULES_LAST_UPDATED })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-ok animate-glow-pulse" />
            <span className="text-[10px] uppercase tracking-[0.15em] text-txt-muted">
              {t('footer.privacyFirst')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
