'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ComplianceSummary } from '@/components/dashboard/ComplianceSummary';
import { YearBreakdown } from '@/components/dashboard/YearBreakdown';
import { CycleSelector } from '@/components/dashboard/CycleSelector';
import { EntryForm } from '@/components/entries/EntryForm';
import { EntryList } from '@/components/entries/EntryList';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { DataManagement } from '@/components/settings/DataManagement';
import { DeadlineCountdown } from '@/components/dashboard/DeadlineCountdown';
import { CourseBanner } from '@/components/monetization/CourseBanner';
import { AffiliateCourses } from '@/components/monetization/AffiliateCourses';
import { AffiliateProducts } from '@/components/monetization/AffiliateProducts';
import { LeadGenForm } from '@/components/monetization/LeadGenForm';
import { EmailSubscriptionModal } from '@/components/monetization/EmailSubscriptionModal';
import { PDFExportButton } from '@/components/export/PDFExportButton';
import { ShareButton } from '@/components/export/ShareButton';
import { TopMistakes } from '@/components/content/TopMistakes';
import { FreeCPDResources } from '@/components/content/FreeCPDResources';
import { PrivacyBanner } from '@/components/content/PrivacyBanner';
import { useCompliance } from '@/hooks/useCompliance';
import { useCPDContext } from '@/contexts/CPDContext';
import { useLanguage } from '@/contexts/LanguageContext';

type Tab = 'tracker' | 'filing-guide' | 'resources';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>('tracker');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const { compliance, isLoaded } = useCompliance();
  const { state } = useCPDContext();
  const { t } = useLanguage();

  const shortfallHours = useMemo(() => {
    if (!compliance) return null;
    const currentYear = new Date().getFullYear();
    const currentYearData = compliance.years.find(yr => yr.year === currentYear);
    if (!currentYearData || currentYearData.isVerifiableCompliant) return null;
    return currentYearData.requiredVerifiable - currentYearData.verifiableHours;
  }, [compliance]);

  if (!isLoaded) {
    return (
      <>
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
          <div className="space-y-6">
            <div className="h-6 bg-surface-alt rounded w-48 animate-pulse" />
            <div className="h-56 bg-surface-alt rounded-lg animate-pulse" />
            <div className="h-40 bg-surface-alt rounded-lg animate-pulse" />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">

        {/* ═══════════════════════════════════════════
            Tab 1: My CPD — Two-Column Tracker
            ═══════════════════════════════════════════ */}
        {activeTab === 'tracker' && compliance && (
          <section aria-label="CPD Tracker" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="animate-fade-up">
                <CycleSelector />
              </div>
              <div className="animate-fade-up stagger-1">
                <DeadlineCountdown shortfallHours={shortfallHours} />
              </div>
              <div className="animate-fade-up stagger-2" style={{ opacity: 0 }}>
                <ComplianceSummary compliance={compliance} />
              </div>
              <div className="animate-fade-up stagger-3" style={{ opacity: 0 }}>
                <YearBreakdown compliance={compliance} />
              </div>
              <div className="animate-fade-up stagger-4" style={{ opacity: 0 }}>
                <CourseBanner compliance={compliance} memberType={state.settings.memberType} />
              </div>
              <div className="animate-fade-up stagger-5" style={{ opacity: 0 }}>
                <DataManagement />
              </div>
              <div className="animate-fade-up stagger-6" style={{ opacity: 0 }}>
                <EntryList />
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sidebar-sticky space-y-6">
                <div className="animate-fade-up stagger-1" style={{ opacity: 0 }}>
                  <EntryForm />
                </div>
                <div className="animate-fade-up stagger-2" style={{ opacity: 0 }}>
                  <SettingsPanel />
                </div>
                <div className="animate-fade-up stagger-3 flex items-center gap-3" style={{ opacity: 0 }}>
                  <PDFExportButton compliance={compliance} entries={state.entries} />
                  <ShareButton compliance={compliance} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════
            Tab 2: Filing Guide
            ═══════════════════════════════════════════ */}
        {activeTab === 'filing-guide' && (
          <section aria-label="Filing Guide" className="max-w-3xl mx-auto space-y-8">
            <div className="animate-fade-up stagger-1" style={{ opacity: 0 }}>
              <TopMistakes />
            </div>

            <div className="gold-line" />

            <div className="animate-fade-up stagger-2 text-center" style={{ opacity: 0 }}>
              <div className="card-surface p-6">
                <p className="section-label mb-2">{t('page.newsletter')}</p>
                <h3 className="text-lg font-display font-bold text-txt mb-2">
                  {t('page.newsletterTitle')}
                </h3>
                <p className="text-sm text-txt-muted mb-4 max-w-md mx-auto">
                  {t('page.newsletterDesc')}
                </p>
                <button
                  onClick={() => setShowEmailModal(true)}
                  className="btn-primary"
                >
                  {t('page.newsletterCta')}
                </button>
              </div>
            </div>

            <div className="animate-fade-up stagger-3" style={{ opacity: 0 }}>
              <PrivacyBanner />
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════
            Tab 3: Resources
            ═══════════════════════════════════════════ */}
        {activeTab === 'resources' && (
          <section aria-label="CPD Resources" className="max-w-3xl mx-auto space-y-8">
            <div className="animate-fade-up stagger-1" style={{ opacity: 0 }}>
              <AffiliateCourses shortfallHours={shortfallHours} />
            </div>
            <div className="animate-fade-up stagger-2" style={{ opacity: 0 }}>
              <FreeCPDResources />
            </div>
            <div className="animate-fade-up stagger-3" style={{ opacity: 0 }}>
              <AffiliateProducts />
            </div>
            <div className="animate-fade-up stagger-4" style={{ opacity: 0 }}>
              <LeadGenForm />
            </div>
          </section>
        )}
      </main>
      <Footer />
      {showEmailModal && (
        <EmailSubscriptionModal onClose={() => setShowEmailModal(false)} />
      )}
    </>
  );
}
