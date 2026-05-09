# Trustified — Supplement Testing & Verification Platform

A premium marketing website for Trustified, helping consumers make confident supplement purchases through third-party lab testing and brand certifications.

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18-green)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Database Setup](#database-setup)
- [Deployment](#deployment)
- [Development Guidelines](#development-guidelines)
- [Contributing](#contributing)
- [License](#license)

---

## 📌 Overview

**Trustified** is a supplement testing platform that provides:

- **Consumer-Side**: Independent lab test results for supplements (protein, vitamins, pre-workout, etc.)
- **Brand-Side**: Certification and credibility building through third-party testing

Every product is tested by **Eurofins** (ISO 17025 accredited lab used by the FDA) for authenticity, contamination, and label accuracy. Results are consumer-funded (not brand-funded) to ensure unbiased testing.

**Website Purpose**: Marketing and education hub for consumers and supplement brands.

---

## ✨ Features

- 🔍 **Searchable Product Database** — Find tested supplements by category
- 📊 **Detailed Test Reports** — View lab results with PDF certificates
- 🏢 **Brand Certification Program** — B2B offerings for manufacturers
- 📱 **Responsive Design** — Mobile-first, works on all devices
- ✨ **Smooth Animations** — Premium GSAP scroll effects
- 🔐 **Modern Security** — Supabase RLS and signed URLs
- ⚡ **Fast Performance** — Next.js SSR and optimized images

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Language** | TypeScript |
| **Framework** | Next.js@latest (App Router) |
| **Styling** | Tailwind CSS v4 |
| **Animations** | GSAP 3 + ScrollTrigger |
| **Backend** | Supabase (Postgres, Auth, Storage) |
| **Hosting** | Vercel |
| **Database Client** | @supabase/supabase-js, @supabase/ssr |

---

## 📦 Prerequisites

Before you begin, ensure you have:

- **Node.js** ≥ 18.0.0 ([Download](https://nodejs.org))
- **npm** or **yarn** (comes with Node.js)
- **Git** ([Download](https://git-scm.com))
- A **Supabase account** ([Free tier](https://supabase.com))

Verify installation:
```bash
node --version    # Should be v18.0.0 or higher
npm --version     # Should be v8.0.0 or higher
git --version     # Should show git version
```

---

## 💻 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/trustified/trustified-website.git
cd trustified-website
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js, React, TypeScript
- Tailwind CSS, GSAP
- Supabase client libraries

---

## 🔑 Environment Setup

### 1. Create `.env.local` File
Create a file named `.env.local` in the project root:

```bash
cp .env.example .env.local  # (if .env.example exists, or create manually)
```

### 2. Add Supabase Keys

Go to your **Supabase Dashboard** → **Settings** → **API** and copy:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anonymous-key-here
```

**Where to find these:**
1. Sign in to [Supabase Console](https://app.supabase.com)
2. Select your project
3. Go to **Settings** → **API** tab
4. Copy the **Project URL** (SUPABASE_URL)
5. Copy the **`anon` public API key** (SUPABASE_ANON_KEY)

**⚠️ Important:**
- Never commit `.env.local` to GitHub
- Never share these keys publicly
- The `anon` key is safe to expose (it's public); never use `service_role` key in frontend code
- `.env.local` is in `.gitignore` — you're protected ✓

---

## 🚀 Running Locally

### Development Server
```bash
npm run dev
```

Open your browser at: **`http://localhost:3000`**

The page will auto-refresh as you edit files.

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Preview Production Build
```bash
npm run build
npm start
```

---

## 📂 Project Structure

```
trustified-website/
├── app/                          # Next.js App Router (pages)
│   ├── page.tsx                  # Home page (/)
│   ├── (pages)/                  # Route grouping
│   │   ├── results/page.tsx
│   │   ├── results/[slug]/page.tsx
│   │   ├── how-it-works/page.tsx
│   │   ├── for-brands/page.tsx
│   │   ├── about/page.tsx
│   │   └── app/page.tsx
│   ├── api/                      # API routes (backend)
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/                   # Reusable React components
│   ├── layout/                   # Header, Footer
│   ├── sections/                 # Page sections (Hero, Stats, etc.)
│   └── ui/                       # Buttons, Badges, etc.
├── lib/                          # Utility functions
│   ├── supabase/                 # Supabase clients
│   │   ├── client.ts             # Browser client
│   │   └── server.ts             # Server-side client (SSR)
│   └── products.ts               # Product utilities
├── hooks/                        # Custom React hooks
│   ├── useGSAP.ts
│   └── useScrollTrigger.ts
├── animations/                   # GSAP animations
│   ├── sequences.ts
│   └── variants.ts
├── types/                        # TypeScript types
│   ├── database.ts               # Supabase table types
│   └── index.ts                  # Shared types
├── supabase/                     # Database setup
│   └── migrations/               # SQL migrations
├── public/                       # Static files (images, fonts)
│   └── images/
├── .env.local                    # Environment variables (local, not committed)
├── next.config.js                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS setup
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies & scripts
└── README.md                     # This file
```

---

## 🗄 Database Setup

The database schema is managed with Supabase migrations.

### Current Tables

#### **brands**
```sql
- id (uuid) — Primary key
- name (text) — Brand name
- slug (text) — URL-friendly name
- logo_url (text)
- website_url (text)
- certification_status (enum) — certified | not_certified | gold_certified
```

#### **products**
```sql
- id (uuid) — Primary key
- name (text) — Product name
- brand_id (uuid) — Foreign key to brands
- slug (text) — URL-friendly name
- category (text) — Product type
- batch_number (text)
- test_date (date)
- status (enum) — pass | fail | gold | nmr
- certification_level (enum)
- lab_name (text)
- lab_report_url (text) — PDF certificate link
- product_image_url (text)
- purchase_link (text)
- youtube_url (text) — Unboxing/testing video
- is_published (boolean)
- test_parameters (jsonb) — Test result details
```

#### **admin_users**
```sql
- id (uuid) — Foreign key to auth.users
- email (text)
- role (text)
- created_at (timestamptz)
```

**View the full schema:** [supabase/migrations/20260509_initial_schema.sql](supabase/migrations/20260509_initial_schema.sql)

---

## 🌐 Deployment

### Deploy to Vercel

**Vercel** is the recommended hosting platform (made by Next.js creators).

#### Option 1: CLI (Fastest)
```bash
npm install -g vercel
vercel
```

#### Option 2: GitHub + Vercel Dashboard
1. Push your repository to **GitHub**
2. Visit [vercel.com](https://vercel.com)
3. Click **Import Project**
4. Connect your GitHub repo
5. Add **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click **Deploy**

**That's it!** Your site is now live.

### Environment Variables on Vercel
1. Go to your project on Vercel
2. Click **Settings** → **Environment Variables**
3. Add the same keys from `.env.local`
4. Redeploy to apply changes

---

## 👨‍💻 Development Guidelines

### Before Writing Code
1. **Always read first**: `Claude.MD` + `project_specs.md`
2. **Create/update specs** before building
3. **Ask if unclear** — don't guess

### Code Style
- Write **simple, readable code** — clarity > cleverness
- **One change at a time** per commit
- **Don't over-engineer** — build exactly what's needed
- Add `console.log` at start/end of API routes for debugging

### Testing
- Run `npm run build` and fix TypeScript errors
- Start dev server `npm run dev` and check console
- Manually test features in browser
- Verify existing features still work

### Architecture Pattern
Every feature follows this pattern:
```
User Input → Route/Server Action → Service → Database → Response
```

### Supabase Rules
- ✅ Always use **RLS** (Row Level Security)
- ✅ Use **server-side client** in API routes & server components
- ✅ Use **browser client** only in client components
- ✅ Use **signed URLs** for file/video access
- ❌ Never expose `service_role` key in frontend

---

## 🤝 Contributing

We welcome contributions! Here's how:

### 1. Create a Branch
```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes
- Follow the guidelines in [project_specs.md](project_specs.md)
- Commit frequently with clear messages
```bash
git add .
git commit -m "feat: add product search filtering"
```

### 3. Push & Create Pull Request
```bash
git push origin feature/your-feature-name
```

Then open a **Pull Request** on GitHub. Include:
- What changed
- Why it changed
- How to test it

### Commit Message Format
```
feat: add new feature
fix: fix bug description
docs: update documentation
style: formatting changes
```

---

## 🔒 Security

- **Never commit** `.env.local`
- **Never share** API keys in messages, issues, or PRs
- **Always use** signed URLs for sensitive file access
- **Always enable** RLS on Supabase tables
- **Rotate keys** periodically on Supabase

---

## 📱 Browser Support

- ✅ Chrome/Chromium (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Edge (latest 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

---

## 🐛 Troubleshooting

### Issue: `npm install` fails
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
**Solution:**
```bash
npm run dev -- -p 3001  # Use port 3001 instead
```

### Issue: Supabase connection error
**Solution:**
1. Check `.env.local` has correct keys
2. Verify keys haven't been rotated on Supabase dashboard
3. Check internet connection
4. Restart dev server: `npm run dev`

### Issue: Build fails with TypeScript errors
**Solution:**
```bash
npm run build
# Read error messages carefully, then fix the file
```

---

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [GSAP Docs](https://gsap.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 📄 License

MIT License — See [LICENSE](LICENSE) file for details.

---

## 🤙 Support

- **Issues?** Open a GitHub issue
- **Questions?** Check existing issues first
- **Ideas?** Start a discussion

---

**Last Updated:** May 9, 2026  
**Maintainer:** Trustified Team
