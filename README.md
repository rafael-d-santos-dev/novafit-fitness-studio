# NovaFit — Fitness Studio

A responsive, accessibility-focused fitness studio website built as a frontend portfolio project.

NovaFit combines a cinematic visual identity, interactive training experiences, membership selection, trial request flow, and a concept conversational assistant in a single-page experience.

**Live Demo:** https://novafit-fitness-studio.vercel.app

**Repository:** https://github.com/rafael-d-santos-dev/novafit-fitness-studio

> **Portfolio Demonstration:** NovaFit is a fictional fitness studio. Trainers, programs, schedules, prices, policies, and testimonials or business details are illustrative. The website does not represent a real business, and its forms do not send or store submissions. No real booking, payment, or commercial transaction takes place.

---

## Overview

NovaFit is a single-page fitness studio showcase built around an alternating-polarity **Architectural Editorial** direction (**Obsidian**, **Daylight Chalk**, **Graphite**, and **Electric Lime**).

Rather than repeating uniform dark boxes down the page, the layout alternates high-contrast dark photography, crisp daylight concrete surfaces, a sticky split-screen discipline selector, a weekly timetable matrix with a live session lens, and a full-width Electric Lime closing statement—connecting visitor intent directly to the trial request summary.

The project demonstrates frontend engineering through reusable components, typed mock data, shared React context, keyboard-accessible interactive widgets, GSAP scroll choreography, and a predefined conversational guide.

## Visual Direction

**NOVAFIT — ARCHITECTURAL EDITORIAL & PERFORMANCE FLOOR**

- Obsidian: `#0A0A0A`
- Graphite: `#171717`
- Chalk / Ice White: `#F2F4EF` (with `#4A4C46` muted copy and `#3F6212` daylight accent on light surfaces)
- Electric Lime: `#B7F34A`

Typography pairs condensed athletic display headlines (**Archivo**, `font-stretch: 75%`) with **Inter** for readable prose and tabular figures (`tabular-nums`), anchored by a custom geometric SVG `<Wordmark />` and `<BrandMark />`.

## Main Features

### 1. Full-Bleed Hero & Daylight Studio Intro (`#top`, `#space`)

- Sticky responsive navbar with custom SVG wordmark, deterministic `mobile-navigation-drawer`, `Escape` focus restoration, and zero horizontal overflow down to `320px`.
- Full-bleed athletic hero (`hero.webp`) with directional contrast scrim, bottom-anchored display typography, and single primary action (`Explore training`).
- Immediate polarity shift into a daylight Chalk (`#F2F4EF`) studio introduction (`studio.webp`) paired with three hairline editorial principles (*Structure*, *Progress*, *Welcome*).
- GSAP + ScrollTrigger entrance and scroll choreography guarded by `prefers-reduced-motion: no-preference`.

### 2. Training Disciplines — Sticky Split-Screen (`#train`)

Four illustrative programs:

- Strength Training
- Functional Fitness
- HIIT Conditioning
- Personal Training

Features:
- Sticky full-height visual preview paired with an interactive poster-scale discipline index.
- Expandable focus points, descriptions, and direct links to the weekly timetable.
- Selection synced with `TrialSelectionContext` to prefill the trial summary and form.

### 3. Weekly Timetable & Session Lens (`#week`)

- Graphite (`#171717`) section featuring a 7-day WAI-ARIA `tablist` with arrow-key navigation and mobile prev/next day controls.
- Temporal class matrix with tabular timestamps, coach, duration, and intensity.
- Sticky `Session lens` detail panel with direct `"Prefill trial with {Program}"` action.
- Dedicated `Rest & Recovery Day` empty state on Sunday.

### 4. Coaches Gallery (`#coaches`)

- Four fictional trainer profiles (*Maya R.*, *Dario M.*, *Inês C.*, *Kenji T.*) displayed in an asymmetric staggered portrait gallery.
- Expandable inline bio and illustrative timetable sessions (`Bio & sessions`).
- Explicit portfolio demonstration disclosure.

### 5. Membership Plans (`#membership`)

Three illustrative commitment tiers on a daylight Chalk (`#F2F4EF`) rail:

- Starter
- Performance (recommended tier with full Electric Lime `#B7F34A` polarity inversion)
- Unlimited

Features:
- Joined 3-column desktop comparison rail and single-open mobile accordion.
- Plan selection synced directly with the trial request form.
- Explicit fictional-pricing disclosure; no checkout or payment processing.

### 6. Studio Guide — Assistant Concept & Trial Request Form (`#trial`)

- Unboxed live selection summary (`Program`, `Membership`, `Contact method`) alongside three numbered intro steps.
- Subordinated `Open Studio Guide` trigger and floating `Studio Guide` widget powered by a deterministic decision flow (`data/assistant-flow.ts`).
- Client-side validated form with accessible labels, `[role="alert"]` error summary focus, conditional phone validation, double-submit guard, and confirmation state stating nothing is sent, stored, or booked.

