# NATARAJAN Abroad Studies Limited — Project Workflow

**Version:** 1.0 | **Date:** 12 June 2026

---

## 1. Project Overview

| Field | Value |
|---|---|
| **Project** | NASL Website |
| **Client** | Natarajan Abroad Studies Limited |
| **Stack** | Next.js 15 · Payload CMS · PostgreSQL (Supabase) · Tailwind CSS |
| **Hosting** | Vercel (frontend) + Supabase (database) |
| **Repo** | `nasl` (local) → GitHub (remote) |
| **Start Date** | 12 June 2026 |
| **Target Launch** | Mid-July 2026 |

---

## 2. Repository Setup

### 2.1 Git Initialisation

```bash
# From project root: g:\PROJECTS\GB\nasl
git init
git add .
git commit -m "chore: initial project setup with documentation"
```

### 2.2 GitHub Remote

```bash
# Create repo on GitHub first (github.com/new)
# Repo name: nasl-website
git remote add origin https://github.com/<org>/nasl-website.git
git push -u origin main
```

### 2.3 Branch Strategy

```
main          → Production branch. Only merged via PR from develop.
develop       → Staging/integration branch. All features merge here first.
feature/*     → Individual feature branches. Branched from develop.
fix/*         → Bug fix branches.
docs/*        → Documentation-only changes.
```

**Branch naming examples:**
```
feature/home-page
feature/study-nz-page
feature/why-nz-page
feature/about-page
feature/contact-page
feature/contact-form
feature/admin-panel
feature/animated-avatars
feature/seo-setup
feature/google-maps
fix/mobile-nav
fix/form-validation
docs/update-master-plan
```

### 2.4 Commit Message Convention

Format: `type(scope): short description`

| Type | When to use |
|---|---|
| `feat` | New feature or page |
| `fix` | Bug fix |
| `style` | UI/CSS changes only |
| `refactor` | Code restructure, no behaviour change |
| `chore` | Config, deps, tooling |
| `docs` | Documentation only |
| `perf` | Performance improvement |
| `test` | Tests added/changed |

**Examples:**
```
feat(home): add hero section with animated avatar toggle
feat(contact): add form with AWS SES email integration
fix(mobile): fix hamburger menu not closing on link click
style(hero): adjust avatar positioning on tablet breakpoint
chore: add tailwind config with brand colours
docs: update sprint plan with session 2 progress
```

### 2.5 Pull Request Workflow

```
1. Branch from develop:      git checkout -b feature/page-name develop
2. Build the feature
3. Commit with convention:   git commit -m "feat(page): description"
4. Push branch:              git push origin feature/page-name
5. Open PR → develop         (title, description, screenshots)
6. Self-review diff
7. Merge PR → squash commits preferred
8. Delete branch after merge
```

**PR → main (deploy):**
```
1. Open PR: develop → main
2. Verify staging looks correct
3. Merge → triggers Vercel production deploy
```

---

## 3. Project Structure

```
nasl/
├── docs/                          ← All planning documents
│   ├── MASTER_PLAN.md
│   ├── DESIGN_STYLE_GUIDE.md
│   ├── IMAGE_REQUIREMENTS.md
│   ├── PROJECT_WORKFLOW.md        ← This file
│   ├── SPRINT_PLAN.md
│   └── SESSION_LOG.md
│
├── src/
│   ├── app/                       ← Next.js App Router
│   │   ├── (frontend)/            ← Public pages
│   │   │   ├── page.tsx           ← Home /
│   │   │   ├── study-in-new-zealand/page.tsx
│   │   │   ├── why-new-zealand/page.tsx
│   │   │   ├── about-us/page.tsx
│   │   │   └── contact-us/page.tsx
│   │   ├── (payload)/             ← Payload CMS admin
│   │   │   └── admin/[[...segments]]/page.tsx
│   │   └── api/                   ← API routes
│   │       ├── contact/route.ts   ← Contact form submission
│   │       └── [...payload]/route.ts
│   │
│   ├── components/                ← Reusable UI components
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── WhatsAppFloat.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── HeroAvatar.tsx
│   │   │   ├── StatsBar.tsx
│   │   │   ├── ServicesCards.tsx
│   │   │   └── Testimonials.tsx
│   │   ├── shared/
│   │   │   ├── CTABand.tsx
│   │   │   ├── PageHero.tsx
│   │   │   ├── SectionLabel.tsx
│   │   │   └── RatingBadge.tsx
│   │   └── contact/
│   │       └── ContactForm.tsx
│   │
│   ├── collections/               ← Payload CMS collections
│   │   ├── Leads.ts
│   │   ├── Pages.ts
│   │   └── Media.ts
│   │
│   ├── lib/
│   │   └── email.ts               ← AWS SES / SMTP email helper
│   │
│   └── styles/
│       └── globals.css            ← Tailwind + custom animations
│
├── public/
│   ├── images/                    ← All page images (WebP)
│   ├── avatars/                   ← boy-vesti.webm, girl-saree.webm
│   ├── icons/                     ← SVG icons
│   └── logo/                      ← Logo files
│
├── .env.local                     ← Local env vars (never committed)
├── .env.example                   ← Template for env vars
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── payload.config.ts
└── package.json
```

