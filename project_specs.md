# Project Specification: Trustified

**⚠️ IMPORTANT**: This project follows all rules and guidelines specified in `Claude.MD`. All development, architecture decisions, and code organization adhere to those standards.

## 1. Product Overview

**What is Trustified?**
Trustified is a supplement testing and verification platform that helps consumers make confident purchasing decisions by providing third-party lab testing results for popular supplement brands and products. Users can check any supplement (protein powder, vitamins, pre-workout, etc.) against a database of tested products to see if it contains what the label claims.

**Who uses it?**
- **Consumers**: Athletes, fitness enthusiasts, and health-conscious individuals who want to verify supplement authenticity and quality before buying
- **Brands**: Supplement manufacturers who want to get their products tested and certified to build consumer trust and credibility

**Core Value Proposition**
- Consumer-funded testing (not brand-funded to eliminate bias)
- ISO 17025 accredited lab testing (same lab the FDA uses for food testing)
- Comprehensive testing for protein content, banned substances, heavy metals, pesticides, microbial load, added sugars, and mycotoxins
- QR-verifiable certificates that cannot be faked
- Transparent, open methodology

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| **Language** | TypeScript |
| **Framework** | Next.js@latest (App Router) |
| **Frontend Styling** | Tailwind CSS v4 |
| **Animation** | GSAP 3 with ScrollTrigger plugin |
| **Backend-as-a-Service** | Supabase (Auth, Postgres, Storage, RLS) |
| **Supabase Client** | @supabase/supabase-js, @supabase/ssr |
| **Hosting** | Vercel |
| **Key Libraries** | React 19, TypeScript |

---

## 3. Project Structure

```
/
├── app/                           # All user-facing pages (Next.js App Router)
│   ├── page.tsx                   # Home page (/)
│   ├── (pages)/                   # Grouped routes for organization
│   │   ├── results/
│   │   │   └── page.tsx           # Results page (/results)
│   │   ├── results/[slug]/
│   │   │   └── page.tsx           # Individual product result
│   │   ├── how-it-works/
│   │   │   └── page.tsx
│   │   ├── for-brands/
│   │   │   └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   └── app/
│   │       └── page.tsx
│   ├── api/                       # API routes (backend logic)
│   ├── layout.tsx                 # Root layout with Header/Footer
│   └── globals.css                # Global styles
├── components/                    # Reusable UI components
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/                  # Page-specific sections
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── RecentResults.tsx
│   │   ├── WhatWeTestFor.tsx
│   │   ├── WhyItMatters.tsx
│   │   ├── TrustBand.tsx
│   │   ├── B2BTeaser.tsx
│   │   └── AppCTA.tsx
│   └── ui/                        # Reusable UI primitives
│       ├── Button.tsx
│       ├── Badge.tsx
│       └── Chip.tsx
├── lib/                           # Shared utility functions
│   ├── supabase/                  # Supabase client configuration
│   │   ├── client.ts              # Browser client
│   │   └── server.ts              # Server-side client (SSR)
│   └── products.ts                # Product search/filter utilities
├── hooks/                         # Custom React hooks
│   ├── useGSAP.ts
│   └── useScrollTrigger.ts
├── animations/                    # GSAP animation logic
│   ├── sequences.ts
│   └── variants.ts
├── types/                         # TypeScript types
│   ├── database.ts                # Supabase table types
│   └── index.ts                   # Shared type definitions
├── supabase/                      # Supabase configuration
│   └── migrations/
│       └── 20260509_initial_schema.sql
├── public/                        # Static assets
│   └── images/
│       ├── hero/
│       ├── icons/
│       └── sections/
├── .env.local                     # Environment variables (not committed)
├── next.config.js
├── tsconfig.json
├── tailwind.config.ts
├── package.json
└── README.md
```

**Code Organisation Rules:**
- Keep API routes thin — call a service or lib function, don't put business logic in the route handler
- One component per file; co-locate page-specific components with the page
- Supabase server client (SSR) for server components and API routes; browser client only in client components
- Don't create new top-level folders without asking first

---

## 4. Core Pages & User Flows

### Public Pages (No Auth Required)
1. **Home Page** (`/`)
   - Hero section with supplement search
   - Stats on tests performed
   - How it works overview
   - Recent test results gallery
   - What we test for
   - Why it matters
   - Brand trust band (logos of certified brands)
   - B2B teaser
   - Mobile app CTA

2. **Results Page** (`/results`, `/results/:slug`)
   - Browse all tested products and results
   - Filter by category (whey protein, vitamins, honey, etc.)
   - View individual product test report with lab details

3. **How It Works Page** (`/how-it-works`)
   - Detailed explanation of testing process
   - Testing standards and methodology
   - Lab credentials

4. **For Brands Page** (`/for-brands`)
   - B2B offering for supplement manufacturers
   - Benefits: verified credibility, brand profile, annual surveillance, lab methodology, per-batch QR codes, channel listing
   - Pricing tiers (Standard, Gold)

