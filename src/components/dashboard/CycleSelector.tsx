'use client';

import { useSettings } from '@/hooks/useSettings';
import { useLanguage } from '@/contexts/LanguageContext';

export function CycleSelector() {
  const { settings, updateSettings } = useSettings();
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const options: { startYear: number; label: string }[] = [];
  for (let start = currentYear - 5; start <= currentYear; start++) {
    options.push({
      startYear: start,
      label: `${start}\u2013${start + 2}`,
    });
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="cycle-select" className="section-label whitespace-nowrap">
        {t('cycle.label')}
      </label>
      <select
        id="cycle-select"
        value={settings.currentCycleStartYear}
        onChange={e => updateSettings({ currentCycleStartYear: parseInt(e.target.value, 10) })}
        className="input-field py-1.5 px-2 w-auto text-xs font-mono"
      >
        {options.map(opt => (
          <option key={opt.startYear} value={opt.startYear}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