---

## 4. Environment Variables

```bash
# .env.example — copy to .env.local and fill in

# Database (Supabase)
DATABASE_URI=postgresql://postgres:[password]@[host]:5432/postgres

# Payload CMS
PAYLOAD_SECRET=your-random-32-char-secret

# Email — AWS SES
AWS_REGION=ap-southeast-2
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
FROM_EMAIL=info@natarajanabroad.co.nz
TO_EMAIL=prakash@natarajanabroad.co.nz

# OR Email — SMTP
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
SMTP_USER=info@natarajanabroad.co.nz
SMTP_PASS=your-smtp-password

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-maps-api-key

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=64XXXXXXXXX
```

---

## 5. Development Commands

```bash
# Install dependencies
npm install

# Run development server (localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server locally
npm run start

# Type check
npx tsc --noEmit

# Lint
npm run lint
```

---

## 6. Deployment

### Vercel (Frontend + API)
1. Connect GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy: `git push origin main` → auto-deploys

### Supabase (Database)
1. Create project at supabase.com
2. Copy `DATABASE_URI` connection string
3. Payload CMS auto-runs migrations on first start

### Domain Setup
1. Add domain in Vercel dashboard
2. Point DNS → Vercel nameservers
3. SSL auto-provisioned by Vercel

---

## 7. Definition of Done

A feature is **Done** when:
- [ ] Code is complete and working
- [ ] Mobile responsive (tested at 320px, 768px, 1280px)
- [ ] No TypeScript errors (`npx tsc --noEmit` passes)
- [ ] No console errors in browser
- [ ] Merged to `develop` via PR
- [ ] Visually reviewed in browser

A sprint is **Done** when:
- [ ] All feature branches merged to `develop`
- [ ] `develop` deployed to Vercel preview
- [ ] Client review completed (if applicable)
- [ ] SESSION_LOG.md updated

---

## 8. Skills Required

| Skill | Required Level | Role |
|---|---|---|
| Next.js 15 (App Router) | Advanced | Frontend + API |
| TypeScript | Intermediate | All code |
| Tailwind CSS | Intermediate | Styling |
| Payload CMS 3.x | Basic–Intermediate | Admin panel |
| PostgreSQL / Supabase | Basic | Database |
| AWS SES / Nodemailer | Basic | Email |
| Git / GitHub | Intermediate | Version control |
| Vercel | Basic | Deployment |
| FFmpeg | Basic | Avatar video processing |
| AI image tools (Kling, DALL-E) | Basic | Asset generation |

---

## 9. Key Contacts

| Role | Name | Contact |
|---|---|---|
| Client / Founder | Prakash Natarajan | TBC |
| Developer | TBC | TBC |
| Designer | TBC | TBC |

---

## 10. .gitignore (Copy to project root)

```gitignore
# Dependencies
node_modules/

# Next.js
.next/
out/

# Environment variables — NEVER commit these
.env
.env.local
.env.*.local

# Payload CMS
media/

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp

# Build outputs
dist/
build/

# Logs
*.log
npm-debug.log*

# TypeScript
*.tsbuildinfo
```
