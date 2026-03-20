// Mock affiliate data — replace URLs with actual affiliate links when partnerships are established

export interface AffiliateCourse {
  readonly id: string;
  readonly provider: string;
  readonly title: string;
  readonly hours: number;
  readonly type: 'verifiable';
  readonly price: string;
  readonly originalPrice?: string;
  readonly url: string;
  readonly badge?: string;
  readonly category: 'audit' | 'tax' | 'ethics' | 'financial-reporting' | 'management' | 'aml';
}

export interface AffiliateProduct {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly price: string;
  readonly url: string;
  readonly category: 'tools' | 'furniture' | 'wellness' | 'books';
  readonly image?: string;
}

export interface ProfessionalService {
  readonly id: string;
  readonly provider: string;
  readonly service: string;
  readonly description: string;
  readonly url: string;
  readonly category: 'tax' | 'immigration' | 'financial-planning' | 'legal';
}

// ─── CPD Courses (Affiliate) ─────────────────────────────────
export const AFFILIATE_COURSES: readonly AffiliateCourse[] = [
  {
    id: 'kaplan-audit-2026',
    provider: 'Kaplan',
    title: 'Auditing & Assurance Standards Update 2026',
    hours: 8,
    type: 'verifiable',
    price: 'HK$1,280',
    originalPrice: 'HK$1,680',
    url: '#affiliate-kaplan-audit',
    badge: 'This Month',
    category: 'audit',
  },
  {
    id: 'kaplan-ethics',
    provider: 'Kaplan',
    title: 'Professional Ethics for CPAs — Online',
    hours: 4,
    type: 'verifiable',
    price: 'HK$680',
    url: '#affiliate-kaplan-ethics',
    category: 'ethics',
  },
  {
    id: 'getcourse-tax',
    provider: 'GetCourse',
    title: 'Hong Kong Taxation — Advanced Workshop',
    hours: 10,
    type: 'verifiable',
    price: 'HK$1,980',
    originalPrice: 'HK$2,480',
    url: '#affiliate-getcourse-tax',
    badge: 'Best Seller',
    category: 'tax',
  },
  {
    id: 'getcourse-ifrs',
    provider: 'GetCourse',
    title: 'IFRS Updates & Financial Reporting 2026',
    hours: 6,
    type: 'verifiable',
    price: 'HK$1,180',
    url: '#affiliate-getcourse-ifrs',
    category: 'financial-reporting',
  },
  {
    id: 'hkicpa-aml',
    provider: 'HKICPA',
    title: 'Anti-Money Laundering CPD Programme',
    hours: 3,
    type: 'verifiable',
    price: 'HK$450',
    url: '#affiliate-hkicpa-aml',
    category: 'aml',
  },
  {
    id: 'bdo-mgmt',
    provider: 'BDO Academy',
    title: 'Management & Leadership for Accountants',
    hours: 6,
    type: 'verifiable',
    price: 'HK$980',
    originalPrice: 'HK$1,280',
    url: '#affiliate-bdo-mgmt',
    badge: '20% Off',
    category: 'management',
  },
  {
    id: 'cpa-online-ethics',
    provider: 'CPA Online',
    title: 'Ethics & Governance Masterclass',
    hours: 5,
    type: 'verifiable',
    price: 'HK$780',
    url: '#affiliate-cpa-online-ethics',
    category: 'ethics',
  },
  {
    id: 'getcourse-audit-bundle',
    provider: 'GetCourse',
    title: 'Complete Audit Bundle (3 Courses)',
    hours: 20,
    type: 'verifiable',
    price: 'HK$3,680',
    originalPrice: 'HK$5,340',
    url: '#affiliate-getcourse-bundle',
    badge: 'Bundle Deal',
    category: 'audit',
  },
];

// ─── Professional Products (Affiliate) ───────────────────────
export const AFFILIATE_PRODUCTS: readonly AffiliateProduct[] = [
  {
    id: 'prod-calc-hp',
    name: 'HP 12C Financial Calculator',
    description: 'The gold standard financial calculator for accounting professionals.',
    price: 'HK$580',
    url: '#affiliate-hp12c',
    category: 'tools',
  },
  {
    id: 'prod-calc-ti',
    name: 'TI BA II Plus™ Professional',
    description: 'Advanced financial calculator with bond and depreciation worksheets.',
    price: 'HK$480',
    url: '#affiliate-ti-ba2',
    category: 'tools',
  },
  {
    id: 'prod-chair-ergo',
    name: 'Ergohuman Pro V2 Office Chair',
    description: 'Award-winning ergonomic chair with lumbar support for long audit hours.',
    price: 'HK$4,980',
    url: '#affiliate-ergohuman',
    category: 'furniture',
  },
  {
    id: 'prod-monitor-light',
    name: 'BenQ ScreenBar Halo Monitor Light',
    description: 'Reduce eye strain during late-night reconciliations. No screen glare.',
    price: 'HK$899',
    url: '#affiliate-benq-screenbar',
    category: 'wellness',
  },
  {
    id: 'prod-bluelight',
    name: 'GUNNAR Optiks Blue Light Glasses',
    description: 'Protect your eyes from screen fatigue. Designed for 8+ hour workdays.',
    price: 'HK$680',
    url: '#affiliate-gunnar',
    category: 'wellness',
  },
  {
    id: 'prod-book-ifrs',
    name: 'Wiley IFRS 2026 Handbook',
    description: 'Comprehensive reference for International Financial Reporting Standards.',
    price: 'HK$890',
    url: '#affiliate-wiley-ifrs',
    category: 'books',
  },
];

// ─── Professional Services (Lead Generation) ─────────────────
export const PROFESSIONAL_SERVICES: readonly ProfessionalService[] = [
  {
    id: 'svc-tax-advisory',
    provider: 'TaxPro HK',
    service: 'Tax Advisory & Planning',
    description: 'Personal and corporate tax optimization for CPA professionals. Free initial consultation.',
    url: '#lead-taxpro',
    category: 'tax',
  },
  {
    id: 'svc-immigration',
    provider: 'PathFinder Migration',
    service: 'Immigration & Relocation',
    description: 'Specialist immigration advice for accounting professionals. Canada, UK, Australia pathways.',
    url: '#lead-pathfinder',
    category: 'immigration',
  },
  {
    id: 'svc-wealth',
    provider: 'Pinnacle Wealth HK',
    service: 'Wealth Management & Financial Planning',
    description: 'Retirement planning, MPF optimization, and investment advisory for CPAs.',
    url: '#lead-pinnacle',
    category: 'financial-planning',
  },
  {
    id: 'svc-legal',
    provider: 'Chambers & Co.',
    service: 'Professional Liability & Compliance',
    description: 'Legal advice on professional indemnity, regulatory compliance, and disciplinary matters.',
    url: '#lead-chambers',
    category: 'legal',
  },
];
