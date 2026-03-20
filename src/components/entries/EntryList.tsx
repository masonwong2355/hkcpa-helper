'use client';

import { useState, useMemo } from 'react';
import { CPDCategory } from '@/lib/types';
import { useCPDStore } from '@/hooks/useCPDStore';
import { Card } from '@/components/shared/Card';
import { Badge } from '@/components/shared/Badge';
import { useLanguage } from '@/contexts/LanguageContext';

export function EntryList() {
  const { entries, deleteEntry } = useCPDStore();
  const { t } = useLanguage();
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => b.date.localeCompare(a.date)),
    [entries],
  );

  if (entries.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="text-3xl text-txt-faint mb-3 font-serif italic">{t('entryList.noEntries')}</div>
          <p className="text-txt-muted text-sm">{t('entryList.noEntriesDesc')}</p>
        </div>
      </Card>
    );
  }

  function handleDelete(id: string) {
    if (confirmDeleteId === id) {
      deleteEntry(id);
      setConfirmDeleteId(null);
    } else {
      setConfirmDeleteId(id);
    }
  }

  return (
    <Card>
      <div className="flex items-baseline justify-between mb-5">
        <div>
          <p className="section-label mb-1">{t('entryList.label')}</p>
          <h2 className="text-lg font-display font-semibold text-txt">{t('entryList.title')}</h2>
        </div>
        <span className="data-value text-sm text-txt-muted">{t('entryList.records', { count: entries.length })}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-edge-strong">
              <th className="text-left py-3 px-3 section-label font-semibold">{t('entryList.date')}</th>
              <th className="text-right py-3 px-3 section-label font-semibold">{t('entryList.hours')}</th>
              <th className="text-center py-3 px-3 section-label font-semibold">{t('entryList.type')}</th>
              <th className="text-left py-3 px-3 section-label font-semibold">{t('entryList.category')}</th>
              <th className="text-left py-3 px-3 section-label font-semibold">{t('entryList.description')}</th>
              <th className="text-center py-3 px-3 section-label font-semibold" />
            </tr>
          </thead>
          <tbody>
            {sortedEntries.map((entry, i) => (
              <tr
                key={entry.id}
                className={`border-b border-edge/40 hover:bg-surface-hover transition-colors ${
                  i % 2 === 1 ? 'bg-surface-alt/50' : ''
                }`}
              >
                <td className="py-3 px-3 font-mono text-txt-secondary text-xs">{entry.date}</td>
                <td className="py-3 px-3 text-right data-value font-semibold">{entry.hours.toFixed(1)}</td>
                <td className="py-3 px-3 text-center">
                  <Badge variant={entry.type === 'verifiable' ? 'success' : 'info'}>
                    {entry.type === 'verifiable' ? 'V' : 'NV'}
                  </Badge>
                </td>
                <td className="py-3 px-3 text-txt-secondary text-xs">{t(`category.${entry.category as CPDCategory}`)}</td>
                <td className="py-3 px-3 text-txt-muted text-xs max-w-[200px] truncate">{entry.description}</td>
                <td className="py-3 px-3 text-center">
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className={`text-[11px] font-mono px-2.5 py-1 rounded transition-all ${
                      confirmDeleteId === entry.id
                        ? 'bg-err text-white'
                        : 'text-txt-muted hover:text-err hover:bg-err-bg'
                    }`}
                  >
                    {confirmDeleteId === entry.id ? t('entryList.confirm') : t('entryList.del')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
