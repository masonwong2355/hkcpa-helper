'use client';

import { useState } from 'react';
import { Card } from '@/components/shared/Card';
import { useLanguage } from '@/contexts/LanguageContext';
import { IconWhatsApp, IconCopy, IconExternalLink } from '@/components/shared/Icons';

interface CPDResource {
  readonly provider: string;
  readonly category: string;
  readonly title: string;
  readonly url: string;
  readonly hours: string;
  readonly type: 'verifiable' | 'non-verifiable';
}

const RESOURCES: readonly CPDResource[] = [
  { provider: 'Deloitte HK', category: 'Big 4', title: 'dbriefs — Live Webcasts on IFRS, Tax & Advisory', url: 'https://www.deloitte.com/hk/en/about/events.html', hours: '1-2h each', type: 'verifiable' },
  { provider: 'PwC HK', category: 'Big 4', title: 'PwC Seminars & Webcasts', url: 'https://www.pwchk.com/en/events.html', hours: '1-3h each', type: 'verifiable' },
  { provider: 'EY HK', category: 'Big 4', title: 'EY Webcast & Thought Leadership Events', url: 'https://www.ey.com/en_hk/webcasts', hours: '1-2h each', type: 'verifiable' },
  { provider: 'KPMG HK', category: 'Big 4', title: 'KPMG Events & Webcasts', url: 'https://kpmg.com/cn/en/home/events.html', hours: '1-2h each', type: 'verifiable' },
  { provider: 'ACCA', category: 'Professional Body', title: 'Free CPD Webinars for ACCA Members', url: 'https://www.accaglobal.com/hk/en/member/cpd.html', hours: '1-4h each', type: 'verifiable' },
  { provider: 'HKICPA', category: 'Professional Body', title: 'HKICPA Free e-Learning Resources', url: 'https://www.hkicpa.org.hk/en/cpd-and-specialization/cpd', hours: 'Varies', type: 'verifiable' },
  { provider: 'HSBC', category: 'Banking', title: 'HSBC Business Insights & Economic Webinars', url: 'https://www.business.hsbc.com.hk/en-gb/insights', hours: '1h each', type: 'non-verifiable' },
  { provider: 'Standard Chartered', category: 'Banking', title: 'StanChart Economic Research Webcasts', url: 'https://www.sc.com/hk/research/', hours: '1h each', type: 'non-verifiable' },
  { provider: 'CPA Australia', category: 'Professional Body', title: 'Public Practice Webinars (Free for Members)', url: 'https://www.cpaaustralia.com.au/training-and-events', hours: '1-2h each', type: 'verifiable' },
  { provider: 'IFAC', category: 'International', title: 'IFAC Knowledge Gateway — Articles & Webcasts', url: 'https://www.ifac.org/knowledge-gateway', hours: '1-2h each', type: 'non-verifiable' },
];

const CATEGORIES = ['All', 'Big 4', 'Professional Body', 'Banking', 'International'] as const;

export function FreeCPDResources() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>('All');
  const [copied, setCopied] = useState(false);

  const filtered = filter === 'All'
    ? RESOURCES
    : RESOURCES.filter(r => r.category === filter);

  function generateShareText(): string {
    const lines = [
      t('freeResources.shareTitle'),
      '======================================',
      '',
      ...RESOURCES.map(r => `${r.provider}: ${r.title}\n${r.url}\n(${r.hours}, ${r.type})\n`),
      t('freeResources.shareVia'),
    ];
    return lines.join('\n');
  }

  function handleWhatsAppShare() {
    const text = generateShareText();
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
  }

  async function handleCopy() {
    const text = generateShareText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  }

  return (
    <Card>
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="section-label mb-1">{t('freeResources.label')}</p>
            <h2 className="text-xl font-display font-bold text-txt">
              {t('freeResources.title')}
            </h2>
            <p className="text-sm text-txt-muted mt-2 leading-relaxed">
              {t('freeResources.desc')}
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={handleWhatsAppShare}
              className="btn-secondary flex items-center gap-1.5"
              title="Share via WhatsApp"
            >
              <IconWhatsApp />
              <span className="text-xs">{t('freeResources.whatsapp')}</span>
            </button>
            <button
              onClick={handleCopy}
              className="btn-secondary flex items-center gap-1.5"
            >
              <IconCopy aria-label={t('icon.copy')} />
              <span className="text-xs">{copied ? t('freeResources.copied') : t('freeResources.copyAll')}</span>
            </button>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[11px] px-3 py-1.5 rounded-full border transition-colors ${
                filter === cat
                  ? 'bg-accent text-accent-on border-accent'
                  : 'bg-surface-alt text-txt-muted border-edge-subtle hover:text-txt hover:border-edge'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.map(resource => (
            <a
              key={`${resource.provider}-${resource.title}`}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-edge-subtle bg-surface-alt/50 hover:bg-surface-hover hover:border-edge transition-colors group"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-mono text-accent uppercase tracking-wider">{resource.provider}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                    resource.type === 'verifiable'
                      ? 'bg-ok-bg text-ok border border-ok-edge'
                      : 'bg-info-bg text-info border border-info-edge'
                  }`}>
                    {resource.type === 'verifiable' ? 'V' : 'NV'}
                  </span>
                </div>
                <p className="text-xs text-txt-secondary group-hover:text-txt transition-colors truncate">
                  {resource.title}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-[10px] font-mono text-txt-faint">{resource.hours}</span>
                <IconExternalLink className="w-3.5 h-3.5 text-txt-faint group-hover:text-accent transition-colors" aria-label={t('icon.externalLink')} />
              </div>
            </a>
          ))}
        </div>

        <div className="border-t border-edge pt-4">
          <p className="text-[10px] text-txt-faint text-center leading-relaxed">
            {t('freeResources.footer')}
          </p>
        </div>
      </div>
    </Card>
  );
}
