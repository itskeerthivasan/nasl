# NATARAJAN Abroad Studies Limited — Website Master Plan

**Version:** 1.0  
**Prepared By:** Development Team  
**Date:** 12 June 2026  
**Client:** Prakash Natarajan — Natarajan Abroad Studies Limited  

---

## 1. Project Overview

A professional 5-page marketing website for an education consultancy registered in New Zealand. The site's primary goal is to inform, attract, and convert prospective students (primarily from India) into leads by encouraging them to contact the founder directly.

**Business Goals:**
- Establish a credible digital presence for the consultancy
- Drive contact inquiries via WhatsApp and the contact form
- Rank on Google for New Zealand study-related searches (SEO)
- Allow the founder to manage leads and SEO from an admin panel

---

## 2. Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Framework | Next.js 15 (App Router) | Full-stack — frontend + API routes |
| CMS / Admin | Payload CMS 3.x | Admin panel, SEO management, leads storage |
| Database | PostgreSQL (Supabase) | Stores leads, SEO settings, content |
| Styling | Tailwind CSS | Responsive UI |
| Email | AWS SES / SMTP (own domain) | Contact form email delivery |
| Hosting | Vercel (frontend) + Supabase (DB) | Production deployment |
| Analytics | Google Analytics 4 | Visitor tracking and campaign monitoring |

---

## 3. Site Structure

| # | Page | URL Slug | Purpose |
|---|---|---|---|
| 1 | Home | `/` | Primary landing page; hero, CTA, intro |
| 2 | Study in New Zealand | `/study-in-new-zealand` | Courses, fees, admission process |
| 3 | Why New Zealand | `/why-new-zealand` | Benefits, work rights, PR pathway |
| 4 | About Us | `/about-us` | Founder profile, trust building |
| 5 | Contact Us | `/contact-us` | Contact form, office info, map |
| 6 | Admin Panel | `/admin` | Payload CMS admin (private) |

---

## 4. Detailed Page Content

---

### Page 1 — Home (`/`)

#### 4.1 Header (Global — appears on all pages)
- **Logo / Brand Name:** NATARAJAN Abroad Studies Limited
- **Navigation Links:** Home | Study in New Zealand | Why New Zealand | About Us | Contact Us
- **Sticky header** on scroll
- Mobile: hamburger menu

#### 4.2 Hero / Main Banner

**Images required:**
- `hero-home.webp` — Full-width background: Indian students on NZ university campus, vibrant, aspirational. 1920×1080px.

**Layout:** 2-column split (desktop) — Left: text + CTAs | Right: 3D animated avatar

**Left column:**
- **Headline:** "Stay confident — success is guaranteed."
- **Tagline:** "No confusion. No misleading promises. Speak directly with the founder – Prakash Natarajan and get genuine guidance and support."
- **Primary CTA Button:** "Contact Us on WhatsApp" → `https://wa.me/<number>` (TBC)
- **Secondary CTA:** "Learn More" → scrolls to intro section

