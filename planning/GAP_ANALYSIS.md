# NASL Website — Gap Analysis Record

**Prepared:** 13 June 2026  
**Source document:** `Natarajan_Website_Requirements.docx`  
**Reviewed by:** Keerthivasan · Claude  
**Status:** Fixed gaps recorded below. Review before each sprint.

---

## ✅ FIXED GAPS (Resolved in Session S008)

| # | Gap | Fix Applied | File(s) Changed |
|---|---|---|---|
| F1 | Wrong URL slugs (`/study-in-nz`, `/why-nz`, `/about`, `/contact`) | Renamed all 4 route folders to match docx (`/study-in-new-zealand`, `/why-new-zealand`, `/about-us`, `/contact-us`) | Route folders + all hrefs in 10+ components |
| F2 | All internal `href` links used old slugs | Updated every component and page file | Header, Footer, ServicesCards, AdmissionSteps, WhyPrakash, FounderProfile, PRPathway, all 4 page files |
| F3 | No Open Graph (OG) tags — social sharing broken | Added full `openGraph` + `twitter` metadata to all 5 pages | All 5 `page.tsx` files |
| F4 | No canonical URLs | Added `alternates: { canonical }` to all 5 pages | All 5 `page.tsx` files |
| F5 | No XML sitemap | Created `app/sitemap.ts` — auto-generates `/sitemap.xml` at runtime | `app/src/app/sitemap.ts` |
| F6 | No robots.txt | Created `app/robots.ts` — disallows `/admin`, references sitemap | `app/src/app/robots.ts` |
| F7 | YouTube section missing on Home (§4.5) | Added `YouTubeSection` — placeholder shown until URL provided | `components/home/YouTubeSection.tsx` + `(frontend)/page.tsx` |
| F8 | Testimonials section missing on Home (§4.6) | Added `TestimonialsSection` — 3 placeholder cards with yellow warning banner | `components/home/TestimonialsSection.tsx` + `(frontend)/page.tsx` |
| F9 | YouTube channel highlight missing on About Us (§4.20) | Reused `YouTubeSection` on About Us page | `(frontend)/about-us/page.tsx` |
| F10 | QS Rankings of NZ universities missing (§4.16) | Added `QSRankings` — table + mobile cards with QS 2025 data for 6 universities | `components/why-nz/QSRankings.tsx` + `(frontend)/why-new-zealand/page.tsx` |
| F11 | Student life photo grid missing (§4.16) | Added `StudentLifeGrid` — 4 gradient placeholder cards (swap with images later) | `components/why-nz/StudentLifeGrid.tsx` + `(frontend)/why-new-zealand/page.tsx` |
| F12 | Home CTABand `primaryHref="/contact"` used wrong slug | Fixed to `/contact-us` | `(frontend)/page.tsx` |

---

## 🟡 DELIBERATE DEVIATIONS (Design decisions — not bugs)

| # | Requirement (docx) | What We Built | Decision & Reason |
|---|---|---|---|
| D1 | Avatar: **Lottie `.json`** | **WebM with alpha channel** | Lottie has poor browser support for transparency + large file sizes. WebM VP9 with alpha is lighter and universally supported. Decision recorded in `DESIGN_STYLE_GUIDE.md`. |
| D2 | Hero primary CTA: "Contact Us on WhatsApp" | Primary: "Get Free Advice" → `/contact-us`; WhatsApp is secondary | Contact form captures lead to DB. WhatsApp is still prominent as secondary. **Review with client before launch.** |
| D3 | Hero secondary CTA: "Learn More" (scrolls down) | "Explore Courses" → `/study-in-new-zealand` | Navigates to dedicated page instead of scrolling. Debatable — easy to revert if client prefers scroll. |
| D4 | Work rights: **25 hrs/week** (docx §4.15) | We show **20 hrs** everywhere | NZ Immigration as of 2024 allows 20 hrs during study (not 25). Docx appears outdated. **Confirm with client / Immigration NZ before launch.** |
| D5 | Service cards: thumbnail images per card | Icon-only cards (no images) | Images not yet generated. Cards designed to accept images in future. |
| D6 | CTA bands: background image overlays | Solid orange background | Background images not yet generated. Easy to add once images are ready. |
| D7 | Page hero sections: full-width banner images | Gradient backgrounds with blob decorations | Images not yet generated. Modern gradient approach is intentional and looks clean. |

---

## 🔴 REMAINING GAPS (Blocked on client / infrastructure)

