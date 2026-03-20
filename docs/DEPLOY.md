# Deployment Guide — HKICPA CPD Tracker

## Prerequisites

- Node.js 18+ and npm
- Git (optional, for CI/CD workflows)

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
npm run build
```

This produces the `out/` directory containing static HTML, CSS, and JS files ready for deployment to any static hosting provider.

## Deployment Options

### Option A: Vercel (Recommended)

Vercel is the platform behind Next.js and requires zero configuration for static exports.

1. Push your code to a GitHub/GitLab/Bitbucket repository
2. Go to [vercel.com](https://vercel.com) and sign in with your Git provider
3. Click **"Add New Project"** and import your repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Every push to `main` triggers a new deployment automatically

**Free tier:** 100 GB bandwidth/month, unlimited deployments.

**Custom domain:**
- Go to Project Settings → Domains → Add your domain
- Update DNS: add a CNAME record pointing to `cname.vercel-dns.com`

### Option B: Cloudflare Pages (Fastest CDN)

Cloudflare Pages offers unlimited bandwidth on the free tier with a global edge network.

**Via GitHub integration:**
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Pages → Create a project
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set output directory: `out`
5. Deploy

**Via CLI:**
```bash
npm run build
npx wrangler pages deploy out --project-name=cpd-tracker
```

**Free tier:** Unlimited bandwidth, 500 builds/month.

**Custom domain:**
- Go to your Pages project → Custom domains → Add domain
- If your domain is already on Cloudflare, DNS is configured automatically
- Otherwise, add the CNAME record as instructed

### Option C: GitHub Pages (Free)

Host directly from your GitHub repository.

1. Add a `.nojekyll` file to the `public/` folder:
   ```bash
   touch public/.nojekyll
   ```

2. Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency:
     group: pages
     cancel-in-progress: false

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: npm
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: out

     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       needs: build
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

3. Go to your repo Settings → Pages → Source: **GitHub Actions**

**Free tier:** 100 GB bandwidth/month, 1 GB storage.

**Custom domain:**
- In repo Settings → Pages → Custom domain, enter your domain
- Add an A record pointing to GitHub's IPs, or a CNAME to `<username>.github.io`
- Check "Enforce HTTPS"

### Option D: Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and sign in
2. Click **"Add new site"** → Import from Git
3. Set build command: `npm run build`
4. Set publish directory: `out`
5. Deploy

**Via CLI:**
```bash
npm run build
npx netlify deploy --prod --dir=out
```

**Free tier:** 100 GB bandwidth/month, 300 build minutes/month.

**Custom domain:**
- Go to Site settings → Domain management → Add custom domain
- Add the CNAME or A record as instructed
- SSL is provisioned automatically

## Post-Deploy Checklist

After deploying, update these files with your actual domain (replace `cpd-tracker.example.com`):

- [ ] `src/app/layout.tsx` — update `metadataBase` URL
- [ ] `public/robots.txt` — update Sitemap URL
- [ ] `public/sitemap.xml` — update `<loc>` URL
- [ ] Submit your sitemap to [Google Search Console](https://search.google.com/search-console)
- [ ] Test OG tags with [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [ ] Test Twitter Card with [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [ ] Run a [Lighthouse](https://pagespeed.web.dev/) audit — target 90+ SEO score

---

## Maintenance Guide

### Updating CPD Rules (When HKICPA Changes Requirements)

All CPD rules are centralized in a single JSON file: **`src/lib/rules.json`**. No code changes are needed — just edit the JSON.

**To add a new year (e.g. HKICPA updates rules for 2027):**

1. Open `src/lib/rules.json`
2. Add a new entry under `"versions"`:
   ```json
   "2027": {
     "version": 4,
     "effectiveFrom": "2027-01-01",
     "cycle": {
       "lengthYears": 3,
       "totalRequiredHours": 120,
       "annualVerifiableMinimum": 20,
       "defaultNonVerifiableCap": 60
     },
     "validation": {
       "maxHoursPerEntry": 24,
       "maxDescriptionLength": 500
     },
     "deadlineMonth": 12,
     "deadlineDay": 15,
     "notes": [
       "Describe what changed vs. prior year."
     ]
   }
   ```
3. Update the top-level `"currentVersion"` to `"2027"` and `"lastUpdated"` to the publish date. Note: `currentVersion` is the string key (year) that selects the active ruleset; the numeric `version` inside each entry is for change tracking only
4. Rebuild and deploy: `npm run build`

**What each field controls:**

| Field | What it does |
|-------|-------------|
| `totalRequiredHours` | The 3-year cycle total (currently 120) |
| `annualVerifiableMinimum` | Minimum verifiable hours per year (currently 20) |
| `defaultNonVerifiableCap` | Max non-verifiable hours per cycle (currently 60) |
| `lengthYears` | Cycle length (currently 3) |
| `deadlineMonth` / `deadlineDay` | Annual filing deadline (currently Dec 15) |
| `maxHoursPerEntry` | Max hours allowed per single CPD entry |

**If HKICPA changes the cycle structure** (e.g. from 3-year to 5-year), update `lengthYears` in the new version. The compliance engine (`src/lib/compliance-engine.ts`) reads this dynamically via the `CYCLE_LENGTH_YEARS` constant.

**Exemptions and cross-recognition** are also in `rules.json` under `"exemptions"` and `"crossRecognition"` — edit directly if bodies change their requirements.

---

### Newsletter / Email Subscription (No Backend)

The current email subscription modal (`src/components/monetization/EmailSubscriptionModal.tsx`) saves to **localStorage only**. This means:

- The email address is stored on the user's own device
- No emails are actually sent — there is no backend
- It functions as a placeholder UI for when you connect a real service

**To make it functional, connect a third-party email service:**

#### Option 1: Mailchimp (Recommended for free tier)

1. Create a Mailchimp account and audience list
2. Get your list's subscribe endpoint:
   ```
   https://<dc>.api.mailchimp.com/3.0/lists/<list_id>/members
   ```
3. Since this is a static site (no server to hide API keys), use Mailchimp's **embedded form action URL** instead:
   - Go to Audience → Signup forms → Embedded forms
   - Copy the `action` URL from the generated `<form>` tag
   - It looks like: `https://example.us1.list-manage.com/subscribe/post?u=XXXXX&id=YYYYY`
