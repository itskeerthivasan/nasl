# NASL Website — Claude Context

**Project:** Natarajan Abroad Studies Limited — Website  
**Client:** Prakash Natarajan  
**Working Directory:** `g:\PROJECTS\GB\nasl`

---

## Folder Structure

```
nasl/
├── CLAUDE.md                              <- read this first every session
├── .gitignore
├── planning/                              <- ALL planning docs
│   ├── MASTER_PLAN.md                     <- Page content, tech stack, client checklist
│   ├── DESIGN_STYLE_GUIDE.md              <- Colours, fonts, 14 components, avatar spec
│   ├── IMAGE_REQUIREMENTS.md              <- 35+ images with AI prompts + folder map
│   ├── PROJECT_WORKFLOW.md                <- Git branching, structure, env vars, deploy
│   ├── SPRINT_PLAN.md                     <- Full backlog, 5 sprints, priorities
│   ├── sessions/                          <- One file per session
│   │   ├── INDEX.md                       <- Session overview table + template
│   │   ├── S001-2026-06-12.md             <- Closed
│   │   ├── S002-TBD.md                    <- Next
│   │   └── S003-TBD.md                    <- Queued
│   └── Natarajan_Website_Requirements.docx
└── app/                                   <- Next.js app code (Sprint 1)
```

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| CMS / Admin | Payload CMS 3.x |
| Database | PostgreSQL via Supabase |
| Styling | Tailwind CSS |
| Email | AWS SES or SMTP (own domain) |
| Hosting | Vercel + Supabase |
| Analytics | Google Analytics 4 |

---

## Key Facts

| Field | Value |
|---|---|
| Company | Natarajan Abroad Studies Limited |
| Company No. | 9407052 |
| NZBN | 9429053461957 |
| Registered Address | 6C Kaweka Street, New Lynn, Auckland 0600, NZ |
| Incorporated | 20 February 2026 |
| Founder | Prakash Natarajan |
| Pages | Home · Study in NZ · Why NZ · About Us · Contact Us |
| Admin panel | /admin (Payload CMS — leads + SEO management) |

---

## Design Decisions (Already Made)

- **Primary colour:** Navy `#1B3F7A`
- **CTA colour:** Orange `#F97316` (inspired by palaniveloverseas.com)
- **Fonts:** Poppins (headings) + Inter (body)
- **Avatar:** WebM with alpha channel — NOT Lottie, NOT PNG
  - Boy: South Indian white vesti + shirt, thumbs-up
  - Girl: South Indian saree/half-saree, welcoming wave
  - Toggle: one avatar at a time, pill switcher (boy/girl)
  - Rating badges: Google ⭐ + JD ⭐ floating beside avatar
- **Reference sites:** palaniveloverseas.com · go.study
- **Contact form:** saves to DB (Leads collection) + sends email via AWS SES

---

## Current Sprint Status

**Sprint 0 — Planning:** ✅ Completed (12 June 2026)  
**Sprint 1 — Setup:** 🔜 Not started (target: week of 16 June 2026)

See `planning/SPRINT_PLAN.md` for full backlog and sprint details.  
See `planning/sessions/INDEX.md` for session history.

---

## Pending from Client

| # | Item |
|---|---|
| 1 | WhatsApp number |
| 2 | Phone number |
| 3 | Contact email |
| 4 | Email for sending (own domain) |
| 5 | Founder professional photo |
| 6 | YouTube channel URL |
| 7 | Logo file |
| 8 | Domain name preference |
| 9 | Google + JD rating scores |
| 10 | Testimonial content |

---

## How to Start Development (Sprint 1)

```bash
# 1. Navigate into app folder
cd app

# 2. Scaffold Next.js app with Payload CMS
npx create-payload-app@latest . --template website

# 3. Install dependencies
npm install

# 4. Copy env template
cp .env.example .env.local
# Fill in: DATABASE_URI, PAYLOAD_SECRET, AWS keys, etc.

# 5. Run dev server
npm run dev
# → http://localhost:3000        (website)
# → http://localhost:3000/admin  (Payload CMS admin)
```

---

## Git Workflow

```bash
# Branch from develop for every feature
git checkout -b feature/page-name develop

# Commit convention: type(scope): description
git commit -m "feat(home): add hero section with animated avatar"

# PR → develop → reviewed → merged
# develop → main → auto-deploys to Vercel
```

Full git details: `planning/PROJECT_WORKFLOW.md`

---

## Image Generation

All images AI-generated using Kling AI / Midjourney / DALL-E 3.  
Full list with prompts: `planning/IMAGE_REQUIREMENTS.md`

**Avatar pipeline (no outsourcing):**
1. Kling AI → generate character still image
2. Kling AI / Runway → animate to video
3. Unscreen.com → remove background
4. FFmpeg → encode to `.webm` with alpha

```bash
ffmpeg -i input.mov -c:v libvpx-vp9 -pix_fmt yuva420p -auto-alt-ref 0 -b:v 0 -crf 33 output.webm
```

---

## Session Conventions

When starting a new Claude session on this project:
1. Read this CLAUDE.md first
2. Check `planning/SESSION_LOG.md` for latest session status
3. Check `planning/SPRINT_PLAN.md` for current sprint and open tasks
4. Reference `planning/MASTER_PLAN.md` for page content specs
5. Reference `planning/DESIGN_STYLE_GUIDE.md` for all UI decisions
