'use client';

import { useState, useRef } from 'react';
import { useSettings } from '@/hooks/useSettings';
import { Card } from '@/components/shared/Card';
import { Alert } from '@/components/shared/Alert';
import { useLanguage } from '@/contexts/LanguageContext';
import { exportToExcel, importFromExcel } from '@/lib/excel-export';
import { IconDownload } from '@/components/shared/Icons';

export function DataManagement() {
  const { importAllData, importParsedData, clearAll } = useSettings();
  const { t } = useLanguage();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [importStatus, setImportStatus] = useState<'success' | 'error' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');

    if (isExcel) {
      const reader = new FileReader();
      reader.onload = event => {
        try {
          const buffer = event.target?.result as ArrayBuffer;
          const { entries, settings } = importFromExcel(buffer);
          importParsedData(entries, settings);
          setImportStatus('success');
        } catch {
          setImportStatus('error');
        }
        setTimeout(() => setImportStatus(null), 3000);
      };
      reader.readAsArrayBuffer(file);
    } else {
      const reader = new FileReader();
      reader.onload = event => {
        try {
          importAllData(event.target?.result as string);
          setImportStatus('success');
        } catch {
          setImportStatus('error');
        }
        setTimeout(() => setImportStatus(null), 3000);
      };
      reader.readAsText(file);
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function handleClear() {
    if (showClearConfirm) {
      clearAll();
      setShowClearConfirm(false);
    } else {
      setShowClearConfirm(true);
    }
  }

  return (
    <Card>
      <p className="section-label mb-1">{t('data.label')}</p>
      <h2 className="text-lg font-display font-semibold text-txt mb-5">{t('data.title')}</h2>

      {importStatus === 'success' && <div className="mb-4"><Alert variant="success">{t('data.importSuccess')}</Alert></div>}
      {importStatus === 'error' && <div className="mb-4"><Alert variant="danger">{t('data.importError')}</Alert></div>}

      <div className="flex flex-wrap gap-3">
        <button onClick={exportToExcel} className="btn-primary flex items-center gap-2">
          <IconDownload className="w-3.5 h-3.5" />
          {t('data.exportExcel')}
        </button>
        <label className="btn-secondary cursor-pointer">
          {t('data.importExcel')}
          <input ref={fileInputRef} type="file" accept=".xlsx,.xls,.json" onChange={handleImport} className="hidden" />
        </label>
        <button
          onClick={handleClear}
          className={showClearConfirm ? 'btn-primary !bg-err hover:!bg-err/80' : 'btn-danger'}
        >
          {showClearConfirm ? t('data.confirmClear') : t('data.clearAll')}
        </button>
      </div>
      {showClearConfirm && (
        <p className="text-xs text-err mt-3 font-mono">{t('data.clearWarning')}</p>
      )}
    </Card>
  );
}
