'use client';

import { Card } from '@/components/shared/Card';
import { AFFILIATE_COURSES, AffiliateCourse } from '@/lib/affiliate-data';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconExternalLink, IconFire } from '@/components/shared/Icons';

interface AffiliateCoursesProps {
  readonly shortfallHours?: number | null;
}

function CourseCard({ course, verifiableLabel, externalLinkLabel }: { readonly course: AffiliateCourse; readonly verifiableLabel: string; readonly externalLinkLabel: string }) {
  return (
    <a
      href={course.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-lg border border-edge-subtle bg-surface-alt/50 hover:bg-surface-hover hover:border-edge transition-all group"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-[10px] font-mono text-accent uppercase tracking-wider">
            {course.provider}
          </span>
          {course.badge && (
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold border border-accent/20 flex items-center gap-1">
              <IconFire className="w-3 h-3" />
              {course.badge}
            </span>
          )}
        </div>
        <h4 className="text-sm font-semibold text-txt group-hover:text-accent transition-colors mb-1.5 leading-snug flex items-center gap-1.5">
          {course.title}
          <IconExternalLink className="w-3.5 h-3.5 text-txt-faint group-hover:text-accent transition-colors flex-shrink-0" aria-label={externalLinkLabel} />
        </h4>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="font-mono text-ok">{course.hours}h {verifiableLabel}</span>
          <span className="text-txt-faint">&middot;</span>
          <span className="font-semibold text-txt-secondary">{course.price}</span>
          {course.originalPrice && (
            <span className="text-txt-faint line-through text-[10px]">{course.originalPrice}</span>
          )}
        </div>
      </div>
    </a>
  );
}

export function AffiliateCourses({ shortfallHours }: AffiliateCoursesProps) {
  const { t } = useLanguage();
  const hasShortfall = shortfallHours != null && shortfallHours > 0;

  const sortedCourses = hasShortfall
    ? [...AFFILIATE_COURSES].sort((a, b) => {
        const aFits = a.hours <= shortfallHours! ? 1 : 0;
        const bFits = b.hours <= shortfallHours! ? 1 : 0;
        if (aFits !== bFits) return bFits - aFits;
        if (a.badge && !b.badge) return -1;
        if (!a.badge && b.badge) return 1;
        return 0;
      })
    : AFFILIATE_COURSES;

  return (
    <Card>
      <div className="space-y-5">
        <div>
          <p className="section-label mb-1">{t('affiliateCourses.label')}</p>
          <h2 className="text-lg font-display font-bold text-txt">
            {hasShortfall
              ? t('affiliateCourses.shortfallTitle', { value: shortfallHours!.toFixed(1) })
              : t('affiliateCourses.defaultTitle')}
          </h2>
          {hasShortfall && (
            <p className="text-sm text-warn mt-1.5">
              {t('affiliateCourses.shortfallDesc', { value: shortfallHours!.toFixed(1) })}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sortedCourses.slice(0, hasShortfall ? 4 : 6).map(course => (
            <CourseCard key={course.id} course={course} verifiableLabel={t('affiliateCourses.verifiable')} externalLinkLabel={t('icon.externalLink')} />
          ))}
        </div>

        <p className="text-[10px] text-txt-faint text-center">
          {t('affiliateCourses.sponsored')}
        </p>
      </div>
    </Card>
  );
}
