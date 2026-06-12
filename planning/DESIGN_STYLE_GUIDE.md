# NATARAJAN Abroad Studies Limited — Design Style Guide

**Version:** 2.1  
**Prepared By:** Development Team  
**Date:** 12 June 2026  
**Reference Sites:** palaniveloverseas.com · go.study

---

## 1. Brand Identity

**Brand Name:** NATARAJAN Abroad Studies Limited  
**Tagline:** "Stay confident — success is guaranteed."  
**Personality:** Trustworthy · Honest · Approachable · Aspirational · Confident  
**Target Audience:** Prospective Indian students aged 20–35 seeking to study in New Zealand

### Design Direction (Reference Site Analysis)

**Palanivel Overseas** (client's preferred reference):
- Deep blue primary palette with warm orange CTAs — energetic and action-driving
- Card-based layout: destination cards, service cards, testimonial cards
- Large trust-signal numerals ("3000+ students worldwide")
- Aspirational taglines: "Give wings to your overseas dreams"
- Clean white sections with subtle gray alternation
- Generous whitespace, very scannable

**Go.study** (secondary reference):
- Near-black text on white — premium, modern feel
- Bold section labels in uppercase
- Consultant profile cards with direct "Chat" CTAs
- Stats bar prominently displayed (500+ universities, 20,000+ success stories)
- Video embeds with play-button overlays
- Multi-column footer with app download links
- Very structured, trust-through-data approach

**NASL Direction:** Blend both — Palanivel's warmth and approachability with go.study's modern structure and stats-first trust building. Since this is a personal consultancy (not an agency), add more founder personality and directness.

---

## 2. Colour Palette

### Primary Colours

| Name | Hex | RGB | Usage |
|---|---|---|---|
| **Deep Navy** | `#1B3F7A` | 27, 63, 122 | Primary brand. Nav, headings, section backgrounds |
| **Vibrant Orange** | `#F97316` | 249, 115, 22 | Primary CTA buttons, hover accents, badge highlights |

> **Why orange?** Palanivel Overseas uses warm orange CTAs — it reads as action-oriented and energetic, which drives contact conversions. Orange on navy is high contrast and proven in the education consultancy space.

### Secondary Colours

| Name | Hex | Usage |
|---|---|---|
| **Emerald Green** | `#16A34A` | NZ identity. WhatsApp button, success states, benefit icons |
| **Teal** | `#0891B2` | Hover states on nav links, subtle accents, info badges |
| **Soft Orange** | `#FFF7ED` | Section backgrounds behind orange-themed content |
| **Sky Blue** | `#EFF6FF` | Light section backgrounds, card fills |

### Neutral Colours

| Name | Hex | Usage |
|---|---|---|
| **Near Black** | `#111827` | Primary headings (go.study influence — sharp, premium) |
| **Dark Grey** | `#374151` | Body text |
| **Mid Grey** | `#9CA3AF` | Captions, placeholders, dividers |
| **Border Grey** | `#E5E7EB` | Card borders, input borders, table lines |
| **Light Grey** | `#F9FAFB` | Alternate section background |
| **White** | `#FFFFFF` | Default section background, cards |

### Semantic Colours

| Name | Hex | Usage |
|---|---|---|
| **Success** | `#16A34A` | Form success, checkmarks |
| **Error** | `#DC2626` | Validation errors |
| **WhatsApp** | `#25D366` | WhatsApp CTA buttons exclusively |
| **Info** | `#0891B2` | Info callout boxes |

### Tailwind CSS Configuration

```js
// tailwind.config.js
colors: {
  brand: {
    navy:    '#1B3F7A',
    orange:  '#F97316',
    green:   '#16A34A',
    teal:    '#0891B2',
  },
  surface: {
    white:      '#FFFFFF',
    light:      '#F9FAFB',
    blue:       '#EFF6FF',
    orange:     '#FFF7ED',
  },
  text: {
    primary:    '#111827',
    secondary:  '#374151',
    muted:      '#9CA3AF',
  },
  border:       '#E5E7EB',
  whatsapp:     '#25D366',
}
```

---

## 3. Typography

### Font Families

| Role | Font | Weight | Source |
|---|---|---|---|
| **Headings** | Poppins | 600, 700, 800 | Google Fonts |
| **Body** | Inter | 400, 500 | Google Fonts |
| **Section Labels** | Inter | 700 + uppercase tracking | Google Fonts |

Both Palanivel and go.study use bold, clean sans-serif typefaces. Poppins brings warmth and approachability (Palanivel feel); Inter keeps body text highly readable.

```tsx
// app/layout.tsx
import { Poppins, Inter } from 'next/font/google'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-heading',
})
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
})
```

### Type Scale

| Element | Desktop | Mobile | Weight | Font | Colour |
|---|---|---|---|---|---|
| H1 — Hero | 56px / 3.5rem | 34px / 2.125rem | 800 | Poppins | White or Near Black |
| H2 — Section heading | 40px / 2.5rem | 28px / 1.75rem | 700 | Poppins | Near Black |
| H3 — Card heading | 22px / 1.375rem | 20px / 1.25rem | 600 | Poppins | Near Black |
| H4 — Sub label | 16px / 1rem | 15px / 0.9375rem | 600 | Inter | Dark Grey |
| Section label | 13px / 0.8125rem | 13px / 0.8125rem | 700 UPPERCASE | Inter | Orange or Teal |
| Body default | 16px / 1rem | 15px / 0.9375rem | 400 | Inter | Dark Grey |
| Body small | 14px / 0.875rem | 14px / 0.875rem | 400 | Inter | Mid Grey |
| Caption | 12px / 0.75rem | 12px / 0.75rem | 400 | Inter | Mid Grey |
| Button | 15px / 0.9375rem | 15px / 0.9375rem | 600 | Inter | White |
| Stat number | 48px / 3rem | 36px / 2.25rem | 800 | Poppins | Navy or Orange |

### Section Labels (go.study pattern)

Use a small uppercase label above H2 headings to orient the reader:

```html
<span class="text-brand-orange text-xs font-bold uppercase tracking-widest">
  Why Choose New Zealand
</span>
<h2 class="text-3xl font-bold text-text-primary mt-2">
  The Smart Choice for Your Future
</h2>
```

### Line Heights

| Context | Line Height |
|---|---|
| Hero headlines | 1.15 |
| Section headings | 1.25 |
| Body text | 1.75 |
| Captions | 1.5 |

---

## 4. Spacing System

8px base unit. Uses Tailwind default spacing scale.

| Token | px | Tailwind | Use |
|---|---|---|---|
| xs | 4px | `p-1` | Tight gaps, badges |
| sm | 8px | `p-2` | Icon padding |
| md | 16px | `p-4` | Input fields |
| lg | 24px | `p-6` | Card padding |
| xl | 32px | `p-8` | Section inner padding |
| 2xl | 48px | `py-12` | Section vertical (mobile) |
| 3xl | 64px | `py-16` | Section vertical (tablet) |
| 4xl | 80px | `py-20` | Section vertical (desktop) |
| hero | 96–120px | `py-24` | Hero section |

---

## 5. Grid & Layout

### Container

```
max-width: 1200px
padding-x: 16px (mobile) → 24px (tablet) → 32px (desktop)
```

Tailwind: `max-w-6xl mx-auto px-4 md:px-6 lg:px-8`

### Breakpoints

| Name | Width | Target |
|---|---|---|
| `sm` | 640px | Large mobile |
| `md` | 768px | Tablet |
| `lg` | 1024px | Small desktop |
| `xl` | 1280px | Desktop |

### Column Patterns

| Layout | Tailwind |
|---|---|
| 3-column cards | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` |
| 2-column feature | `grid grid-cols-1 lg:grid-cols-2 gap-12 items-center` |
| 4-column stats | `grid grid-cols-2 lg:grid-cols-4 gap-8` |
| Full width | `w-full` |

---

## 6. Page Section Flow

Both reference sites use a consistent rhythm. Adopt this pattern for every page:

```
[Section A] White background
[Section B] Light Grey (#F9FAFB) background
[Section C] White background
[Section D] Navy background (dark CTA or highlight)
[Section E] White background
[Footer]    Near Black (#111827) background
```

Avoid more than 2 consecutive sections on the same background.

---

## 7. Component Library

---

### 7.1 Navigation / Header

**Inspired by:** Both reference sites — sticky, clean, logo left, links right

- Background: White, `border-b border-border`
- Sticky: `position: sticky; top: 0; z-index: 50`
- On scroll: `bg-white/95 backdrop-blur-sm shadow-sm`
- Logo: Left — "NATARAJAN" in Poppins 700 Navy + "Abroad Studies Ltd" smaller
- Nav links: Inter 500, 15px, Dark Grey → hover: Orange underline
- Active page: Orange text + bottom border `border-b-2 border-brand-orange`
- Right side: "Contact Us" button (orange, small)
- Mobile: hamburger (3-line icon) → full-width slide-down panel

**Header height:** 72px desktop / 64px mobile

---

### 7.2 Hero Section

**Inspired by:** Palanivel (imagery + aspirational text) with go.study's stat display below

#### Option A — Image Hero (Recommended)
- Full-width, `min-h-[90vh]` desktop
- High quality background image: students + NZ campus / cityscape
- Dark gradient overlay: `bg-gradient-to-br from-[#1B3F7A]/85 to-[#111827]/70`
- Headline: Poppins 800, White, centered
- Tagline: Inter 400, White/80, centered
- CTA buttons: row of 2 — Primary (Orange) + Secondary (White outline)
- Scroll indicator: chevron-down icon animating bounce

#### Option B — Clean Text Hero (go.study style)
- White background, no image
- Headline very large (64–72px), near black
- Stats row directly below headline
- Single CTA button
- Use as alternate if client prefers minimal

#### Stats Bar (directly below hero — go.study pattern)
4 stats in a row, full-width:

```
┌──────────────────────────────────────────────────────┐
│  500+          100%           NZD 850        3 Years  │
│  Students      Honest         Visa Fee       Post     │
│  Guided        Guidance       Only           Study    │
└──────────────────────────────────────────────────────┘
```

- Background: Navy or White
- Stat number: Poppins 800, 48px, Orange
- Label: Inter 500, 14px, Mid Grey
- Dividers between stats

---

### 7.2a — Animated Avatar (Hero Character)

**Reference:** Palanivel Overseas homepage avatar  
**Type:** Fully animated 3D cartoon character — NOT a static image  
**Client Request:** South Indian traditional attire — **Vesti + Shirt (male)** and **Saree / Half-Saree (female)**. Both avatars present, shown **one at a time** with a toggle switcher.

---

#### What the Palanivel Avatar Actually Is

**Confirmed:** The Palanivel avatar is a **WebM video with alpha channel (transparent background)**.

Source file: `framerusercontent.com/assets/suvwsblnxugtZEtx2dD6TXDfPpY.webm`

It works exactly like an animated PNG — the character plays on a fully transparent background, so whatever is behind it (hero gradient, white, etc.) shows through. No JavaScript library needed. Native HTML `<video>` tag.

It has:
- Continuous idle animation (body sway, breathing, gesture)
- 3D cartoon art style rendered and exported as video frames
- Alpha channel = transparent background (no white box around character)
- Loops seamlessly (`loop` attribute on the video element)
- Muted, no audio (`muted` attribute)
- Autoplay on page load (`autoplay` attribute)

**How it's built by the artist:**
1. Character modelled and animated in 3D software (Blender, Cinema 4D, Maya, etc.)
2. Rendered as a frame sequence with transparent background (alpha channel)
3. Frames encoded into a `.webm` file with alpha using FFmpeg or After Effects
4. Uploaded — developer embeds with a single `<video>` tag

---

#### NASL Avatar Specification

**Two animated avatars required — Boy and Girl:**

| Property | Boy Avatar | Girl Avatar |
|---|---|---|
| **Animation type** | Lottie JSON (looping) | Lottie JSON (looping) |
| **Art style** | 3D cartoon — same as Palanivel reference | Same |
| **Ethnicity** | South Indian male | South Indian female |
| **Age feel** | Student, ~20–25 | Student, ~20–25 |
| **Top** | White formal shirt | Saree blouse / half-saree top |
| **Bottom** | White Vesti (dhoti/veshti) with gold border | Saree (silk, traditional South Indian) OR Pavadai Davani (half-saree) |
| **Footwear** | Sandals / bare feet (traditional) | Sandals |
| **Gesture** | Thumbs-up OR welcoming wave | Welcoming wave OR namaste |
| **Expression** | Big smile, confident, approachable | Big smile, happy, welcoming |
| **Animation loop** | Idle sway + gesture animation, 3–5 sec loop | Same |
| **Background** | Transparent | Transparent |

#### South Indian Attire Detail (Vesti — for artist brief)

```
MALE — Vesti (வேஷ்டி):
  Upper:   White formal shirt (full-sleeve or half-sleeve, tucked in)
  Lower:   White Vesti (dhoti) with gold/yellow border — traditional South Indian style
           Folded up in front (single or double kachcha style)
  Colour:  Crisp white + gold border — very traditional, festive/formal look
  No:      Kurta, graduation gown, trousers, western clothes

FEMALE — Saree OR Half-Saree:
  Option A (Saree): Silk saree — bright colour (green, red, or mustard with gold border)
                    Matching blouse, traditional drape style
  Option B (Half-Saree/Pavadai Davani): Long skirt + top + draped dupatta
                    Bright colours — typical for younger South Indian women
  Hair:    Jasmine flowers (malli poo) in hair — classic South Indian detail
  Colour:  Vibrant — green, magenta, peacock blue, or mustard with gold
```

---

#### Toggle Switcher — One Avatar at a Time

The hero section shows **one avatar at a time** with a switch button to toggle between Boy and Girl.

**UI Layout:**

```
┌───────────────────────────────────────────────────────┐
│                                                        │
│  [Left — 55%]                  [Right — 45%]           │
│                                                        │
│  STAY CONFIDENT —         ┌──────────────────────┐     │
│  SUCCESS IS               │                      │     │
│  GUARANTEED.              │   [Lottie Avatar]    │     │
│                           │   (animating loop)   │     │
│  Tagline text...          │                      │     │
│                           └──────────────────────┘     │
│  [WhatsApp CTA]            [Google ⭐ 4.8]             │
│  [Learn More]              [JD ⭐ 4.7]                 │
│                                                        │
│              [ 👦 Boy ]  [ 👧 Girl ]                   │
│                                                        │
└───────────────────────────────────────────────────────┘
```

**Toggle button design:**
- Two pill buttons: "Boy" and "Girl" (or icons: 👦 👧)
- Active state: Navy background, White text
- Inactive: White background, Grey text, border
- Click: fade out current avatar → fade in new avatar (300ms crossfade)
- Position: centered below avatar, above rating badges
- Auto-rotate option: switch every 6 seconds automatically, pause on hover

---

#### Rating Badges (Floating beside avatar)

```
┌──────────────────┐      ┌──────────────────┐
│ 🔍 Google        │      │ JD               │
│ ★★★★★  4.8      │      │ ★★★★☆  4.7      │
│ rating           │      │ rating           │
└──────────────────┘      └──────────────────┘
   lower-left                 lower-right
   of avatar                  of avatar
```

- Background: White
- Border radius: 14px
- Shadow: `0 4px 20px rgba(0,0,0,0.12)`
- Stars: `#F59E0B` Gold
- Number: Poppins 700, 18px, Near Black
- "rating" label: Inter 400, 11px, Mid Grey
- Float animation: independent slow float (offset timing from avatar)
- Both badges persist regardless of which avatar (Boy/Girl) is showing

---

#### Developer Implementation (Next.js — native `<video>` tag)

No npm library needed. Pure HTML video with alpha channel.

```tsx
// components/HeroAvatar.tsx
'use client'
import { useState } from 'react'

export function HeroAvatar() {
  const [active, setActive] = useState<'boy' | 'girl'>('boy')

  return (
    <div className="relative flex flex-col items-center">

      {/* Avatar container */}
      <div className="relative w-72 h-96">

        {/* Boy — WebM transparent video */}
        <video
          key="boy"
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${
            active === 'boy' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <source src="/avatars/boy-vesti.webm" type="video/webm" />
        </video>

        {/* Girl — WebM transparent video */}
        <video
          key="girl"
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${
            active === 'girl' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <source src="/avatars/girl-saree.webm" type="video/webm" />
        </video>

        {/* Google Rating Badge */}
        <div className="absolute bottom-16 -left-6 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 animate-float-slow">
          <img src="/icons/google.svg" className="w-5 h-5" alt="Google" />
          <div>
            <div className="text-yellow-400 text-xs">★★★★★</div>
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-base leading-none">4.8</span>
              <span className="text-[10px] text-gray-400">rating</span>
            </div>
          </div>
        </div>

        {/* JD Rating Badge */}
        <div className="absolute bottom-4 -right-6 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 animate-float-medium">
          <img src="/icons/justdial.svg" className="w-5 h-5" alt="JD" />
          <div>
            <div className="text-yellow-400 text-xs">★★★★☆</div>
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-base leading-none">4.7</span>
              <span className="text-[10px] text-gray-400">rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle switcher */}
      <div className="flex gap-2 mt-10 bg-gray-100 p-1 rounded-full">
        <button
          onClick={() => setActive('boy')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
            active === 'boy'
              ? 'bg-brand-navy text-white shadow'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          👦 Boy
        </button>
        <button
          onClick={() => setActive('girl')}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
            active === 'girl'
              ? 'bg-brand-navy text-white shadow'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          👧 Girl
        </button>
      </div>

    </div>
  )
}
```

```css
/* globals.css */
@keyframes float-slow {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
}
@keyframes float-medium {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-7px); }
}
.animate-float-slow   { animation: float-slow   5s ease-in-out infinite; }
.animate-float-medium { animation: float-medium 4s ease-in-out 1.5s infinite; }
```

**Zero dependencies.** No npm package. No JavaScript library. Just two `.webm` files and a `<video>` tag.

---

#### How to Generate the Avatars Yourself (No Outsourcing)

**Confirmed format:** WebM video with alpha channel (transparent background)  
**Full pipeline: AI Image → AI Animation → Background Removal → WebM export**

---

##### Step 1 — Generate the Character Image (AI)

Use **Kling AI**, **Midjourney**, **Adobe Firefly**, or **DALL-E 3** to generate a high-quality still image of each character.

**Prompt for Boy (copy-paste into any AI image tool):**
```
3D cartoon style South Indian male student, wearing crisp white vesti 
(dhoti/veshti) with gold border and white formal shirt tucked in, 
friendly big smile, thumbs up gesture, full body standing pose, 
pure white background, soft studio lighting, 3D render, smooth shading, 
big expressive eyes, chubby cartoon proportions, education website character
```

**Prompt for Girl (copy-paste):**
```
3D cartoon style South Indian female student, wearing traditional silk 
half-saree (pavadai davani) in green with gold border, jasmine flowers 
in hair (malli poo), friendly welcoming wave gesture, full body standing 
pose, pure white background, soft studio lighting, 3D render, smooth 
shading, big expressive eyes, chubby cartoon proportions, 
education website character
```

**Best tools for this step:**

| Tool | Quality | Cost | Notes |
|---|---|---|---|
| **Kling AI** | ⭐⭐⭐⭐⭐ | Free tier available | Best 3D cartoon style output |
| **Adobe Firefly** | ⭐⭐⭐⭐ | Free with Adobe account | Good for clean backgrounds |
| **DALL-E 3** (ChatGPT) | ⭐⭐⭐⭐ | Free / ChatGPT Plus | Follows prompts well |
| **Midjourney** | ⭐⭐⭐⭐⭐ | $10/month | Highest image quality |
| **Ideogram** | ⭐⭐⭐⭐ | Free tier | Good text+image generation |

Generate 4–6 variations → pick the best one for each character.

---

##### Step 2 — Animate the Image (AI Video)

Take the still image from Step 1 and animate it into a looping video using an **image-to-video AI tool**.

**Best tools:**

| Tool | What it does | Cost |
|---|---|---|
| **Kling AI** (image-to-video) | Animates still image — body sway, gesture movement | Free tier / $10mo |
| **Runway ML Gen-3** | High quality image animation | $15/month |
| **Pika Labs** | Fast image-to-video, good for characters | Free tier |
| **Hailuo AI (MiniMax)** | Good motion quality | Free |

**Prompt for animation (use in Kling / Runway / Pika):**
```
Subtle idle animation — gentle body sway left and right, 
natural breathing movement, friendly expression maintained, 
seamless loop, no background movement, character stays centered
```

**Target output:** 3–5 second MP4 or MOV video, character animating naturally

---

##### Step 3 — Remove the Background

The video from Step 2 will have a white or coloured background. Remove it to get transparency.

**Best tools:**

| Tool | Cost | Notes |
|---|---|---|
| **Unscreen.com** | Free (short clips) / $5 per video | Best quality, simplest |
| **Adobe Premiere Pro** | Subscription | Ultra Key / Roto Brush effect |
| **Adobe After Effects** | Subscription | Roto Brush 2 (AI-powered) |
| **CapCut** (desktop) | Free | Remove Background feature |
| **RunwayML** | $15/mo | Built-in background removal |

**Using Unscreen (easiest — recommended):**
1. Go to [unscreen.com](https://www.unscreen.com)
2. Upload the animated video from Step 2
3. It automatically removes background
4. Download as transparent video (GIF or MOV with alpha)

---

##### Step 4 — Convert to WebM with Alpha (FFmpeg)

Convert the transparent video to `.webm` format with alpha channel for the web.

**Install FFmpeg** (free, one-time):
- Windows: Download from [ffmpeg.org](https://ffmpeg.org) → add to PATH
- Mac: `brew install ffmpeg`

**Convert command:**
```bash
# Convert transparent MOV/GIF → WebM with alpha
ffmpeg -i boy-vesti-transparent.mov -c:v libvpx-vp9 -pix_fmt yuva420p -auto-alt-ref 0 -b:v 0 -crf 33 boy-vesti.webm

# Same for girl
ffmpeg -i girl-saree-transparent.mov -c:v libvpx-vp9 -pix_fmt yuva420p -auto-alt-ref 0 -b:v 0 -crf 33 girl-saree.webm
```

> `-pix_fmt yuva420p` is what preserves the alpha (transparency) channel in WebM.  
> Lower `-crf` value = higher quality (range 0–63, default 33 is good)

**Target file size:** 500KB–2MB per avatar (optimize for web performance)

---

##### Step 5 — Drop Files into the Project

```
/public/avatars/boy-vesti.webm     ← boy avatar
/public/avatars/girl-saree.webm    ← girl avatar
```

Use the `HeroAvatar` component code above — done.

---

##### Full Pipeline Summary

```
Kling AI / Midjourney        →   Character still image (PNG)
         ↓
Kling AI / Runway / Pika     →   Animated video (MP4/MOV)
         ↓
Unscreen.com                 →   Transparent video (MOV with alpha)
         ↓
FFmpeg                       →   boy-vesti.webm / girl-saree.webm
         ↓
/public/avatars/ + <video>   →   Live on website ✓
```

**Total cost: Free to ~$10**  
**Time: 1–2 hours per avatar**  
**No outsourcing. No designer. No Fiverr.**

---

#### Asset Checklist for This Component

| Asset | File | Format | Status |
|---|---|---|---|
| Boy animated avatar | `/public/avatars/boy-vesti.webm` | WebM with alpha | Commission on Fiverr |
| Girl animated avatar | `/public/avatars/girl-saree.webm` | WebM with alpha | Commission on Fiverr |
| Google icon | `/public/icons/google.svg` | SVG | Free download |
| JustDial icon | `/public/icons/justdial.svg` | SVG | Free download |
| Google rating score | — | — | Client to confirm from Google Business |
| JD rating score | — | — | Client to confirm from JD listing |

---

### 7.3 Trust Badge / Social Proof Bar

**Inspired by:** Palanivel ("Trusted by 3000+ students worldwide")

Thin bar below header or inside hero:

```html
<div class="bg-brand-orange/10 border-b border-brand-orange/20 py-2 text-center text-sm font-medium text-brand-navy">
  ✓ Registered NZ Education Consultancy  ·  ✓ NZ-Based Founder  ·  ✓ Honest, No Sugar-Coating Guidance
</div>
```

---

### 7.4 Buttons

#### Primary Button — Orange CTA
```
Background:    #F97316
Text:          White, 600 weight
Border radius: 8px
Padding:       14px 32px
Hover:         #EA6C0A (darken)
Shadow:        0 4px 14px rgba(249,115,22,0.4)
Transition:    150ms ease
```

#### Secondary Button — Navy Outline
```
Background:    transparent
Border:        2px solid #1B3F7A
Text:          #1B3F7A, 600 weight
Border radius: 8px
Padding:       12px 28px
Hover:         bg #1B3F7A, text White
```

#### Ghost Button — White Outline (on dark backgrounds)
```
Background:    transparent
Border:        2px solid rgba(255,255,255,0.7)
Text:          White
Hover:         bg White/10
```

#### WhatsApp Button
```
Background:    #25D366
Text:          White, icon left
Border radius: 8px
Hover:         #20C05A
Icon:          WhatsApp SVG 20px
```

#### WhatsApp Floating Button (all pages, fixed)
```
Position:      fixed bottom-6 right-6
Shape:         circle 60px × 60px
Background:    #25D366
Icon:          WhatsApp SVG 28px White
Shadow:        0 6px 20px rgba(37,211,102,0.5)
Z-index:       999
Pulse ring:    subtle green pulse animation (attention-grabbing on mobile)
```

---

### 7.5 Cards

#### Service / Feature Card
**Inspired by:** Palanivel service cards

```
Background:    White
Border:        1px solid #E5E7EB
Border radius: 12px
Padding:       28px 24px
Shadow:        0 1px 8px rgba(0,0,0,0.06)
Hover:         shadow 0 8px 24px rgba(0,0,0,0.12), translateY(-4px)
Top accent:    4px solid #F97316 border-top (on hover or featured)
```

Structure:
```
[Icon — 48px circle, Navy bg / Orange icon]
[H3 — Card title]
[Body text — 14px, Dark Grey]
[Link → "Learn more" arrow]
```

#### Destination / Country Card
**Inspired by:** Palanivel destination cards

```
Background:    Image + dark overlay gradient
Border radius: 12px
Height:        220px
Text:          White, bottom-left aligned
Flag icon:     Top-right corner
```

#### Consultant / Founder Profile Card
**Inspired by:** Go.study consultant cards

```
Background:    White
Border radius: 16px
Padding:       24px
Photo:         120px × 120px circle, top-center
Name:          Poppins 600, 18px, Near Black
Title:         Inter 500, 14px, Orange
Bio:           Inter 400, 14px, Dark Grey, 3-4 lines
CTA:           "Chat on WhatsApp" button, full-width, green
Badge:         "NZ-Based" tag (teal, top-right)
```

#### Testimonial Card
**Inspired by:** Both reference sites

```
Background:    White
Border-left:   4px solid #F97316
Border radius: 8px
Padding:       24px
Quote text:    Inter 400, 15px, italic, Dark Grey
Name:          Inter 600, 14px, Near Black
Detail:        "Master's Student, Auckland" Inter 400, 12px, Mid Grey
Stars:         5 × gold stars
```

---

### 7.6 Stats / Numbers Section

**Inspired by:** Go.study stats bar and Palanivel trust numerals

Large-format display, 4 columns:

```html
<div class="grid grid-cols-2 lg:grid-cols-4">
  <div class="text-center">
    <div class="text-5xl font-extrabold text-brand-orange">500+</div>
    <div class="text-sm font-medium text-text-muted mt-1">Students Guided</div>
  </div>
  <!-- repeat -->
</div>
```

Suggested stats for NASL:
| Stat | Label |
|---|---|
| 500+ | Students Guided |
| 100% | Honest Guidance |
| NZD 850 | Visa Fee Only |
| 3 Years | Post-Study Work Visa |

---

### 7.7 Process / Admission Steps

**Step style:** Numbered timeline (horizontal on desktop, vertical on mobile)

```
[①] ──── [②] ──── [③] ──── [④] ──── [⑤]

① Choose Course
② Prepare Documents  
③ Apply Online
④ Receive Offer Letter
⑤ Get Your Visa
```

- Circle: 48px, Navy bg, White number Poppins 700
- Active/completed: Orange bg
- Connector: `2px dashed #E5E7EB`
- Title: Poppins 600, 16px
- Description: Inter 400, 14px, Dark Grey
- Mobile: vertical layout, left-aligned

---

### 7.8 Tables (Courses & Fees)

**Inspired by:** Clean data tables common to both sites

```
Header row:     Navy (#1B3F7A) bg, White Poppins 600 text
Odd rows:       White
Even rows:      #F9FAFB (Light Grey)
Hover row:      #EFF6FF (Sky Blue)
Border:         1px solid #E5E7EB
Border radius:  10px on container (overflow-hidden)
Cell padding:   14px 20px
```

Mobile: wrap each row as a card — label on top (Mid Grey), value below (Near Black, bold).

---

### 7.9 Contact Form

```
Label:          Inter 500, 13px, Dark Grey, uppercase tracking-wide
Input:          border 1.5px solid #E5E7EB, radius 8px, padding 12px 16px
Focus:          border #1B3F7A, shadow 0 0 0 3px rgba(27,63,122,0.15)
Error:          border #DC2626, error text 12px red below field
Textarea:       min-height 120px, resize-y
Dropdown:       same style as input, chevron icon right
Submit button:  Full-width, Orange primary button, 16px, "Send Message →"
Success state:  Green tick + "Thank you! Prakash will be in touch soon." message
```

---

### 7.10 Google Maps Embed

```
Border radius:  12px
Border:         1px solid #E5E7EB
Height:         400px desktop / 280px mobile
overflow:       hidden
```

---

### 7.11 YouTube Video Embed

**Inspired by:** Go.study video embed with play overlay

```
Aspect ratio:   16/9
Border radius:  12px
Thumbnail:      YouTube thumbnail image
Play button:    Red circle, 64px, centered, absolute
Hover:          Play button scales 1.1×
Click:          Replace thumbnail with actual iframe (no autoplay)
```

---

### 7.12 Benefit / Why NZ Icon Cards

Large icon card with coloured background:

```
Background:     #EFF6FF (Sky Blue) or #F0FDF4 (Soft Green)
Border radius:  16px
Padding:        32px 24px
Icon:           48px, Navy or Green, Lucide React
Heading:        Poppins 600, 18px, Near Black
Text:           Inter 400, 14px, Dark Grey
```

Arrange: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`

---

### 7.13 Footer

**Inspired by:** Go.study multi-column footer

- Background: `#111827` (Near Black)
- Text: White / `#9CA3AF` (Mid Grey for secondary)
- Link hover: Orange
- Divider: `rgba(255,255,255,0.08)`

**Layout (desktop — 4 columns):**

```
[Logo + tagline + social icons] [Quick Links] [Contact Info] [WhatsApp CTA]
```

**Social Icons:** YouTube (red on hover), WhatsApp (green on hover) — 24px, White default  
**Copyright:** `© 2026 Natarajan Abroad Studies Limited. All rights reserved.`  
**Bottom bar:** Privacy Policy · Terms (optional)

---

## 8. Page-by-Page Section Flow

### Home Page
```
1. Header (sticky)
2. Trust Badge Bar
3. Hero — full-screen image + headline + CTA buttons
4. Stats Bar — 4 key numbers (White bg)
5. Services Cards — 4 cards linking to inner pages (Light Grey bg)
6. Admission Steps Preview — 5-step horizontal (White bg)
7. Why Choose Prakash — founder card (Navy bg, white text)
8. YouTube Video — embed from founder's channel (Light Grey bg)
9. Testimonials — carousel of 3 student stories (White bg)
10. Final CTA Band — "Ready? Contact Prakash today" (Orange bg)
11. Footer
```

### Study in NZ Page
```
1. Header
2. Inner Page Hero — shorter (400px), Navy bg, white title
3. NZQF Explanation (White bg)
4. Course Levels Table (Light Grey bg)
5. Courses & Fees Table (White bg)
6. Admission Process Steps (Navy bg, white text)
7. CTA Band → WhatsApp / Contact Us
8. Footer
```

### Why New Zealand Page
```
1. Header
2. Inner Page Hero
3. Key Benefits — icon cards (White bg)
4. Work Rights Details (Light Grey bg)
5. PR Pathway Highlight (Navy bg)
6. NZ vs Other Countries comparison (White bg)
7. CTA Band
8. Footer
```

### About Us Page
```
1. Header
2. Inner Page Hero
3. Founder Profile — 2-column: photo left, bio right (White bg)
4. YouTube Channel Feature (Light Grey bg)
5. Company Registration / Credibility (Navy bg)
6. CTA Band
7. Footer
```

### Contact Us Page
```
1. Header
2. Inner Page Hero
3. Contact Form + Info — 2-column layout (White bg)
4. Google Maps Embed (Light Grey bg)
5. Footer
```

---

## 9. Inner Page Hero (All pages except Home)

```
Height:        400px desktop / 280px mobile
Background:    Navy #1B3F7A + subtle pattern overlay OR dark image
Text:          White, centered
Page title:    Poppins 700, 40px
Breadcrumb:    Home > Page Name (White/60, Inter 14px)
```

---

## 10. Imagery Guidelines

### Photography Style
- **Aspirational but real** (Palanivel tone): students studying, campus life, NZ scenery
- Avoid posed, overly-corporate stock imagery
- Warm colour tones — inviting, not cold
- Include South Asian / Indian student representation for audience relatability
- NZ-specific: Auckland city, university campuses, green landscapes

### Image Specs

| Usage | Dimensions | Format | Max Size |
|---|---|---|---|
| Hero banner | 1920 × 1080px | WebP | 200KB |
| Inner page hero | 1440 × 600px | WebP | 120KB |
| Service / card images | 800 × 500px | WebP | 80KB |
| Founder photo | 600 × 700px | WebP | 80KB |
| Testimonial avatar | 80 × 80px | WebP | 15KB |
| YouTube thumbnail | 640 × 360px | JPEG | 60KB |
| OG social image | 1200 × 630px | JPEG | 100KB |
| Favicon | 32 × 32px | ICO | 5KB |

All images via Next.js `<Image>` component — automatic WebP conversion, lazy loading, responsive `srcset`.

---

## 11. Logo Guidelines

**Pending:** Client to provide logo files.

**Text-based wordmark fallback:**
```
NATARAJAN          — Poppins 800, #1B3F7A Navy
Abroad Studies Ltd — Poppins 500, #F97316 Orange
```

**Rules:**
- Minimum width: 140px
- Clear space: 1× cap-height on all sides
- On dark backgrounds: White wordmark + Orange sub-line
- Do not stretch, recolour, or add drop shadows

---

## 12. Iconography

**Library:** Lucide React (consistent, clean, open source)  
**Style:** Outline (2px stroke), not filled  
**Sizes:** 20px (inline), 24px (standard), 40px (feature card), 48px (hero icon)  
**Colours:** Navy, Orange, or Green depending on context

| Page | Key Icons |
|---|---|
| Services | `GraduationCap`, `Globe`, `FileText`, `Phone` |
| Why NZ | `Briefcase`, `Clock`, `Users`, `Home`, `Sun` |
| Admission steps | `Search`, `FileCheck`, `Send`, `MailOpen`, `ShieldCheck` |
| Contact | `MapPin`, `Phone`, `Mail`, `MessageCircle` |
| Trust stats | `Users`, `Star`, `DollarSign`, `Calendar` |

---

## 13. Animation & Motion

**Principle:** Subtle and purposeful — this is a consultancy, not a flashy product site.

| Element | Animation | Duration |
|---|---|---|
| Page enter | Fade in opacity 0→1 | 300ms |
| Cards on hover | `translateY(-4px)` + shadow lift | 200ms ease |
| Buttons on hover | Background darken + scale 1.02 | 150ms ease |
| WhatsApp floating btn | Pulse ring on idle | 2s infinite |
| Stats counter | Count-up from 0 on scroll-enter | 1500ms ease-out |
| Section entry | Fade + slide up 20px (Framer Motion) | 500ms ease-out |
| Navigation mobile | Slide down panel | 250ms ease |
| Testimonial carousel | Slide left/right | 400ms ease |
| Step connector | Draw line left-to-right on scroll | 800ms ease |

No parallax. No auto-playing video. No aggressive pop-ups.

---

## 14. Accessibility

- WCAG 2.1 AA compliance target
- Colour contrast: min **4.5:1** for body text, **3:1** for large text
  - Navy `#1B3F7A` on White: ✓ 7.8:1
  - Orange `#F97316` on White: ✓ 3.1:1 (large text only — do not use for body text)
  - White on Navy: ✓ 7.8:1
- All images: descriptive `alt` text
- All inputs: visible `<label>` elements, not just placeholders
- Focus rings: visible outline on all interactive elements (`outline: 2px solid #F97316; outline-offset: 2px`)
- Skip navigation link: `<a href="#main">Skip to content</a>` (sr-only, visible on focus)
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<article>`
- ARIA: `aria-label` on icon-only buttons (e.g., WhatsApp float, hamburger)
- Touch targets: minimum 44 × 44px for all interactive elements
- No content flashing or auto-playing media

---

## 15. Performance Standards

| Metric | Target |
|---|---|
| Google PageSpeed (mobile) | > 85 |
| Google PageSpeed (desktop) | > 95 |
| Largest Contentful Paint | < 2.5s |
| First Input Delay | < 100ms |
| Cumulative Layout Shift | < 0.1 |

Achieved via:
- Next.js Static Site Generation (SSG)
- Next.js `<Image>` for all images
- `next/font` for zero-FOUT typography
- Tailwind CSS (purged, no unused CSS)
- No external CSS frameworks
- Route pre-fetching built into Next.js `<Link>`

---

## 16. Browser & Device Support

| Platform | Coverage |
|---|---|
| Chrome (Android + Desktop) | Latest 2 versions |
| Safari (iOS + macOS) | Latest 2 versions |
| Firefox | Latest 2 versions |
| Edge | Latest 2 versions |
| Samsung Internet | Latest 2 versions |
| Screen sizes | 320px → 1920px |

---

## 17. Colour Usage Quick Reference

```
HEADINGS:       #111827   Near Black
BODY TEXT:      #374151   Dark Grey
CAPTIONS:       #9CA3AF   Mid Grey
─────────────────────────────────────
PRIMARY BTN:    #F97316   Orange       (CTAs, WhatsApp alt)
PRIMARY BRAND:  #1B3F7A   Navy         (headers, dark sections)
WHATSAPP BTN:   #25D366   Green        (WhatsApp only)
─────────────────────────────────────
BG DEFAULT:     #FFFFFF   White
BG ALTERNATE:   #F9FAFB   Light Grey
BG DARK:        #111827   Near Black   (footer)
BG HIGHLIGHT:   #EFF6FF   Sky Blue     (feature sections)
─────────────────────────────────────
BORDER:         #E5E7EB   Border Grey
```

---

*Version 2.0 — Updated to reflect design language from palaniveloverseas.com and go.study. Must be reviewed and approved before UI development begins.*