> **Important:** Studio Guide is a concept demonstration, not a live AI integration. Its conversation uses a predefined decision tree and local application state without an LLM, external AI API, backend service, or remote database.

### 7. Additional Features

- Graphite FAQ accordion (`#faq`) focused on decision-blocking questions.
- Full-width Electric Lime closing band (`FinalCta`) above a quiet Obsidian footer.
- `/privacy` and `/terms` demonstration pages.
- Resilient `SafeImage` loading fallback.

---

## Technology Stack

- **Next.js 16.5.1** — App Router (Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **GSAP (`gsap` / `ScrollTrigger`)**
- **Lucide React**
- **class-variance-authority**
- **clsx**
- **tailwind-merge**

The application uses reusable React components, typed data models, and client-side state where interactive behavior is required.

No external database, authentication system, payment gateway, or production backend is included.

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
  privacy/
    page.tsx
  terms/
    page.tsx

components/
  sections/
    hero.tsx
    studio-intro.tsx
    programs-section.tsx
    schedule-section.tsx
    trainers-section.tsx
    membership-section.tsx
    trial-section.tsx
    faq-section.tsx
    final-cta.tsx

  assistant-widget.tsx
  button.tsx
  class-list.tsx
  faq-accordion.tsx
  footer.tsx
  legal-page.tsx
  membership-card.tsx
  navbar.tsx
  program-card.tsx
  safe-image.tsx
  schedule-selector.tsx
  scroll-choreography.tsx
  trainer-card.tsx
  trial-request-form.tsx
  trial-selection-context.tsx
  wordmark.tsx

data/
  programs.ts
  trainers.ts
  schedule.ts
  memberships.ts
  faq.ts
  assistant-flow.ts

lib/
types/
public/
  icon.svg
  images/
```

The structure above highlights the main application areas. Additional shared utilities and unused legacy helpers omitted from the homepage flow are left out for brevity.

### Data Organization

Illustrative content is separated from presentation components.

The `data/` directory contains the program, trainer, schedule, membership, FAQ, and assistant conversation definitions.

This makes it possible to update demonstration content without rewriting the main UI components.

---

## Getting Started

### Requirements

- Node.js 20+
- pnpm

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
pnpm build
```

### Run Production Build

```bash
pnpm start
```

---

## Deployment

The project is deployed on Vercel:

**https://novafit-fitness-studio.vercel.app**

The repository can be imported into Vercel for deployment using its Next.js integration.

---

## Accessibility & Responsive Design

Accessibility and responsive behavior are considered throughout the interface:

- Semantic HTML structure and sequential chapter headings.
- Accessible mobile navigation drawer (`aria-expanded`, deterministic `aria-controls`, initial link focus, `Escape` close with focus return).
- Keyboard-operable 7-day schedule selector (`role="tablist"`, arrow-key navigation).
- Expandable discipline, coach, membership, and FAQ accordions.
- Form labels, validation feedback, `aria-invalid`, and `[role="alert"]` error summary focus management.
- Surface-scoped `:focus-visible` outlines across dark, chalk (`#F2F4EF`), and lime (`#B7F34A`) surfaces.
- Minimum `44×44px` touch targets on mobile controls and zero horizontal overflow from `320px` through `1440px`.
- `prefers-reduced-motion` support across CSS animations and GSAP scroll choreography.

These implementations are not a substitute for a complete manual accessibility audit with assistive technologies.

## Privacy & Third-Party Services

The demonstration does not include:

- Analytics or advertising pixels.
- User authentication.
- A remote database.
- Backend form processing.
- Payment processing.
- External AI API integration.
- Persistent conversation or form submission storage.

Form and assistant interactions use client-side application state.

Fonts are self-hosted through `next/font`.

## Before Real-World Use

Before adapting NovaFit for an actual fitness business, the following would be necessary:

- Replace all fictional business information, trainers, programs, prices, and schedules.
- Obtain appropriate rights and permissions for all production imagery.
- Connect the trial request form to a secure backend.
- Implement appropriate consent and data handling.
- Review and adapt privacy and terms documents for the actual business and jurisdiction.
- Implement real booking and payment integrations if required.
- Replace the predefined assistant flow with a properly designed AI integration if live AI functionality is desired.
- Perform a complete accessibility, security, and production-readiness review.

## Project Purpose

NovaFit is an independent frontend portfolio project created to demonstrate modern web design and development practices, including:

- Responsive interface development.
- Component-based architecture.
- Interactive frontend experiences.
- Data-driven UI.
- Accessibility considerations.
- Conversational UI concepts.
- Visual storytelling and art direction.

It is a fictional concept project, not commissioned client work.

## License

This repository is a portfolio demonstration. No open-source license has been granted.
