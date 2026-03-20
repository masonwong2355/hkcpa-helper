'use client';

import { CycleCompliance } from '@/lib/types';
import { Card } from '@/components/shared/Card';
import { Badge } from '@/components/shared/Badge';
import { useLanguage } from '@/contexts/LanguageContext';

interface YearBreakdownProps {
  readonly compliance: CycleCompliance;
}

export function YearBreakdown({ compliance }: YearBreakdownProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <p className="section-label mb-1">{t('yearBreakdown.detailedView')}</p>
      <h2 className="text-lg font-display font-semibold text-txt mb-5">{t('yearBreakdown.title')}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-edge-strong">
              <th className="text-left py-3 px-3 section-label font-semibold">{t('yearBreakdown.year')}</th>
              <th className="text-right py-3 px-3 section-label font-semibold">{t('yearBreakdown.total')}</th>
              <th className="text-right py-3 px-3 section-label font-semibold">{t('yearBreakdown.verifiable')}</th>
              <th className="text-right py-3 px-3 section-label font-semibold">{t('yearBreakdown.nonVerif')}</th>
              <th className="text-right py-3 px-3 section-label font-semibold">{t('yearBreakdown.reqV')}</th>
              <th className="text-center py-3 px-3 section-label font-semibold">{t('yearBreakdown.status')}</th>
            </tr>
          </thead>
          <tbody>
            {compliance.years.map((yr, i) => (
              <tr
                key={yr.year}
                className={`border-b border-edge/40 hover:bg-surface-hover transition-colors ${
                  i % 2 === 1 ? 'bg-surface-alt/50' : ''
                }`}
              >
                <td className="py-3.5 px-3 font-mono font-medium text-txt">{yr.year}</td>
                <td className="py-3.5 px-3 text-right data-value">{yr.totalHours.toFixed(1)}</td>
                <td className="py-3.5 px-3 text-right data-value">{yr.verifiableHours.toFixed(1)}</td>
                <td className="py-3.5 px-3 text-right data-value text-txt-secondary">{yr.nonVerifiableHours.toFixed(1)}</td>
                <td className="py-3.5 px-3 text-right data-value text-txt-muted">{yr.requiredVerifiable}</td>
                <td className="py-3.5 px-3 text-center">
                  <Badge variant={yr.isVerifiableCompliant ? 'success' : 'danger'}>
                    {yr.isVerifiableCompliant ? t('yearBreakdown.pass') : t('yearBreakdown.fail')}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-accent/20">
              <td className="py-3.5 px-3 font-display font-semibold text-accent">{t('yearBreakdown.total')}</td>
              <td className="py-3.5 px-3 text-right data-value font-semibold text-accent">{compliance.totalHours.toFixed(1)}</td>
              <td className="py-3.5 px-3 text-right data-value font-semibold">{compliance.totalVerifiable.toFixed(1)}</td>
              <td className="py-3.5 px-3 text-right data-value text-txt-secondary">{compliance.totalNonVerifiable.toFixed(1)}</td>
              <td className="py-3.5 px-3 text-right data-value text-txt-muted">{compliance.requiredTotal}</td>
              <td className="py-3.5 px-3 text-center">
                <Badge variant={compliance.isFullyCompliant ? 'success' : 'danger'}>
                  {compliance.isFullyCompliant ? t('yearBreakdown.pass') : t('yearBreakdown.fail')}
                </Badge>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  );
}
