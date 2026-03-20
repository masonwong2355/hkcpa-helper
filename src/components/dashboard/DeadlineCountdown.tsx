'use client';

import { useMemo } from 'react';
import { rules } from '@/lib/rules';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconWarning } from '@/components/shared/Icons';

interface DeadlineCountdownProps {
  readonly shortfallHours: number | null;
}

export function DeadlineCountdown({ shortfallHours }: DeadlineCountdownProps) {
  const { t } = useLanguage();

  const countdown = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    if (currentMonth < 10) return null;

    const deadline = new Date(currentYear, rules.deadlineMonth - 1, rules.deadlineDay, 23, 59, 59);
    const diff = deadline.getTime() - now.getTime();

    if (diff <= 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    return { days, hours, deadline };
  }, []);

  if (!countdown) return null;

  const isUrgent = countdown.days <= 14;
  const isCritical = countdown.days <= 7;

  return (
    <div className={`rounded-lg border px-5 py-4 ${
      isCritical
        ? 'bg-err-bg border-err-edge'
        : isUrgent
          ? 'bg-warn-bg border-warn-edge'
          : 'bg-info-bg border-info-edge'
    }`}>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className={`text-2xl font-mono font-bold tabular-nums ${
            isCritical ? 'text-err' : isUrgent ? 'text-warn' : 'text-info'
          }`}>
            {countdown.days}
            <span className="text-sm font-normal ml-1">{t('deadline.days')}</span>
            {countdown.days <= 3 && (
              <>
                {' '}{countdown.hours}
                <span className="text-sm font-normal ml-1">{t('deadline.hrs')}</span>
              </>
            )}
          </div>
          <div>
            <p className={`text-sm font-semibold ${
              isCritical ? 'text-err' : isUrgent ? 'text-warn' : 'text-info'
            }`}>
              {t('deadline.title')}
            </p>
            <p className="text-[11px] text-txt-muted">
              {t('deadline.date', { day: String(rules.deadlineDay), year: String(new Date().getFullYear()) })}
            </p>
          </div>
        </div>

        {shortfallHours !== null && shortfallHours > 0 && (
          <div className="flex items-center gap-2 bg-surface/60 rounded px-3 py-2">
            <IconWarning className="w-4 h-4 text-warn flex-shrink-0" />
            <p className="text-xs text-txt-secondary">
              {t('deadline.shortfall', { value: shortfallHours.toFixed(1) })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
