# HKICPA CPD Tracker

Free, privacy-first tool for Hong Kong CPA members to track CPD hours and verify rolling 3-year compliance.

All data stays in your browser — nothing is sent to any server.

## Features

- **Rolling 3-Year Compliance** — calculates total CPD hours across any 3 consecutive calendar years (requires 120h)
- **Annual Verifiable Minimum** — checks each year meets the 20h verifiable requirement
- **Pro-rata for New Members** — automatically adjusts requirements based on membership start date
- **Non-Verifiable Cap** — configurable cap (default 60h) with warnings when exceeded
- **Exemption Support** — long-term illness, retirement, and non-practising exemptions
- **Multi-Qualification** — cross-recognition for ACCA, CFA, and TIHK holders
- **PDF Export** — generate a formatted compliance report
- **Excel Import/Export** — backup and restore entries as .xlsx spreadsheets
- **JSON Import/Export** — backup and restore data as JSON
- **Share Status** — copy or share your compliance summary via Web Share API
- **Course Recommendations** — contextual CPD course suggestions when hours fall short
- **Filing Guide** — top 5 CPD filing mistakes article with actionable tips
- **Free CPD Resources** — curated directory of free webcasts from Big 4, HKICPA, ACCA, and more
- **Chinese / English** — full bilingual support (中文 / English), switchable via header toggle
- **Light / Dark Mode** — theme toggle with localStorage persistence
- **Deadline Countdown** — urgency banner (Oct-Dec) with days remaining to the Dec 15 filing deadline

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router, static export) |
| Styling | Tailwind CSS 3 |
| Language | TypeScript (strict) |
| State | React Context + useReducer |
| Storage | localStorage (privacy-first, no server) |
| PDF | jspdf + jspdf-autotable |
| Excel | xlsx (SheetJS) |
| i18n | Custom context-based (en / zh) |
| SEO | JSON-LD, Open Graph, Twitter Cards |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
```

Static files are output to `out/`. See [DEPLOY.md](DEPLOY.md) for deployment options (Vercel, Cloudflare Pages, GitHub Pages, Netlify).

## Project Structure

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout, providers, JSON-LD, OG tags
│   ├── page.tsx                # Main SPA (3 tabs)
│   ├── error.tsx               # Error boundary
│   └── globals.css             # Tailwind + CSS custom properties
│
├── lib/                        # Core logic (pure functions)
│   ├── types.ts                # TypeScript interfaces & constants
│   ├── constants.ts            # CPD thresholds from rules.json
│   ├── rules.ts                # Versioned rules engine
│   ├── rules.json              # CPD rule definitions (2024-2026)
│   ├── compliance-engine.ts    # Rolling 3-year calculation
│   ├── prorata.ts              # Pro-rata calculator for new members
│   ├── validators.ts           # Input validation
│   ├── storage.ts              # localStorage adapter
│   ├── pdf-generator.ts        # PDF report builder
│   ├── excel-export.ts         # Excel import/export (xlsx)
│   ├── i18n.ts                 # Translation strings (en + zh)
│   └── affiliate-data.ts       # Course/product/service listings
│
├── hooks/                      # React hooks
│   ├── useCPDStore.ts          # CRUD for CPD entries
│   ├── useCompliance.ts        # Compliance calculation
│   ├── useSettings.ts          # Settings management
│   └── useTheme.ts             # Light/dark theme toggle
│
├── contexts/
│   ├── CPDContext.tsx           # Global state provider (entries + settings)
│   └── LanguageContext.tsx      # i18n provider (en / zh)
│
└── components/
    ├── layout/                 # Header (tabs, lang toggle, theme), Footer
    ├── dashboard/              # ComplianceSummary, YearBreakdown, CycleSelector, DeadlineCountdown, MultiQualification
    ├── entries/                # EntryForm, EntryList
    ├── settings/               # SettingsPanel, DataManagement
    ├── export/                 # PDFExportButton, ShareButton
    ├── monetization/           # CourseBanner, AffiliateCourses, AffiliateProducts, LeadGenForm, EmailSubscriptionModal
    ├── content/                # TopMistakes, FreeCPDResources, PrivacyBanner
    └── shared/                 # Card, Badge, Modal, Alert, Icons
```

## UI Layout

The app has 3 tabs:

### My CPD Tab (Two-Column)

| Left Column (2/3) | Right Sidebar (1/3, sticky) |
|---|---|
| Cycle Selector | Entry Form |
| Deadline Countdown | Settings Panel |
| Compliance Summary | PDF + Share buttons |
| Year Breakdown | |
| Course Banner (shortfall) | |
| Backup & Restore | |
| Entry List | |

On mobile (`<lg`), everything stacks in a single column.

### Filing Guide Tab

Top 5 CPD filing mistakes article, newsletter CTA, privacy banner.

### Resources Tab

Affiliate courses, free CPD directory, products, professional services.

## Internationalization (i18n)

All user-facing strings are defined in `src/lib/i18n.ts` with `en` and `zh` (Traditional Chinese) translations. The language toggle in the header switches between them and persists the choice in localStorage.

To add a new language, add a new `Translations` object in `i18n.ts` and include it in the `translations` record.

## Business Logic

### Rolling 3-Year Cycle

A cycle spans 3 consecutive calendar years. Total CPD hours across the cycle must reach **120 hours**. Each year within the cycle must have at least **20 hours of verifiable** CPD.

### Pro-rata

New members joining mid-year have reduced requirements. The annual verifiable minimum is pro-rated:

```
annual_verifiable = 20 × (remaining_months / 12)
```

For the 3-year cycle total, only the first year is pro-rated while subsequent years contribute their full share:

```
cycle_total = (40 × remaining_months / 12) + 80
```

Remaining months = 12 - start_month + 1 (inclusive of start month).

### Non-Verifiable Cap

Non-verifiable hours exceeding the cap (default 60h per cycle) are flagged but still counted toward the total.

### Exemptions

Long-term illness, retirement, and non-practising exemptions reduce required hours to zero. Users must still submit a separate exemption application to HKICPA.

## Disclaimer

This tool is for reference only. For official compliance requirements, please refer to HKICPA official publications.

## License

ISC
