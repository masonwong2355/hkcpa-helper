'use client';

import { CycleCompliance, CPDEntry } from '@/lib/types';
import { generateCompliancePDF } from '@/lib/pdf-generator';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconDownload } from '@/components/shared/Icons';

interface PDFExportButtonProps {
  readonly compliance: CycleCompliance;
  readonly entries: readonly CPDEntry[];
}

export function PDFExportButton({ compliance, entries }: PDFExportButtonProps) {
  const { t } = useLanguage();

  return (
    <button onClick={() => generateCompliancePDF(compliance, entries)} className="btn-primary flex items-center gap-2">
      <IconDownload aria-label={t('icon.download')} />
      <span className="text-xs font-semibold">{t('export.pdf')}</span>
    </button>
  );
}
