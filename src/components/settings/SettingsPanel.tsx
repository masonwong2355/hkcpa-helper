"use client";

import { useSettings } from "@/hooks/useSettings";
import { Card } from "@/components/shared/Card";
import { Exemptions, AdditionalQualification } from "@/lib/types";
import { crossRecognition } from "@/lib/rules";
import { useLanguage } from "@/contexts/LanguageContext";
import { IconInfo } from "@/components/shared/Icons";

export function SettingsPanel() {
  const { settings, updateSettings } = useSettings();
  const { t } = useLanguage();

  const hasExemption =
    settings.exemptions.longTermIllness ||
    settings.exemptions.retirement ||
    settings.exemptions.nonPractisingExemption;

  function handleExemptionToggle(key: keyof Exemptions) {
    updateSettings({
      exemptions: { ...settings.exemptions, [key]: !settings.exemptions[key] },
    });
  }

  function handleQualificationToggle(key: AdditionalQualification) {
    const current = settings.additionalQualifications;
    const next = current.includes(key)
      ? current.filter(q => q !== key)
      : [...current, key];
    updateSettings({ additionalQualifications: next });
  }

  return (
    <Card>
      <p className="section-label mb-1">{t('settings.label')}</p>
      <h2 className="text-lg font-display font-semibold text-txt mb-5">
        {t('settings.title')}
      </h2>
      <div className="space-y-5">
        <div>
          <label
            htmlFor="member-type"
            className="block text-xs font-medium text-txt-secondary mb-1.5"
          >
            {t('settings.memberType')}
          </label>
          <select
            id="member-type"
            value={settings.memberType}
            onChange={(e) =>
              updateSettings({
                memberType: e.target.value as "practising" | "non-practising",
              })
            }
            className="input-field"
          >
            <option value="non-practising">{t('settings.nonPractising')}</option>
            <option value="practising">{t('settings.practising')}</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="membership-date"
            className="block text-xs font-medium text-txt-secondary mb-1.5"
          >
            {t('settings.membershipDate')}
          </label>
          <input
            id="membership-date"
            type="date"
            value={settings.membershipStartDate ?? ""}
            onChange={(e) =>
              updateSettings({ membershipStartDate: e.target.value || null })
            }
            className="input-field"
          />
          <p className="text-[10px] text-txt-faint mt-1.5">
            {t('settings.membershipDateHint')}
          </p>
        </div>
        <div>
          <label
            htmlFor="nv-cap"
            className="block text-xs font-medium text-txt-secondary mb-1.5"
          >
            {t('settings.nvCapLabel')}
          </label>
          <input
            id="nv-cap"
            type="number"
            min="0"
            max="120"
            value={settings.nonVerifiableCap}
            onChange={(e) =>
              updateSettings({
                nonVerifiableCap: parseInt(e.target.value, 10) || 0,
              })
            }
            className="input-field font-mono w-32"
          />
        </div>

        <div className="border-t border-edge pt-5">
          <p className="text-xs font-medium text-txt-secondary mb-3">
            {t('settings.exemptionTitle')}
          </p>
          <p className="text-[10px] text-txt-muted mb-4 leading-relaxed">
            {t('settings.exemptionDesc')}
          </p>
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={settings.exemptions.longTermIllness}
                onChange={() => handleExemptionToggle("longTermIllness")}
                className="mt-1 rounded-sm border-edge-strong bg-surface-inset text-accent focus:ring-accent/30 focus:ring-offset-0"
              />
              <div>
                <span className="text-sm text-txt group-hover:text-accent transition-colors">
                  {t('settings.illness')}
                </span>
                <p className="text-[10px] text-txt-muted mt-0.5">
                  {t('settings.illnessDesc')}
                </p>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={settings.exemptions.retirement}
                onChange={() => handleExemptionToggle("retirement")}
                className="mt-1 rounded-sm border-edge-strong bg-surface-inset text-accent focus:ring-accent/30 focus:ring-offset-0"
              />
              <div>
                <span className="text-sm text-txt group-hover:text-accent transition-colors">
                  {t('settings.retirement')}
                </span>
                <p className="text-[10px] text-txt-muted mt-0.5">
                  {t('settings.retirementDesc')}
                </p>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={settings.exemptions.nonPractisingExemption}
                onChange={() => handleExemptionToggle("nonPractisingExemption")}
                className="mt-1 rounded-sm border-edge-strong bg-surface-inset text-accent focus:ring-accent/30 focus:ring-offset-0"
              />
              <div>
                <span className="text-sm text-txt group-hover:text-accent transition-colors">
                  {t('settings.nonPractisingExemption')}
                </span>
                <p className="text-[10px] text-txt-muted mt-0.5">
                  {t('settings.nonPractisingExemptionDesc')}
                </p>
              </div>
            </label>
          </div>

          {hasExemption && (
            <div className="mt-4 flex items-start gap-2 bg-info-bg rounded-lg px-3 py-2.5 border border-info-edge">
              <IconInfo className="w-4 h-4 text-info flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-info leading-relaxed">
                {t('settings.exemptionActive')}
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-edge pt-5">
          <p className="text-xs font-medium text-txt-secondary mb-3">
            {t('settings.qualTitle')}
          </p>
          <p className="text-[10px] text-txt-muted mb-4 leading-relaxed">
            {t('settings.qualDesc')}
          </p>
          <div className="space-y-3">
            {(Object.keys(crossRecognition) as AdditionalQualification[]).map(key => {
              const cr = crossRecognition[key];
              const isEnabled = settings.additionalQualifications.includes(key);
              return (
                <label key={key} className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={isEnabled}
                    onChange={() => handleQualificationToggle(key)}
                    className="mt-1 rounded-sm border-edge-strong bg-surface-inset text-accent focus:ring-accent/30 focus:ring-offset-0"
                  />
                  <div>
                    <span className="text-sm text-txt group-hover:text-accent transition-colors">
                      {cr.name}
                    </span>
                    <span className="text-[10px] text-txt-muted ml-1.5">{cr.fullName}</span>
                    <p className="text-[10px] text-txt-muted mt-0.5">
                      {t('settings.qualRequired', { hours: cr.annualRequired })}
                      {cr.verifiableRequired > 0 && ` ${t('settings.qualVerifiable', { hours: cr.verifiableRequired })}`}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}
