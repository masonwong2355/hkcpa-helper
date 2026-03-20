'use client';

import { Card } from '@/components/shared/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconCheckCircle } from '@/components/shared/Icons';

const MISTAKE_NUMBERS = ['1', '2', '3', '4', '5'] as const;

export function TopMistakes() {
  const { t } = useLanguage();

  return (
    <Card>
      <div className="space-y-8">
        <div>
          <p className="section-label mb-1">{t('mistakes.label')}</p>
          <h2 className="text-xl font-display font-bold text-txt">
            {t('mistakes.title')}
          </h2>
          <p className="text-sm text-txt-muted mt-2 leading-relaxed">
            {t('mistakes.desc')}
          </p>
        </div>

        <div className="space-y-6">
          {MISTAKE_NUMBERS.map((num) => (
            <div
              key={num}
              className="flex gap-4 group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded bg-accent/10 flex items-center justify-center">
                <span className="text-sm font-mono font-bold text-accent">
                  0{num}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-txt mb-1.5 group-hover:text-accent transition-colors">
                  {t(`mistakes.${num}.title`)}
                </h3>
                <p className="text-xs text-txt-muted leading-relaxed mb-2">
                  {t(`mistakes.${num}.desc`)}
                </p>
                <div className="flex items-start gap-2 bg-surface-inset rounded px-3 py-2 border border-edge-subtle">
                  <IconCheckCircle className="w-3.5 h-3.5 text-ok flex-shrink-0 mt-0.5" />
                  <p className="text-[11px] text-txt-secondary leading-relaxed">
                    {t(`mistakes.${num}.tip`)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-edge pt-4">
          <p className="text-[10px] text-txt-faint text-center leading-relaxed">
            {t('mistakes.footer')}
          </p>
        </div>
      </div>
    </Card>
  );
}
