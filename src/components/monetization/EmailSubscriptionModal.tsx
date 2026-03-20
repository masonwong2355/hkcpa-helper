'use client';

import { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconCheck } from '@/components/shared/Icons';

interface EmailSubscriptionModalProps {
  readonly onClose: () => void;
}

const STORAGE_KEY = 'cpd-tracker-email-subscription';

export function EmailSubscriptionModal({ onClose }: EmailSubscriptionModalProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [options, setOptions] = useState({ annualReminder: true, freeResources: false });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleToggle(key: keyof typeof options) {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t('emailSub.validationEmail'));
      return;
    }
    if (!options.annualReminder && !options.freeResources) {
      setError(t('emailSub.validationOption'));
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, ...options, subscribedAt: new Date().toISOString() }));
      setSubmitted(true);
    } catch {
      setError(t('emailSub.saveError'));
    }
  }

  if (submitted) {
    return (
      <Modal title={t('emailSub.confirmed')} onClose={onClose}>
        <div className="text-center py-6">
          <div className="w-12 h-12 rounded-full bg-ok-bg border border-ok-edge flex items-center justify-center mx-auto mb-4">
            <IconCheck className="w-6 h-6 text-ok" />
          </div>
          <p className="text-txt font-display font-semibold mb-1">{t('emailSub.thankYou')}</p>
          <p className="text-txt-muted text-sm">
            {t('emailSub.confirmMsg', { email })}
          </p>
          <button onClick={onClose} className="btn-primary mt-5">{t('emailSub.done')}</button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={t('emailSub.title')} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-txt-secondary leading-relaxed">
          {t('emailSub.desc')}
        </p>

        <div>
          <label htmlFor="sub-email" className="block text-xs font-medium text-txt-secondary mb-1.5">{t('emailSub.emailLabel')}</label>
          <input id="sub-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t('emailSub.emailPlaceholder')} className="input-field" required />
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input type="checkbox" checked={options.annualReminder} onChange={() => handleToggle('annualReminder')} className="mt-1 rounded-sm border-edge-strong bg-surface-inset text-accent focus:ring-accent/30 focus:ring-offset-0" />
            <div>
              <span className="text-sm text-txt group-hover:text-txt transition-colors">{t('emailSub.annualReminder')}</span>
              <p className="text-[10px] text-txt-muted mt-0.5">{t('emailSub.annualReminderDesc')}</p>
            </div>
          </label>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input type="checkbox" checked={options.freeResources} onChange={() => handleToggle('freeResources')} className="mt-1 rounded-sm border-edge-strong bg-surface-inset text-accent focus:ring-accent/30 focus:ring-offset-0" />
            <div>
              <span className="text-sm text-txt group-hover:text-txt transition-colors">{t('emailSub.freeResources')}</span>
              <p className="text-[10px] text-txt-muted mt-0.5">{t('emailSub.freeResourcesDesc')}</p>
            </div>
          </label>
        </div>

        {error && <p className="text-xs text-err font-mono">{error}</p>}

        <div className="flex gap-3">
          <button type="submit" className="flex-1 btn-primary">{t('emailSub.subscribe')}</button>
          <button type="button" onClick={onClose} className="btn-secondary">{t('emailSub.cancel')}</button>
        </div>

        <p className="text-[10px] text-txt-faint text-center">{t('emailSub.privacy')}</p>
      </form>
    </Modal>
  );
}
