'use client';

import { useState } from 'react';
import { Card } from '@/components/shared/Card';
import { AFFILIATE_PRODUCTS } from '@/lib/affiliate-data';
import { useLanguage } from '@/contexts/LanguageContext';

const CATEGORIES = ['All', 'tools', 'furniture', 'wellness', 'books'] as const;

export function AffiliateProducts() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>('All');

  const categoryLabels: Record<string, string> = {
    All: t('affiliateProducts.all'),
    tools: t('affiliateProducts.tools'),
    furniture: t('affiliateProducts.furniture'),
    wellness: t('affiliateProducts.wellness'),
    books: t('affiliateProducts.books'),
  };

  const filtered = filter === 'All'
    ? AFFILIATE_PRODUCTS
    : AFFILIATE_PRODUCTS.filter(p => p.category === filter);

  return (
    <Card>
      <div className="space-y-5">
        <div>
          <p className="section-label mb-1">{t('affiliateProducts.label')}</p>
          <h2 className="text-lg font-display font-bold text-txt">
            {t('affiliateProducts.title')}
          </h2>
          <p className="text-xs text-txt-muted mt-1.5 leading-relaxed">
            {t('affiliateProducts.desc')}
          </p>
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
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(product => (
            <a
              key={product.id}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-edge-subtle bg-surface-alt/50 hover:bg-surface-hover hover:border-edge transition-all p-4 group"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h4 className="text-sm font-semibold text-txt group-hover:text-accent transition-colors leading-snug">
                  {product.name}
                </h4>
                <span className="text-xs font-mono text-accent whitespace-nowrap">{product.price}</span>
              </div>
              <p className="text-[11px] text-txt-muted leading-relaxed">
                {product.description}
              </p>
            </a>
          ))}
        </div>

        <p className="text-[10px] text-txt-faint text-center">
          {t('affiliateProducts.commission')}
        </p>
      </div>
    </Card>
  );
}
