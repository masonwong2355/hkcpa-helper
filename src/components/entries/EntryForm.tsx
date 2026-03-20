'use client';

import { useState } from 'react';
import { CPDCategory } from '@/lib/types';
import { useCPDStore } from '@/hooks/useCPDStore';
import { Card } from '@/components/shared/Card';
import { Alert } from '@/components/shared/Alert';
import { useLanguage } from '@/contexts/LanguageContext';

export function EntryForm() {
  const { addEntry } = useCPDStore();
  const { t } = useLanguage();
  const [date, setDate] = useState('');
  const [hours, setHours] = useState('');
  const [type, setType] = useState<'verifiable' | 'non-verifiable'>('verifiable');
  const [category, setCategory] = useState<CPDCategory>('technical');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<readonly { field: string; message: string }[]>([]);
  const [success, setSuccess] = useState(false);

  const categoryKeys: CPDCategory[] = ['ethics', 'technical', 'management', 'professional-skills', 'other'];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);
    const result = addEntry({
      date,
      hours: parseFloat(hours) || 0,
      type,
      category,
      description: description.trim(),
    });
    if (result.length > 0) {
      setErrors(result);
      return;
    }
    setErrors([]);
    setSuccess(true);
    setDate('');
    setHours('');
    setType('verifiable');
    setCategory('technical');
    setDescription('');
    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <Card>
      <p className="section-label mb-1">{t('entryForm.label')}</p>
      <h2 className="text-lg font-display font-semibold text-txt mb-5">{t('entryForm.title')}</h2>

      {errors.length > 0 && (
        <div className="mb-4">
          <Alert variant="danger" title={t('entryForm.fixErrors')}>
            <ul className="list-disc list-inside space-y-0.5">
              {errors.map((err, i) => (
                <li key={i}>{err.message}</li>
              ))}
            </ul>
          </Alert>
        </div>
      )}

      {success && (
        <div className="mb-4">
          <Alert variant="success">{t('entryForm.success')}</Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="entry-date" className="block text-xs font-medium text-txt-secondary mb-1.5">{t('entryForm.date')}</label>
            <input id="entry-date" type="date" value={date} onChange={e => setDate(e.target.value)} className="input-field" required />
          </div>
          <div>
            <label htmlFor="entry-hours" className="block text-xs font-medium text-txt-secondary mb-1.5">{t('entryForm.hours')}</label>
            <input id="entry-hours" type="number" step="0.5" min="0.5" max="24" value={hours} onChange={e => setHours(e.target.value)} placeholder="e.g., 2.5" className="input-field font-mono" required />
          </div>
          <div>
            <label htmlFor="entry-type" className="block text-xs font-medium text-txt-secondary mb-1.5">{t('entryForm.type')}</label>
            <select id="entry-type" value={type} onChange={e => setType(e.target.value as 'verifiable' | 'non-verifiable')} className="input-field">
              <option value="verifiable">{t('entryForm.verifiable')}</option>
              <option value="non-verifiable">{t('entryForm.nonVerifiable')}</option>
            </select>
          </div>
          <div>
            <label htmlFor="entry-category" className="block text-xs font-medium text-txt-secondary mb-1.5">{t('entryForm.category')}</label>
            <select id="entry-category" value={category} onChange={e => setCategory(e.target.value as CPDCategory)} className="input-field">
              {categoryKeys.map(key => (
                <option key={key} value={key}>{t(`category.${key}`)}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="entry-description" className="block text-xs font-medium text-txt-secondary mb-1.5">{t('entryForm.description')}</label>
          <textarea id="entry-description" value={description} onChange={e => setDescription(e.target.value)} rows={2} maxLength={500} placeholder={t('entryForm.descPlaceholder')} className="input-field resize-none" />
          <p className="text-[10px] text-txt-faint font-mono mt-1">{description.length}/500</p>
        </div>

        <button type="submit" className="btn-primary">{t('entryForm.submit')}</button>
      </form>
    </Card>
  );
}
