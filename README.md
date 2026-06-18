# Live Website

Live Demo: https://dsmdentalcarecom.vercel.app

# Des Moines Dental Care — Premium Redesign

A production-ready, agency-level redesign of [dsmdentalcare.com](https://www.dsmdentalcare.com) built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP, and Shadcn-style UI components.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — scroll reveals, carousels, micro-interactions
- **GSAP** — parallax scroll effects
- **Radix UI / Shadcn-style** — accessible primitives
- **Lucide Icons**
- **next-themes** — dark mode support

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Features

### Homepage Sections (13)
1. Premium full-screen hero with animated particles
2. Trust bar with key differentiators
3. Why Choose Us — interactive hover cards
4. Featured Services — visual service grid
5. Patient Experience Journey — interactive timeline
6. Doctor Spotlight — Dr. Casey Gremore, DDS profile
7. Before & After Gallery — drag slider
8. Testimonials — carousel with real patient quotes
9. Advanced Technology showcase
10. Insurance & Financing with checker tool
11. Location with Google Maps embed
12. Appointment booking CTA with calendar picker
13. Premium footer

### Premium Features
- AI chatbot UI mockup with quick replies
- Online appointment request form
- Live availability calendar picker
- Sticky mobile booking CTA
- Floating contact & chat buttons
- Smart search in header
- FAQ accordion
- Emergency appointment banner
- Insurance checker
- Dark mode toggle

### SEO & Performance
- Local Business / Dentist JSON-LD schema
- FAQ structured data
- OpenGraph & Twitter meta tags
- `robots.txt` & `sitemap.xml`
- Next.js Image optimization (AVIF/WebP)
- Lazy-loaded images & maps

## Real Business Data

All clinic information is sourced from the existing website:
- **Phone:** (515) 288-3543
- **Address:** 330 Laurel St, Suite 1400, Des Moines, IA 50314
- **Doctor:** Casey Gremore, DDS
- **Services, testimonials, insurance providers** — all from dsmdentalcare.com

## Project Structure

```
src/
├── app/              # Layout, page, SEO files
├── components/
│   ├── features/     # Chatbot, emergency banner, sticky CTA
│   ├── layout/       # Header, footer
│   ├── providers/    # Theme, GSAP
│   ├── sections/     # All 13 homepage sections
│   └── ui/           # Reusable UI primitives
├── hooks/            # Custom hooks
└── lib/              # Data, utils, structured data
```
