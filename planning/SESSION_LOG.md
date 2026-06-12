# NATARAJAN Abroad Studies Limited — Session Log

**Project:** NASL Website  
**Format:** Each session records goals, progress, decisions, blockers, and next steps.

---

## Session Template

```
## Session [ID] — [Date]
**Status:** In Progress / Completed
**Duration:** [X hours]
**Attendees:** [Names / Claude]

### Goals
- [ ] Goal 1
- [ ] Goal 2

### Completed
- ✅ Item done
- ✅ Item done

### Decisions Made
- Decision and reason

### Blockers / Pending from Client
- Item blocked on

### Next Session Goals
- [ ] Next item
```

---

---

## Session S001 — 12 June 2026
**Status:** ✅ Completed & Closed  
**Type:** Planning & Documentation  
**Duration:** ~3 hours  
**Attendees:** Keerthivasan (PM) · Claude (AI Assistant)

### Goals
- [x] Understand website requirements from docx
- [x] Recommend tech stack
- [x] Create Master Plan document
- [x] Create Design Style Guide
- [x] Research reference sites (Palanivel, go.study)
- [x] Update style guide based on reference sites
- [x] Spec animated avatar (South Indian attire)
- [x] Confirm avatar format (WebM with alpha)
- [x] Update company details from NZ Companies Office
- [x] Add image requirements throughout docs
- [x] Create full image inventory (IMAGE_REQUIREMENTS.md)
- [x] Create Project Workflow (PROJECT_WORKFLOW.md)
- [x] Create Sprint Plan (SPRINT_PLAN.md)
- [x] Create Session Log (SESSION_LOG.md)
- [x] Organise folder structure (planning/ + app/)
- [x] Create CLAUDE.md

### Completed
- ✅ Read and analysed `Natarajan_Website_Requirements.docx`
- ✅ Recommended tech stack: Next.js 15 + Payload CMS + Supabase + Tailwind CSS
- ✅ Created `MASTER_PLAN.md` (v1.0 → updated with images, avatar, real address)
- ✅ Created `DESIGN_STYLE_GUIDE.md` (v1.0 → v2.1)
  - Updated colour palette: Navy #1B3F7A + Orange #F97316 (Palanivel-inspired)
  - Added full component library (14 components)
  - Added avatar section (7.2a) — full spec, code, generation pipeline
- ✅ Fetched and analysed palaniveloverseas.com + go.study design patterns
- ✅ Confirmed Palanivel avatar format: WebM with alpha channel
  - Source confirmed: `framerusercontent.com/assets/suvwsblnxugtZEtx2dD6TXDfPpY.webm`
- ✅ Avatar spec updated: South Indian vesti + shirt (boy), saree/half-saree (girl)
- ✅ Avatar toggle: one at a time, boy/girl pill switcher with crossfade
- ✅ Self-generation pipeline documented: Kling AI → Unscreen → FFmpeg
- ✅ Fetched company details from NZ Companies Office
  - Address: 6C Kaweka Street, New Lynn, Auckland 0600, NZ
  - Company No: 9407052 | NZBN: 9429053461957
  - Incorporated: 20 February 2026
- ✅ Created `IMAGE_REQUIREMENTS.md` — 35+ images catalogued with AI prompts
- ✅ Created `PROJECT_WORKFLOW.md` — git strategy, branching, project structure, env vars
- ✅ Created `SPRINT_PLAN.md` — 5 sprints, full backlog with IDs and priorities
- ✅ Created `SESSION_LOG.md` (this file)
- ✅ Organised folder structure: `planning/` + `app/`
- ✅ Created `CLAUDE.md`

### Key Decisions Made
| Decision | Reason |
|---|---|
| Next.js 15 + Payload CMS | Full-stack, admin panel built-in, one codebase |
| PostgreSQL via Supabase | Free tier, managed, works seamlessly with Payload |
| Avatar: WebM with alpha | Confirmed from Palanivel source URL — not Lottie |
| South Indian vesti + saree | Client preference, cultural relevance |
| Avatar toggle (not side-by-side) | Client request — one at a time |
| Orange #F97316 for CTAs | Inspired by Palanivel proven CTA colour |
| Self-generate avatars | No outsourcing — use Kling AI + Unscreen + FFmpeg |
| AWS SES / SMTP for email | Own domain email, admin panel integration |
| Vercel for hosting | Zero-config for Next.js, free SSL, auto-deploys |

### Pending from Client
| # | Item |
|---|---|
| 1 | WhatsApp number |
| 2 | Phone number |
| 3 | Contact email address |
| 4 | Email for sending (own domain) |
| 5 | Founder professional photo |
| 6 | YouTube channel URL |
| 7 | Logo file |
| 8 | Domain name preference |
| 9 | Google + JD rating scores |
| 10 | Testimonial content (student quotes + photos) |

### Session S001 — Final State
| Item | State |
|---|---|
| Git repo | ✅ Initialised — `master` + `develop` branches |
| Initial commit | ✅ `29bbf91` — Sprint 0 complete |
| `docs/` duplicate | ✅ Removed — `planning/` is single source of truth |
| `app/` folder | ✅ Created — empty, ready for Next.js scaffold |
| `CLAUDE.md` | ✅ Created at root |
| Sprint 0 | ✅ Complete |
| Sprint 1 | 🔜 Ready to start next session |

### Next Session Goals (S002)
- [ ] Generate hero images (5 pages) using Kling AI / DALL-E 3
- [ ] Generate Boy + Girl avatar WebM files (Kling → Unscreen → FFmpeg)
- [ ] Create GitHub remote repo and push
- [ ] Scaffold Next.js 15 + Payload CMS inside `app/`
- [ ] Set up Supabase PostgreSQL
- [ ] Configure Tailwind with brand colours and fonts
- [ ] Build global layout: Header + Footer + WhatsApp float
- [ ] Deploy to Vercel preview URL

---

---

## Session S002 — [Date TBD]
**Status:** 🔜 Not Started  
**Type:** Development — Sprint 1 Start

### Goals
- [ ] Git init + GitHub repo
- [ ] Next.js 15 scaffold
- [ ] Payload CMS setup
- [ ] Supabase connect
- [ ] Tailwind brand config
- [ ] Global layout (Header + Footer + WhatsApp float)
- [ ] Vercel preview deploy

*(Fill in during/after session)*

---

## Session S003 — [Date TBD]
**Status:** 🔜 Not Started  
**Type:** Development — Sprint 1 Complete / Sprint 2 Start

*(Fill in during/after session)*

---
