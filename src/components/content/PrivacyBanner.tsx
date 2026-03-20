'use client';

import { Card } from '@/components/shared/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconLock } from '@/components/shared/Icons';

export function PrivacyBanner() {
  const { t } = useLanguage();

  return (
    <Card>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-ok-bg border border-ok-edge flex items-center justify-center flex-shrink-0">
          <IconLock className="w-5 h-5 text-ok" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-display font-semibold text-txt mb-1">
            {t('privacy.title')}
          </h3>
          <p className="text-xs text-txt-muted leading-relaxed">
            {t('privacy.desc')}
          </p>
        </div>
      </div>
    </Card>
  );
}