4. In `EmailSubscriptionModal.tsx`, replace the `localStorage.setItem(...)` call:
   ```tsx
   // Replace this:
   localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, ...options, subscribedAt: new Date().toISOString() }));

   // With this:
   const formData = new FormData();
   formData.append('EMAIL', email);
   formData.append('tags', [
     options.annualReminder && 'annual-reminder',
     options.freeResources && 'free-resources',
   ].filter(Boolean).join(','));

   await fetch('https://example.us1.list-manage.com/subscribe/post-json?u=XXXXX&id=YYYYY&c=?', {
     method: 'GET', // Mailchimp JSONP workaround
     mode: 'no-cors',
   });
   ```

#### Option 2: ConvertKit / Buttondown / Substack

These all provide embeddable forms or simple POST endpoints that work without a backend:
- **ConvertKit**: Form action URL, free up to 10,000 subscribers
- **Buttondown**: REST API with CORS support, free up to 100 subscribers
- **Substack**: Redirect to your Substack subscribe page

#### Option 3: Google Forms (Simplest)

1. Create a Google Form with an email field
2. Get the prefilled link
3. Open the form URL in a new tab on submit:
   ```tsx
   window.open(`https://docs.google.com/forms/d/e/XXXXX/viewform?usp=pp_url&entry.YYYYY=${email}`, '_blank');
   ```

**Key point:** Since there's no backend, you cannot send emails from the app itself. You need an external service that accepts subscriptions via client-side requests (form POST, JSONP, or redirect).

---

### Managing Affiliate Content (Courses, Products, Services)

All affiliate/monetization data lives in one file: **`src/lib/affiliate-data.ts`**

It contains three arrays:

| Array | What it powers | Component |
|-------|---------------|-----------|
| `AFFILIATE_COURSES` | CPD course recommendations | `AffiliateCourses.tsx` |
| `AFFILIATE_PRODUCTS` | Tools & products for CPAs | `AffiliateProducts.tsx` |
| `PROFESSIONAL_SERVICES` | Professional services (lead gen) | `LeadGenForm.tsx` |

#### Adding / Editing Courses

Open `src/lib/affiliate-data.ts` and add an entry to `AFFILIATE_COURSES`:

```ts
{
  id: 'unique-id',           // Any unique string
  provider: 'Kaplan',        // Provider name
  title: 'Course Title',     // Display name
  hours: 8,                  // CPD hours
  type: 'verifiable',        // Always 'verifiable'
  price: 'HK$1,280',         // Display price
  originalPrice: 'HK$1,680', // Optional strikethrough price
  url: 'https://...',        // Affiliate link (replace # placeholders with real URLs)
  badge: 'New',              // Optional badge text (e.g. "Best Seller", "20% Off")
  category: 'audit',         // One of: audit | tax | ethics | financial-reporting | management | aml
},
```

#### Adding / Editing Products

Add to `AFFILIATE_PRODUCTS`:

```ts
{
  id: 'unique-id',
  name: 'Product Name',
  description: 'Short description.',
  price: 'HK$580',
  url: 'https://...',        // Affiliate link
  category: 'tools',         // One of: tools | furniture | wellness | books
},
```

#### Adding / Editing Professional Services

Add to `PROFESSIONAL_SERVICES`:

```ts
{
  id: 'unique-id',
  provider: 'Company Name',
  service: 'Service Name',
  description: 'What they offer.',
  url: 'https://...',        // Lead gen / referral link
  category: 'tax',           // One of: tax | immigration | financial-planning | legal
},
```

#### Current State

All URLs are **placeholders** (e.g. `#affiliate-kaplan-audit`). When you establish partnerships:

1. Replace `#affiliate-xxx` URLs with actual affiliate links
2. Update prices and course details to match the partner's current offerings
3. Add `utm_source=cpd-tracker&utm_medium=referral` parameters to track conversions
4. Rebuild and deploy

#### Adding New Categories

If you need a new category (e.g. `'insurance'` for products):

1. Update the TypeScript type in `affiliate-data.ts`:
   ```ts
   category: 'tools' | 'furniture' | 'wellness' | 'books' | 'insurance';
   ```
2. Add a label for it in the component that renders the filter tabs (if applicable)
3. Add the corresponding translation key in `src/lib/i18n.ts` if the UI shows category labels

#### Workflow Summary

```
Edit src/lib/affiliate-data.ts  →  npm run build  →  Deploy
Edit src/lib/rules.json         →  npm run build  →  Deploy
```

No code changes needed for routine content updates — just edit the data files and redeploy.
