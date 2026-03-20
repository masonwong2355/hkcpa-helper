'use client';

import { useState } from 'react';
import { Card } from '@/components/shared/Card';
import { PROFESSIONAL_SERVICES } from '@/lib/affiliate-data';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconCheck } from '@/components/shared/Icons';

const STORAGE_KEY = 'cpd-tracker-lead-submissions';

interface LeadFormState {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly serviceId: string;
  readonly message: string;
}

const INITIAL_FORM: LeadFormState = {
  name: '',
  email: '',
  phone: '',
  serviceId: '',
  message: '',
};

export function LeadGenForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<LeadFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleChange(field: keyof LeadFormState, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.serviceId) {
      setError(t('leadGen.validationRequired'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(t('leadGen.validationEmail'));
      return;
    }

    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      const existing = Array.isArray(raw) ? raw : [];
      const submission = { ...form, submittedAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, submission]));
      setSubmitted(true);
    } catch {
      setError(t('leadGen.submitError'));
    }
  }

  if (submitted) {
    return (
      <Card>
        <div className="text-center py-6">
          <div className="w-12 h-12 rounded-full bg-ok-bg border border-ok-edge flex items-center justify-center mx-auto mb-4">
            <IconCheck className="w-6 h-6 text-ok" />
          </div>
          <p className="text-txt font-display font-semibold mb-1">{t('leadGen.submitted')}</p>
          <p className="text-txt-muted text-sm">
            {t('leadGen.submittedDesc')}
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="space-y-5">
        <div>
          <p className="section-label mb-1">{t('leadGen.label')}</p>
          <h2 className="text-lg font-display font-bold text-txt">
            {t('leadGen.title')}
          </h2>
          <p className="text-xs text-txt-muted mt-1.5 leading-relaxed">
            {t('leadGen.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROFESSIONAL_SERVICES.map(svc => (
            <div
              key={svc.id}
              className={`rounded-lg border p-4 transition-all cursor-pointer ${
                form.serviceId === svc.id
                  ? 'border-accent bg-accent/5'
                  : 'border-edge-subtle bg-surface-alt/50 hover:border-edge'
              }`}
              onClick={() => handleChange('serviceId', svc.id)}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-3 h-3 rounded-full border-2 flex items-center justify-center ${
                  form.serviceId === svc.id ? 'border-accent' : 'border-edge-strong'
                }`}>
                  {form.serviceId === svc.id && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                </div>
                <span className="text-[10px] font-mono text-accent uppercase tracking-wider">
                  {svc.provider}
                </span>
              </div>
              <h4 className="text-sm font-semibold text-txt mb-1">{svc.service}</h4>
              <p className="text-[11px] text-txt-muted leading-relaxed">{svc.description}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 border-t border-edge pt-5">
          <p className="text-xs font-medium text-txt-secondary">{t('leadGen.yourDetails')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="lead-name" className="block text-[10px] font-medium text-txt-muted mb-1">{t('leadGen.name')}</label>
              <input
                id="lead-name"
                type="text"
                value={form.name}
                onChange={e => handleChange('name', e.target.value)}
                maxLength={100}
                className="input-field"
                placeholder={t('leadGen.namePlaceholder')}
                required
              />
            </div>
            <div>
              <label htmlFor="lead-email" className="block text-[10px] font-medium text-txt-muted mb-1">{t('leadGen.email')}</label>
              <input
                id="lead-email"
                type="email"
                value={form.email}
                onChange={e => handleChange('email', e.target.value)}
                maxLength={254}
                className="input-field"
                placeholder={t('leadGen.emailPlaceholder')}
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="lead-phone" className="block text-[10px] font-medium text-txt-muted mb-1">{t('leadGen.phone')}</label>
            <input
              id="lead-phone"
              type="tel"
              value={form.phone}
              onChange={e => handleChange('phone', e.target.value)}
              maxLength={20}
              className="input-field"
              placeholder={t('leadGen.phonePlaceholder')}
            />
          </div>
          <div>
            <label htmlFor="lead-message" className="block text-[10px] font-medium text-txt-muted mb-1">{t('leadGen.message')}</label>
            <textarea
              id="lead-message"
              value={form.message}
              onChange={e => handleChange('message', e.target.value)}
              maxLength={1000}
              className="input-field min-h-[80px] resize-y"
              placeholder={t('leadGen.messagePlaceholder')}
              rows={3}
            />
          </div>

          {error && <p className="text-xs text-err font-mono">{error}</p>}

          <button type="submit" className="btn-primary w-full sm:w-auto">
            {t('leadGen.submit')}
          </button>

          <p className="text-[10px] text-txt-faint">
            {t('leadGen.privacy')}
          </p>
        </form>
      </div>
    </Card>
  );
}