5. **About Page** (`/about`)
   - Company story and mission
   - Team

6. **App Page** (`/app`)
   - Information about the Trustified mobile/web app
   - Barcode scanning feature
   - How to download

### Navigation
- Header with logo, main nav (Home, Results, How It Works, For Brands, About, App)
- Footer with links, socials, legal

---

## 5. Data Models & Database Schema

### Key Supabase Tables

#### **brands**
```
- id (uuid, primary key)
- name (text) — Brand name
- slug (text, unique) — URL-friendly name
- logo_url (text) — Brand logo image
- website_url (text)
- certification_status (enum: certified, not_certified, gold_certified)
```

#### **products**
```
- id (uuid, primary key)
- created_at (timestamptz)
- name (text) — Product name (e.g., "Whey Protein Isolate")
- brand_id (uuid, foreign key → brands)
- slug (text, unique) — URL-friendly product name
- category (text) — Product type (whey, vitamins, honey, pre-workout, etc.)
- batch_number (text)
- test_date (date)
- status (enum: pass, fail, gold, nmr) — Test result status
- certification_level (enum: standard, gold, nmr)
- lab_name (text) — Lab that performed test (e.g., Eurofins)
- lab_report_url (text) — Link to PDF certificate
- product_image_url (text)
- purchase_link (text)
- youtube_url (text) — Video of unboxing/testing
- is_published (boolean) — Whether to show publicly
- test_parameters (jsonb) — Test results (protein %, banned substances, etc.)
```

#### **admin_users**
```
- id (uuid, foreign key → auth.users)
- email (text)
- role (text) — "admin", "moderator", etc.
- created_at (timestamptz)
```

---

## 6. Third-Party Services

- **Supabase**: Database, authentication, storage for lab reports and images
- **Vercel**: Hosting and deployment
- **Eurofins Lab**: Third-party lab performing the actual supplement testing
- **GSAP**: Animation library (licensed)

---

## 7. Environment Variables

Create `.env.local` with:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anonymous-key
```

These values are found in your Supabase dashboard → Settings → API keys.

---

## 8. Running & Deploying

### Local Development
1. Ensure `.env.local` has all necessary keys
2. Install dependencies: `npm install`
3. Run: `npm run dev`
4. Open `http://localhost:3000` in browser

### Build & Deployment
- Build: `npm run build`
- Deploy to Vercel: Push to GitHub and connect repository to Vercel

---

## 9. Key Features (Done ✓)

- ✅ Landing page with premium animations
- ✅ Product search by category
- ✅ Public results/reports page
- ✅ Brand certification info
- ✅ Mobile app information
- ✅ Responsive design
- ✅ GSAP scroll animations

---

## 10. Future Scope (Not Currently Implemented)

- [ ] User authentication (consumer accounts)
- [ ] Barcode scanning functionality
- [ ] In-app product submission for testing
- [ ] Brand dashboard for managing certifications
- [ ] Payment integration for test orders
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Admin panel for uploading test results
- [ ] Social sharing
- [ ] Real-time notification system

---

## 11. API Routes (Currently None)

This is a static marketing website with no API routes yet. When features like authentication, product submission, or payments are added, API routes will be created in `/app/api/`.

All API routes should:
- Be thin (call services, don't embed business logic)
- Have `console.log` at start and end for debugging
- Follow the request → service → response pattern

---

## 12. Performance & Optimization

- GSAP animations optimized with ScrollTrigger
- Lazy-loaded images
- Responsive images with srcset
- Code-split by page via React Router

---

## 13. Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive (iOS Safari, Chrome Android)

---

## 14. Success Metrics

- Page loads in < 2 seconds
- Smooth 60fps animations
- Mobile-friendly (90+ Lighthouse score)
- All links working
- No console errors

---

## 15. How the App is Built

Think of the app like a series of requests and responses:

1. A user visits a page or clicks a button — that's the **input**
2. A route or server action receives the request and calls the right service
3. The service does **one job** and returns a result
4. The route sends the result back to the user — that's the **output**
5. If something fails, show a clear error — don't silently break

---

## 16. How to Write Code

- Write simple, readable code — clarity matters more than cleverness
- Make one change at a time
- Don't change code that isn't related to the current task
- Don't over-engineer — build exactly what's needed, nothing more
- Add a `console.log` at the start and end of each API route so it's easy to follow what's happening

If a big structural change is needed, explain why before making it.

---

## 17. Supabase Best Practices

- Always use RLS (Row Level Security) — never disable it
- Server-side Supabase client for all sensitive operations (API routes, server components)
- Candidate/user operations go through API routes so RLS doesn't need to expose rows publicly
- Signed URLs for all file/video access — never make the storage bucket public
- Never expose the `service_role` key in client-side code

---

## 18. Secrets & Safety

- Never put API keys or passwords directly in the code
- Never commit `.env.local` to GitHub
- Never expose Supabase `service_role` key in frontend code
- Ask before deleting or renaming any important files

