'use client';

import { useMemo } from 'react';
import { Card } from '@/components/shared/Card';
import { CycleCompliance, AdditionalQualification } from '@/lib/types';
import { crossRecognition } from '@/lib/rules';

interface MultiQualificationProps {
  readonly compliance: CycleCompliance;
  readonly qualifications: readonly AdditionalQualification[];
}

interface QualificationStatus {
  readonly key: string;
  readonly name: string;
  readonly fullName: string;
  readonly annualRequired: number;
  readonly eligibleHours: number;
  readonly isMet: boolean;
  readonly note: string;
}

export function MultiQualification({ compliance, qualifications }: MultiQualificationProps) {
  const statuses = useMemo((): readonly QualificationStatus[] => {
    if (qualifications.length === 0) return [];

    // Use the most recent year for annual comparison
    const currentYear = new Date().getFullYear();
    const yearData = compliance.years.find(yr => yr.year === currentYear)
      ?? compliance.years[compliance.years.length - 1];

    if (!yearData) return [];

    const results: QualificationStatus[] = [];
    for (const q of qualifications) {
      const cr = crossRecognition[q];
      if (!cr) continue;

      // Estimate eligible hours: verifiable hours in categories that cross-qualify
      // Since we don't track per-category hours in compliance, use total verifiable as an approximation
      const eligibleHours = yearData.verifiableHours;

      results.push({
        key: q,
        name: cr.name,
        fullName: cr.fullName,
        annualRequired: cr.annualRequired,
        eligibleHours,
        isMet: eligibleHours >= cr.annualRequired,
        note: cr.recognitionNote,
      });
    }
    return results;
  }, [compliance, qualifications]);

  if (statuses.length === 0) return null;

  return (
    <Card>
      <p className="section-label mb-1">多重專業資格聯動</p>
      <h3 className="text-base font-display font-semibold text-txt mb-4">
        Cross-Recognition Status
      </h3>

      <div className="space-y-3">
        {statuses.map(s => {
          const pct = Math.min(100, (s.eligibleHours / s.annualRequired) * 100);
          return (
            <div key={s.key} className="rounded-lg border border-edge bg-surface-alt/50 p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2 py-0.5 rounded">
                    {s.name}
                  </span>
                  <span className="text-sm font-medium text-txt">{s.fullName}</span>
                </div>
                <span className={`text-xs font-semibold ${s.isMet ? 'text-ok' : 'text-warn'}`}>
                  {s.isMet ? 'Met' : 'Not Yet'}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <div className="flex-1 h-2 bg-surface-inset rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      s.isMet ? 'bg-ok' : 'bg-warn'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-txt-secondary tabular-nums whitespace-nowrap">
                  {s.eligibleHours.toFixed(1)} / {s.annualRequired}h
                </span>
              </div>

              <p className="text-[10px] text-txt-muted leading-relaxed">
                {s.note}
              </p>
            </div>
          );
        })}
      </div>

      <p className="text-[10px] text-txt-faint mt-3 leading-relaxed">
        Cross-recognition is estimated based on verifiable CPD hours. Actual eligibility depends on the specific activity and the receiving body&rsquo;s criteria.
      </p>
    </Card>
  );
}