| # | Gap | Blocked By | Sprint |
|---|---|---|---|
| R1 | **AWS SES email** — form submits to DB only, no email to founder | Client email config + AWS credentials | Sprint 3 |
| R2 | **Google Analytics 4** — not integrated | Client GA4 measurement ID | Sprint 4 |
| R3 | **SEO fields managed from Payload admin** — currently hardcoded | Payload SEO collection setup (Sprint 4 task) | Sprint 4 |
| R4 | **Real testimonials** — 3 placeholder cards on Home | Client to provide student testimonial content | Sprint 4 |
| R5 | **YouTube URL** — placeholder shown on Home + About | Client to provide YouTube channel URL | Sprint 3 |
| R6 | **WhatsApp number** — `64000000000` placeholder throughout | Client to provide (`grep 64000000000` to find all occurrences) | Sprint 3 |
| R7 | **Phone number** — placeholder in Footer + ContactInfo | Client to provide | Sprint 3 |
| R8 | **Contact email** — placeholder in Footer + ContactInfo | Client to provide | Sprint 3 |
| R9 | **Founder photo** — emoji placeholder on About + Hero | Client to provide `founder-prakash.webp` | Sprint 3 |
| R10 | **Logo file** — text brand name used as fallback | Client to provide logo file | Sprint 3 |
| R11 | **Domain name** — `natarajanabroad.co.nz` used as placeholder in metadata/sitemap | Client to confirm preferred domain | Sprint 4 |
| R12 | **All AI-generated images** — hero backgrounds, service card thumbnails, step illustrations, benefit illustrations, student life photos | AI generation pipeline (Kling AI → Unscreen → FFmpeg) | Sprint 3 |
| R13 | **Google + JD rating scores** — hardcoded `4.8` / `4.7` | Client to confirm from their actual listings | Sprint 3 |
| R14 | **Animated avatars (WebM)** — emoji placeholder in Hero | AI generation pipeline (Kling AI → animate → Unscreen → FFmpeg) | Sprint 3 |

---

## ➕ ADDED BEYOND REQUIREMENTS (We over-delivered)

| # | What We Added | Value | Notes |
|---|---|---|---|
| A1 | **StatsBar** section on Home — 4 animated stat cards | Strong trust signal above the fold | Not in docx; added as design decision |
| A2 | **AdmissionSteps overview** on Home | Quick visual summary before users go deeper | Docx had full process only on Study in NZ page |
| A3 | **WhyPrakash** full section on Home | Key trust-building section | Docx mentioned this briefly; we made it a dedicated section |
| A4 | **Detailed NZQF CSS chart** (L1–L10 with NASL badges) | Visual explanation of NZ qualification ladder | Docx asked for a diagram image; we built a coded version |
| A5 | **Work rights FAQ cards** on Why NZ | Answers common student questions inline | Beyond requirements; adds SEO value |
| A6 | **PR Pathway 5-step timeline** on Why NZ | Concrete roadmap for residency-focused students | Beyond requirements |
| A7 | **PageHero with 6 stat cards** on each inner page | Modern, data-rich page entrances | Docx had simple banner + title |
| A8 | **ThemeSwitcher** — dev-only colour preview tool | Lets client choose a theme without rebuilding | Dev tool; will be removed before launch |
| A9 | **Floating achievement cards** in home hero | Visual proof points above the fold | Beyond requirements |
| A10 | **QS Rankings table** on Why NZ | SEO-rich content + credibility | Beyond requirements |

---

## Checklist — Before Launch

- [ ] Confirm avatar technology with client (WebM vs Lottie — D1)
- [ ] Confirm hero CTA order with client (D2)
- [ ] Verify work rights hours: 20 or 25 hrs/week with NZ Immigration (D4)
- [ ] Replace `64000000000` with real WhatsApp number (R6)
- [ ] Replace phone/email placeholders (R7, R8)
- [ ] Replace `natarajanabroad.co.nz` with confirmed domain across all metadata, sitemap, and canonical URLs (R11)
- [ ] Wire AWS SES email (R1)
- [ ] Add GA4 measurement ID (R2)
- [ ] Upload founder photo + swap emoji placeholder (R9)
- [ ] Provide YouTube channel URL + swap placeholder (R5)
- [ ] Generate all AI images and replace placeholders (R12)
- [ ] Confirm Google + JD rating scores (R13)
- [ ] Generate and embed animated avatars (R14)
- [ ] Replace placeholder testimonials with real student content (R4)
- [ ] Remove ThemeSwitcher from production build (A8)
- [ ] Run Lighthouse audit — target score > 90 (requirement §9)
- [ ] Cross-browser test: Chrome, Firefox, Safari, Edge (requirement §8)

---

*Last updated: 13 June 2026 — S008*  
*Next review: Before Sprint 3 kickoff*
