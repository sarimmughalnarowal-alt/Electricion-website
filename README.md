# Volt Masters Electric — Next.js 14 Website

A production-ready electrician website built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
  app/
    page.tsx              # Home page
    services/page.tsx     # Services page
    about/page.tsx        # About page
    gallery/page.tsx      # Gallery page
    contact/page.tsx      # Contact page
    emergency/page.tsx    # Emergency callout page
    ev-charging/page.tsx  # EV Charger installation page
    layout.tsx            # Root layout
    globals.css           # Global styles
  components/
    Header.tsx            # Sticky navigation header
    Footer.tsx            # Comprehensive footer
    CursorTrail.tsx       # Desktop cursor glow trail
    WhatsAppFloat.tsx     # Floating WhatsApp button
    MobileCallButton.tsx  # Fixed mobile call button
    ParticleCanvas.tsx    # Hero electric particle effect
    AnimatedCounter.tsx   # Scroll-triggered number counters
    ServiceCard.tsx       # Reusable service card component
    SectionHeading.tsx    # Reusable section headings
  lib/
    utils.ts              # Business data, constants, utilities
```

## ✏️ Customization

Edit `src/lib/utils.ts` to update:
- `BUSINESS_NAME` — Your business name
- `BUSINESS_CITY` — Your city and state
- `BUSINESS_PHONE` / `BUSINESS_PHONE_HREF` — Your phone number
- `BUSINESS_EMAIL` — Your email address
- `BUSINESS_LICENSE` — Your state license number
- `BUSINESS_ADDRESS` — Your address
- `WHATSAPP_NUMBER` — Your WhatsApp number
- `SERVICES` — Your service offerings
- `TESTIMONIALS` — Customer reviews
- `SERVICE_AREAS` — Areas you serve

## 🎨 Design System

| Token | Value |
|-------|-------|
| Electric Yellow | `#FFD700` |
| Deep Charcoal | `#1A1A2E` |
| Electric Blue | `#00D4FF` |
| Background Dark | `#0D0D1A` |

## 📦 Tech Stack

- **Next.js 14** — App Router, Server Components
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Animations and transitions
- **React Icons** — Icon library
- **TypeScript** — Type safety

## 🚢 Deployment

Deploy instantly to Vercel:

```bash
npx vercel
```

Or build and serve with any Node.js host:

```bash
npm run build
npm start
```
