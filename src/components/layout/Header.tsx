"use client";

import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/contexts/LanguageContext";
import { LOCALE_LABELS, Locale } from "@/lib/i18n";
import { IconSun, IconMoon } from "@/components/shared/Icons";

type Tab = "tracker" | "filing-guide" | "resources";

interface HeaderProps {
  readonly activeTab: Tab;
  readonly onTabChange: (tab: Tab) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { theme, toggle } = useTheme();
  const { locale, setLocale, t } = useLanguage();

  const tabs: { id: Tab; label: string }[] = [
    { id: "tracker", label: t("header.tabTracker") },
    { id: "filing-guide", label: t("header.tabFilingGuide") },
    { id: "resources", label: t("header.tabResources") },
  ];

  const nextLocale: Locale = locale === "en" ? "zh" : "en";

  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-edge sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 bg-gradient-to-br from-accent to-accent-hover rounded flex items-center justify-center">
                <span className="text-accent-on font-mono font-bold text-xs tracking-tight">
                  CPD
                </span>
              </div>
              <div className="absolute -inset-1 bg-accent/20 rounded blur-sm -z-10 animate-glow-pulse" />
            </div>
            <div>
              <h1 className="text-base font-display font-bold text-txt leading-tight tracking-tight">
                {t("header.title")}
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-txt-muted leading-tight">
                {t("header.subtitle")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <nav role="tablist" aria-label="Main navigation" className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    activeTab === tab.id
                      ? "text-accent"
                      : "text-txt-muted hover:text-txt"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-2 right-2 h-px bg-accent" />
                  )}
                </button>
              ))}
            </nav>

            <div className="w-px h-6 bg-edge ml-2 mr-1" />

            <button
              onClick={() => setLocale(nextLocale)}
              className="px-2 py-1.5 text-[11px] font-mono font-semibold text-txt-muted hover:text-txt transition-colors rounded hover:bg-surface-hover"
              aria-label={`Switch to ${nextLocale === "zh" ? "Chinese" : "English"}`}
              title={`Switch to ${nextLocale === "zh" ? "中文" : "English"}`}
            >
              {LOCALE_LABELS[nextLocale]}
            </button>

            <button
              onClick={toggle}
              className="p-2 text-txt-muted hover:text-txt transition-colors rounded hover:bg-surface-hover"
              aria-label={t('icon.theme')}
              title={`Theme: ${theme}`}
            >
              {theme === "dark" ? <IconMoon /> : <IconSun />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
