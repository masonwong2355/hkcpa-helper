'use client';

import { CycleCompliance } from '@/lib/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconWarning } from '@/components/shared/Icons';

interface CourseBannerProps {
  readonly compliance: CycleCompliance;
  readonly memberType: 'practising' | 'non-practising';
}

export function CourseBanner({ compliance, memberType }: CourseBannerProps) {
  const { t } = useLanguage();
  const deficientYears = compliance.years.filter(yr => !yr.isVerifiableCompliant);
  if (deficientYears.length === 0) return null;

  const currentYear = new Date().getFullYear();
  const currentYearDeficient = deficientYears.find(yr => yr.year === currentYear);
  const shortage = currentYearDeficient
    ? (currentYearDeficient.requiredVerifiable - currentYearDeficient.verifiableHours).toFixed(1)
    : null;

  const isPractising = memberType === 'practising';

  const courses = isPractising
    ? [
        { name: 'Auditing & Assurance Standards Updates', hours: '5-10h' },
        { name: 'Hong Kong Taxation Advanced Workshop', hours: '8h' },
        { name: 'Anti-Money Laundering CPD Programme', hours: '3h' },
      ]
    : [
        { name: 'Online Ethics & Professional Standards', hours: '5h' },
        { name: 'Financial Reporting Updates Webinar', hours: '3h' },
        { name: 'Management & Leadership Skills Programme', hours: '6h' },
      ];

  return (
    <div className="card-surface border-warn-edge bg-warn-bg p-5">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded bg-warn/10 flex items-center justify-center flex-shrink-0 mt-0.5">
          <IconWarning className="w-4 h-4 text-warn" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-warn mb-1">{t('courseBanner.title')}</p>
          <p className="text-xs text-warn/70 mb-4">
            {shortage
              ? t('courseBanner.shortageMsg', { value: shortage, year: currentYear })
              : t('courseBanner.deficientMsg', { count: deficientYears.length })}
          </p>

          <div className="bg-surface-inset rounded p-4 border border-edge-subtle">
            <p className="section-label mb-3">
              {isPractising ? t('courseBanner.practisingLabel') : t('courseBanner.nonPractisingLabel')}
            </p>
            <div className="space-y-2">
              {courses.map(course => (
                <div key={course.name} className="flex items-center justify-between gap-3">
                  <span className="text-xs text-txt-secondary">{course.name}</span>
                  <span className="text-[10px] font-mono text-accent whitespace-nowrap">{course.hours} {t('courseBanner.verifiable')}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-txt-faint mt-3">
              {t('courseBanner.visitHkicpa')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