**Right column — Animated Avatars (Lottie):**
- **Type:** Fully animated Lottie (`.json`) — NOT a static image
- **Two avatars:** South Indian Boy + South Indian Girl — shown **one at a time**
- **Toggle switcher:** "👦 Boy / 👧 Girl" pill buttons below avatar to switch between them
- **Boy avatar:** White Vesti (veshti) with gold border + white formal shirt, thumbs-up pose
- **Girl avatar:** Silk Saree or Half-Saree (bright colour + gold border), jasmine in hair, welcoming wave
- **Art style:** 3D cartoon, same as palaniveloverseas.com reference avatar
- **Animation:** 3–5 sec seamless idle loop (body sway + gesture)
- **Google Rating badge** floating beside avatar (⭐ rating — TBC from client's Google Business)
- **JD Rating badge** floating beside avatar (⭐ rating — TBC from client's JD listing)
- Badges have independent slow float animation

**Mobile:** Avatar stacked above headline, centered, toggle below avatar

#### 4.3 Intro Section
- Short paragraph introducing the consultancy
- 3 trust icons/stats (e.g., Registered Consultancy | NZ-Based Founder | Honest Guidance)
- **Images:** Icon illustrations for each trust point (SVG or PNG, 64×64px each)

#### 4.4 Services Snapshot
- 3–4 cards linking to inner pages:
  - Study in New Zealand
  - Why New Zealand
  - About Us
  - Contact Us
- **Images:** One background/thumbnail image per card
  - `card-study-nz.webp` — Students in lecture hall / library. 800×500px.
  - `card-why-nz.webp` — NZ skyline or green landscape. 800×500px.
  - `card-about.webp` — Founder or consultancy vibe. 800×500px.
  - `card-contact.webp` — Phone/email/connection theme. 800×500px.

#### 4.5 YouTube Video Embed (Optional)
- Embed latest YouTube video from the founder's channel
- Positioned to build trust and engagement
- **Images:** `bg-youtube-section.webp` — subtle background for the YouTube section. 1440×600px.

#### 4.6 Testimonials / Success Stories (Optional)
- 2–3 student testimonials (text + photo or initials)
- Client to provide content
- **Images:** `testimonial-1.webp`, `testimonial-2.webp`, `testimonial-3.webp` — student portrait photos or AI-generated avatars. 80×80px circle crop.

#### 4.6a CTA Band
- **Images:** `bg-cta-home.webp` — NZ scenic or abstract background for the final CTA strip. 1440×400px. Dark overlay applied.

#### 4.7 Footer (Global — appears on all pages)
- **Office Address:** 6C Kaweka Street, New Lynn, Auckland 0600, New Zealand
- **Phone:** [TBC by client]
- **Email:** [TBC by client]
- **Social links:** YouTube, WhatsApp
- Copyright notice: `© 2026 Natarajan Abroad Studies Limited. All rights reserved.`
- Privacy Policy link (optional)

---

### Page 2 — Study in New Zealand (`/study-in-new-zealand`)

#### 4.8 Page Hero
- Banner image + page title: "Study in New Zealand"
- Short intro paragraph
- **Images:** `hero-study-nz.webp` — Students studying, NZ university campus exterior. 1440×500px.

#### 4.9 New Zealand Qualifications Framework (NZQF)
- Explanation of the NZQF levels system
- Visual diagram or table
- **Images:** `nzqf-diagram.webp` — Illustrated ladder/pyramid diagram showing NZQF levels 1–10. 800×600px. (Generate with AI or design tool.)

#### 4.10 Course Levels Table

| Level | Course | Duration |
|---|---|---|
| Level 7 | Bachelor's Degree (Undergraduate) | 3–4 years |
| Level 8 | Postgraduate Diploma / Honours Degree | 1–2 years |
| Level 9 | Master's Degree | 1–2 years |

#### 4.11 Available Courses & Fees Table

| Course | Average Annual Fees (NZD) |
|---|---|
| Information Technology (IT) | 29,000 – 45,000 |
| Business & Management | 30,000 – 42,000 |
| Engineering (Civil / Electrical / Mechanical / Software) | 33,000 – 55,000 |
| Healthcare & Nursing | 28,000 – 50,000 |
| Data Science & Analytics | 29,000 – 50,000 |
| Hospitality & Tourism | 27,000 – 40,000 |
| Food Science & Technology | 35,000 – 50,000 |
| Teaching (Early Childhood / Primary / Secondary) | 32,000 – 46,000 |

#### 4.12 Admission Process (Step-by-Step)

| Step | Title | Detail |
|---|---|---|
| 1 | Choose a Course and Institution | Pick your course aligned with your studies and career goals. |
| 2 | Prepare Documents | Academic documents, Passport, SOP, IELTS/PTE results. |
| 3 | Apply Online | Submit via the college/university website or through the consultancy. |
| 4 | Receive Offer Letter | If eligible, you'll receive an offer letter from the institution. |
| 5 | Apply for Student Visa | Consultancy assists via a Licensed Immigration Adviser (LIA). Visa fee: NZD 850 only. |

#### 4.12a Course Icons
- **Images:** One icon per course category (64×64px SVG or PNG):
  - `icon-it.svg` — laptop/code
  - `icon-business.svg` — briefcase/chart
  - `icon-engineering.svg` — gear/blueprint
  - `icon-healthcare.svg` — stethoscope/cross
  - `icon-data-science.svg` — chart/AI brain
  - `icon-hospitality.svg` — hotel/chef hat
  - `icon-food-science.svg` — flask/food
  - `icon-teaching.svg` — graduation/book

#### 4.12b Admission Steps Illustrations
- **Images:** One illustration per step (400×300px each):
  - `step-1-choose.webp` — student browsing courses on laptop
  - `step-2-documents.webp` — passport and documents stacked
  - `step-3-apply.webp` — online application form on screen
  - `step-4-offer.webp` — offer letter / envelope
  - `step-5-visa.webp` — NZ visa stamp / passport

#### 4.13 CTA Block
- "Ready to get started? Contact Prakash today."
- Button → WhatsApp / Contact Us page
- **Images:** `bg-cta-study.webp` — NZ university exterior, navy overlay. 1440×400px.

---

### Page 3 — Why New Zealand (`/why-new-zealand`)

#### 4.14 Page Hero
- Banner image + page title: "Why New Zealand?"
- **Images:** `hero-why-nz.webp` — NZ aerial landscape, green hills, Auckland harbour bridge. 1440×500px.

#### 4.15 Key Benefits (Icon + Text Cards)
- Level 9 (Master's) students may receive up to a **3-year Post Study Work Visa**
- Student visa holders can work **25 hours/week** during study and full-time during semester holidays
- Spouses may be eligible for an **open work visa** while student studies a Master's degree
- Working in the field of study may improve chances of obtaining **Permanent Residency (PR)**
- New Zealand offers a **peaceful lifestyle** with a strong work–life balance
- **Images:** Benefit illustration per card (400×300px each):
  - `benefit-work-visa.webp` — person with briefcase, NZ skyline
  - `benefit-part-time.webp` — student working at cafe/shop
  - `benefit-spouse.webp` — couple smiling, NZ background
  - `benefit-pr.webp` — PR card / house keys illustration
  - `benefit-lifestyle.webp` — NZ scenic peaceful landscape

#### 4.16 Additional Content
- QS rankings of top NZ universities
- Comparison table: NZ vs. Australia vs. UK vs. Canada
- **Images:** Student life photos grid (4 images, 600×400px each):
  - `nz-life-1.webp` — NZ campus life, students socialising
  - `nz-life-2.webp` — NZ nature (hiking, outdoors)
  - `nz-life-3.webp` — NZ city (Auckland, Wellington)
  - `nz-life-4.webp` — International students together

#### 4.17 CTA Block
- "Speak to Prakash and find the right path for you."
- Button → WhatsApp / Contact Us page
- **Images:** `bg-cta-why-nz.webp` — NZ landscape aerial view, overlay. 1440×400px.

---

### Page 4 — About Us (`/about-us`)

#### 4.18 Page Hero
- Banner image + page title: "About Us"
- **Images:** `hero-about.webp` — Warm, professional feel. NZ city skyline or consultancy office vibe. 1440×500px.

#### 4.19 Founder Profile
- **Professional photograph** of Prakash Natarajan (to be provided by client)
- `founder-prakash.webp` — Professional headshot, 600×700px. Provided by client.
- `founder-prakash-bg.webp` — Optional: founder in NZ setting (outdoors, city). 800×600px.
- **Name:** Prakash Natarajan
- **Title:** Founder, Natarajan Abroad Studies Limited

**Biography Text:**
> "My name is Prakash Natarajan, Founder of Natarajan Abroad Studies Limited — a registered education consultancy in New Zealand. I live in New Zealand and share real, up-to-date insights as an active YouTuber. What I offer is simple — honest guidance, current information, and a genuine commitment to finding the right path for you. No sugar-coating. No misleading advice. Just the truth about what it takes to study in New Zealand — and how to get there. Thinking of studying in New Zealand? Contact me today — I'll guide you to where you truly belong."

#### 4.20 YouTube Channel Highlight
- Link / embed to founder's YouTube channel
- "Follow my journey and get real insights"

#### 4.21 Company Registration Details
- **Company Name:** Natarajan Abroad Studies Limited
- **Company Number:** 9407052
- **NZBN:** 9429053461957
- **Entity Type:** NZ Limited Company
- **Status:** Registered
- **Incorporated:** 20 February 2026
- **Registered Address:** 6C Kaweka Street, New Lynn, Auckland 0600, New Zealand
- Source: NZ Companies Office

#### 4.21a NZ Credibility Section
- **Images:** `nz-register.webp` — NZ Companies Office logo or certificate illustration. 400×300px.

#### 4.22 CTA Block
- Button → Contact Us / WhatsApp
- **Images:** `bg-cta-about.webp` — Abstract warm background, navy overlay. 1440×400px.

---

### Page 5 — Contact Us (`/contact-us`)

#### 4.23 Page Hero
- Page title: "Contact Us"
- **Images:** `hero-contact.webp` — Friendly, welcoming scene. Phone/connection theme or NZ cityscape. 1440×500px.

#### 4.24 Contact Form Fields

| Field | Type | Required |
|---|---|---|
| Full Name | Text | Yes |
| Email Address | Email | Yes |
| Phone Number | Tel | No |
| Course Interested In | Dropdown (from course list) | No |
| Message | Textarea | Yes |
| Submit | Button | — |

- On submit: lead saved to database (visible in admin panel) + email sent to founder via AWS SES / SMTP
- Success message displayed after submission
- Form validation (client-side + server-side)

#### 4.25 Contact Information
- **Office Address:** 6C Kaweka Street, New Lynn, Auckland 0600, New Zealand
- **Phone:** [TBC by client]
- **Email:** [TBC by client]
- **WhatsApp:** [TBC by client]

#### 4.26 Google Maps Embed
- Interactive map pinned to **6C Kaweka Street, New Lynn, Auckland 0600**
- Mobile-friendly, responsive embed

#### 4.27 WhatsApp Floating Button
- Fixed floating WhatsApp button visible on all pages
- Links to `https://wa.me/<number>` [TBC by client]

---

## 5. Admin Panel Features (Payload CMS `/admin`)

| Feature | Capability |
|---|---|
| **Leads Management** | View all contact form submissions (name, email, phone, message, date) |
| **Lead Status** | Mark leads as New / Contacted / Converted |
| **SEO Management** | Edit page title, meta description, OG image per page |
| **Email Config** | SMTP / AWS SES credentials configured once |
| **Media Library** | Upload/manage images used across the site |
| **Pages Content** | Edit text content on pages without a developer (optional) |

Admin access is protected by email + password login. Only the founder/admin has access.

---

## 6. Email Setup

| Option | Details |
|---|---|
| **Provider** | AWS SES or own SMTP server |
| **From Address** | e.g., `info@natarajanabroad.co.nz` (TBC by client) |
| **To Address** | Founder's email (TBC by client) |
| **Trigger** | Contact form submission |
| **Email Content** | Name, Email, Phone, Message, Submission date |

---

## 7. SEO Requirements

- Unique page title and meta description per page (managed from admin)
- Open Graph tags (for social sharing previews)
- Canonical URLs
- XML sitemap auto-generated
- Robots.txt
- Alt text on all images
- Semantic HTML structure (H1, H2, H3 hierarchy)
- Target keywords per page:

| Page | Primary Keyword |
|---|---|
| Home | "Study in New Zealand consultancy" |
| Study in NZ | "Study in New Zealand courses and fees" |
| Why NZ | "Why study in New Zealand" |
| About Us | "New Zealand education consultant Prakash Natarajan" |
| Contact Us | "Contact New Zealand study consultant" |

---

## 8. Mobile Responsiveness

- Fully responsive across all screen sizes: mobile, tablet, desktop
- Hamburger menu on mobile
- Tables converted to card layout on small screens
- WhatsApp CTA prominent on mobile
- Touch-friendly buttons and form fields

---

## 9. Performance & Accessibility

- Target: Google PageSpeed score > 90 (mobile and desktop)
- WCAG 2.1 AA accessibility compliance
- Images optimised with Next.js `<Image>` component
- Fonts loaded via `next/font`
- No render-blocking resources

---

## 10. Development Phases

### Phase 1 — Setup & Foundation (Week 1)
- [ ] Next.js + Payload CMS + Supabase project scaffold
- [ ] Tailwind CSS configuration with brand colours and fonts
- [ ] Global layout: Header, Footer, Navigation
- [ ] Admin panel base setup
- [ ] AWS SES / SMTP email configuration

### Phase 2 — Page Development (Week 2–3)
- [ ] Page 1: Home
- [ ] Page 2: Study in New Zealand
- [ ] Page 3: Why New Zealand
- [ ] Page 4: About Us
- [ ] Page 5: Contact Us

### Phase 3 — Features & Integration (Week 3–4)
- [ ] Contact form with validation and email sending
- [ ] Leads collection in admin panel
- [ ] SEO fields per page in admin
- [ ] Google Maps embed
- [ ] WhatsApp floating button
- [ ] Google Analytics 4 integration

### Phase 4 — QA & Launch (Week 4–5)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile responsiveness testing
- [ ] Performance audit (Lighthouse)
- [ ] Accessibility audit
- [ ] Domain setup and SSL
- [ ] Production deployment (Vercel + Supabase)

---

## 11. Information Required from Client (Before Development)

| # | Item | Status |
|---|---|---|
| 1 | WhatsApp number for CTA button | **Pending** |
| 2 | Office address | **✅ Confirmed** — 6C Kaweka Street, New Lynn, Auckland 0600, NZ |
| 3 | Phone number | **Pending** |
| 4 | Email address (contact) | **Pending** |
| 5 | Email address (for sending — own domain) | **Pending** |
| 6 | Professional photo of Prakash Natarajan | **Pending** |
| 7 | Company registration number (NZ) | **✅ Confirmed** — Company No. 9407052 · NZBN 9429053461957 |
| 8 | YouTube channel URL | **Pending** |
| 9 | Social media links (WhatsApp, YouTube, etc.) | **Pending** |
| 10 | Logo file (if available) | **Pending** |
| 11 | Preferred domain name (e.g., natarajanabroad.co.nz) | **Pending** |
| 12 | Google Maps pin — 6C Kaweka St, New Lynn, Auckland | **✅ Address confirmed** — embed ready |
| 13 | Banner / hero images (or approval to source stock images) | **Pending** |
| 14 | Animated Boy avatar — WebM with alpha (vesti + shirt) | Generate with AI (Kling + Unscreen + FFmpeg) |
| 15 | Animated Girl avatar — WebM with alpha (saree / half-saree) | Generate with AI (Kling + Unscreen + FFmpeg) |
| 16 | Google Business rating score + profile link | **Pending** |
| 17 | JustDial (JD) rating score + profile link | **Pending** |

---

## 12. Out of Scope (v1.0)

- Multi-language support (Tamil, Hindi) — can be added in v2
- Student portal / login area
- Online application submission
- Payment gateway
- Blog / news section
- Live chat (beyond WhatsApp)

---

*Document should be reviewed and approved by Prakash Natarajan before development commences.*
