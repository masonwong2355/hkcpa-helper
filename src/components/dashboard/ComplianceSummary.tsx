'use client';

import { CycleCompliance } from '@/lib/types';
import { Card } from '@/components/shared/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconMedal } from '@/components/shared/Icons';

interface ComplianceSummaryProps {
  readonly compliance: CycleCompliance;
}

export function ComplianceSummary({ compliance }: ComplianceSummaryProps) {
  const { t } = useLanguage();
  const totalPct = Math.min((compliance.totalHours / compliance.requiredTotal) * 100, 100);

  return (
    <Card>
      {/* Status banner */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="section-label mb-1">{t('compliance.overallStatus')}</p>
          <div className="flex items-baseline gap-3">
            {compliance.isFullyCompliant && (
              <IconMedal className="w-7 h-7 text-ok" aria-label={t('compliance.compliantBadge')} />
            )}
            <span className={`text-2xl font-display font-bold ${
              compliance.isFullyCompliant ? 'text-ok' : 'text-err'
            }`}>
              {compliance.isFullyCompliant ? t('compliance.compliant') : t('compliance.notCompliant')}
            </span>
            <span className="text-xs text-txt-muted">
              {compliance.cycleStartYear}&ndash;{compliance.cycleEndYear}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="data-value text-3xl font-semibold">
            {compliance.totalHours.toFixed(1)}
            <span className="text-base text-txt-muted font-normal">/{compliance.requiredTotal}h</span>
          </p>
          <p className="text-[10px] uppercase tracking-widest text-txt-muted mt-0.5">{t('compliance.totalHours')}</p>
        </div>
      </div>

      {/* Main progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-txt-muted">{t('compliance.cycleProgress')}</span>
          <span className="data-value text-xs">{totalPct.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-surface-inset rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-full rounded-full animate-bar-fill ${
              compliance.isTotalCompliant
                ? 'bg-gradient-to-r from-ok/70 to-ok'
                : 'bg-gradient-to-r from-err/70 to-err'
            }`}
            style={{ width: `${totalPct}%` }}
          />
        </div>
        {!compliance.isTotalCompliant && (
          <p className="text-xs text-err mt-1.5 font-mono">
            {t('compliance.remaining', { value: (compliance.requiredTotal - compliance.totalHours).toFixed(1) })}
          </p>
        )}
      </div>

      {/* Three metric columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Verifiable per-year */}
        <div className="space-y-3">
          <p className="section-label">{t('compliance.annualVerifiable')}</p>
          {compliance.years.map(yr => (
            <div key={yr.year} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-txt-secondary">{yr.year}</span>
                <span className={`font-mono text-xs ${yr.isVerifiableCompliant ? 'text-ok' : 'text-err'}`}>
                  {yr.verifiableHours.toFixed(1)}/{yr.requiredVerifiable}h
                </span>
              </div>
              <div className="w-full bg-surface-inset rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full animate-bar-fill ${yr.isVerifiableCompliant ? 'bg-ok' : 'bg-err'}`}
                  style={{ width: `${Math.min((yr.verifiableHours / yr.requiredVerifiable) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Non-verifiable cap */}
        <div className="space-y-3">
          <p className="section-label">{t('compliance.nvCap')}</p>
          <div className="flex items-baseline gap-2">
            <span className="data-value text-2xl font-semibold">{compliance.totalNonVerifiable.toFixed(1)}</span>
            <span className="text-sm text-txt-muted">/ {compliance.nonVerifiableCap}h</span>
          </div>
          <div className="w-full bg-surface-inset rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full animate-bar-fill ${compliance.isNonVerifiableOverCap ? 'bg-warn' : 'bg-info'}`}
              style={{ width: `${Math.min((compliance.totalNonVerifiable / compliance.nonVerifiableCap) * 100, 100)}%` }}
            />
          </div>
          {compliance.isNonVerifiableOverCap && (
            <p className="text-xs text-warn font-mono">
              {t('compliance.exceedsCap', { value: (compliance.totalNonVerifiable - compliance.nonVerifiableCap).toFixed(1) })}
            </p>
          )}
        </div>

        {/* Quick stats */}
        <div className="space-y-3">
          <p className="section-label">{t('compliance.breakdown')}</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-1.5 border-b border-edge-subtle">
              <span className="text-xs text-txt-secondary">{t('compliance.verifiable')}</span>
              <span className="data-value text-sm">{compliance.totalVerifiable.toFixed(1)}h</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-edge-subtle">
              <span className="text-xs text-txt-secondary">{t('compliance.nonVerifiable')}</span>
              <span className="data-value text-sm">{compliance.totalNonVerifiable.toFixed(1)}h</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-xs text-txt-secondary">{t('compliance.requiredTotal')}</span>
              <span className="data-value text-sm">{compliance.requiredTotal}h</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
