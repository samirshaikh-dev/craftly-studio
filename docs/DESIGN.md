# Design System — Craftly Studio

> This document is the single source of truth for the visual design language, component patterns, animation conventions, and layout rules used across the Craftly Studio site (public marketing pages + admin CMS). All new UI work — human or AI-generated — should follow these guidelines.

---

## Table of Contents

1. [Project Context & Documentation](#1-project-context--documentation)
2. [Design Philosophy](#2-design-philosophy)
3. [Color System](#3-color-system)
4. [Typography](#4-typography)
5. [Spacing & Layout](#5-spacing--layout)
6. [Borders & Shadows](#6-borders--shadows)
7. [Animation & Motion](#7-animation--motion)
8. [Component Patterns](#8-component-patterns)
9. [Page Patterns](#9-page-patterns)
10. [Admin Dashboard Theme](#10-admin-dashboard-theme)
11. [Responsive Breakpoints](#11-responsive-breakpoints)
12. [Accessibility](#12-accessibility)
13. [Icon System](#13-icon-system)
14. [Do / Don't Summary](#14-do--dont-summary)

---

## 1. Project Context & Documentation

This design system is part of the **Craftly Studio** repository. AI agents and developers should reference these project-level files for full context:

| File | Purpose |
|------|---------|
| `AGENTS.md` | AI agent instructions — project overview, tech stack, coding rules, folder structure, conventions |
| `context.md` | Full repository context — architecture, database schema, setup, development roadmap, current state |
| `agents/` | AI agent definitions directory — populated manually with agent configurations for AI coding assistants |
| `docs/01_PRD.md` | Product Requirements Document |
| `docs/02_TECHNICAL_DESIGN.md` | Technical Design Document |
| `docs/03_UI_UX.md` | UI/UX Specification |
| `docs/04_AI_RULES.md` | Detailed AI Coding Guidelines |
| `docs/05_TASKS.md` | Development Roadmap (33 tasks, 7 phases) |
| `docs/DESIGN.md` | This document — Visual Design Specification |

> **Note:** Before writing any code, AI agents must read `AGENTS.md` and `context.md` for project conventions, and check `node_modules/next/dist/docs/` for Next.js 16 breaking changes.

---

## 2. Design Philosophy — Warm, Client-Friendly & Win-Feel UI

Craftly Studio's site follows a **warm, approachable, high-trust** aesthetic built for local business owners in Vapi and South Gujarat—the opposite of cold corporate templates or developer-heavy jargon.

- **Warmth & Visual Contrast:** Deep espresso-dark hero and footer (`#110f0e`) bookend warm alabaster (`#fdfbf7`), soft sand (`#f6f1ea`), and warm ivory card (`#fffdf9`) sections with terracotta-orange accents (`#ff6a3d` / `#d9481a`).
- **Client-Friendly, Plain-English Copy:** Write for clinic owners, factory directors, and shopkeepers—not engineers. Speak in clear outcomes, timelines, and guarantees (*"Everything Is 100% Yours"*, *"Pay as You See Progress"*), never developer jargon (*"Next.js architecture"*, *"source code"*).
- **Win-Feel Conversion Psychology:**
  - Reduce uncertainty before asking for action: show predictable next steps (*"We'll review your website and send next steps within 48 hours"*), 40 / 40 / 20 milestone transparency, and zero-obligation language.
  - **Verifiable proof only:** Never invent client logos, fake counters, or unverified metrics. Every trust signal must be provable.
  - **Single spotlight:** Highlight one recommended option (`Most Popular` / `Popular`) with warm elevation and an instant `Selected` state when clicked.
  - **Zero dark patterns:** No fake countdowns, hidden fees, or forced popups.
- **Mobile-First & Fast:** Design mobile layouts first (`44px` minimum touch targets, full-width stacked mobile CTAs), then layer `md:` / `lg:` / `xl:` overrides.

---

## 3. Color System

All colors are defined in `src/app/globals.css` inside `@theme inline`. Always use the Tailwind v4 semantic tokens rather than cold grays (`#ffffff`, `#000000`, `gray-200`).

### 3.1 Active Warm Palette (`src/app/globals.css`)

```css
@theme inline {
  --color-accent: #ff6a3d;             /* warm coral-orange — primary dark-bg CTAs, highlights */
  --color-accent-strong: #d9481a;      /* deeper terracotta-orange — AA-safe text & light-bg CTAs */
  --color-accent-soft: #fff1eb;        /* warm peach tint — badges, selected pills, table highlights */
  --color-bg-primary: #fdfbf7;         /* warm alabaster — default page background */
  --color-bg-inverse: #110f0e;         /* deep warm espresso — hero, footer, dark sections */
  --color-surface: #f6f1ea;            /* warm sand — alternating section & pill surface */
  --color-on-surface: #1c1917;         /* warm charcoal-stone — primary headings & body */
  --color-on-surface-variant: #57534e; /* warm stone — secondary copy & captions */
  --color-outline: #e7e0d6;            /* warm sand border */
  --color-outline-variant: #d6cdc0;    /* stronger warm border */
}
```

> **Note on warmth & contrast:** Use `#fffdf9` for elevated cards on `bg-surface` / `bg-bg-primary`. Use `bg-accent-strong` / `text-accent-strong` (`#d9481a`) on light backgrounds for WCAG AA contrast, and `bg-accent` / `text-accent` (`#ff6a3d`) on dark backgrounds (`bg-bg-inverse`).

### 3.2 Tailwind Color Tokens

| Token | Maps to | Use |
|---|---|---|
| `bg-bg-primary` | `--color-bg-primary` | Default warm page background |
| `bg-bg-inverse` | `--color-bg-inverse` | Hero, footer, dark sections |
| `bg-surface` | `--color-surface` | Alternating soft warm sections & subtle pills |
| `text-on-surface` | `--color-on-surface` | Headings and primary text on light bg |
| `text-on-surface-variant` | `--color-on-surface-variant` | Body copy and captions on light bg |
| `border-outline` | `--color-outline` | Card & divider borders (light sections) |
| `bg-accent` / `text-accent` | `--color-accent` | Highlights & CTAs on dark surfaces |
| `bg-accent-strong` / `text-accent-strong` | `--color-accent-strong` | Primary CTAs, links & badges on light surfaces |
| `bg-accent-soft` | `--color-accent-soft` | Soft warm tints for badges, icons & selected states |

> **Rule:** Reserve accent colors for conversion moments (primary CTA buttons, active states, recommended plan highlights, and key trust icons). Avoid generic corporate blues or cold gray surfaces.

---

## 4. Typography

### 4.1 Font Families

Loaded via `next/font/google` in `src/lib/fonts.ts`, applied as CSS variables on `<html>`:

| Variable | Font | Use |
|---|---|---|
| `--font-sans` | Plus Jakarta Sans | Default UI, body, nav, cards |
| `--font-display` | Manrope (weight 700–800) | Hero & section headlines only |
| `--font-mono` | Geist Mono | Code snippets, stat numbers (optional tabular feel) |

```tsx
// src/app/layout.tsx
className={`${plusJakarta.variable} ${manrope.variable} ${geistMono.variable}`}
```

### 4.2 Type Scale

| Element | Size | Weight | Notes |
|---|---|---|---|
| Hero H1 | `text-4xl sm:text-6xl` | 800 | `font-display`, `tracking-tight`, max-width ~14 characters/line |
| Section H2 | `text-3xl sm:text-4xl` | 700 | `font-display`, `tracking-tight` |
| Card / Service H3 | `text-lg` | 600 | `font-sans` |
| Eyebrow / label | `text-xs` | 600 | `uppercase tracking-widest text-muted` |
| Body copy | `text-base sm:text-lg` | 400 | `text-secondary`, `leading-relaxed` |
| Caption / meta | `text-sm` | 400 | `text-muted` |
| Nav links | `text-sm` | 500 | — |
| Button label | `text-sm` | 600 | — |

### 4.3 Prose (Blog Content)

Blog content rendered from Firestore rich text is wrapped in `.prose`. Custom overrides in `globals.css` — do not rely on default `@tailwindcss/typography` styling.

```
font-size:   1.0625rem
line-height: 1.75
color:       var(--text-secondary)

h1: 1.875rem / fw 700 / font-display
h2: 1.5rem   / fw 700 / font-display
h3: 1.25rem  / fw 600
```

---

## 5. Spacing & Layout

### 5.1 Page Gutter

```
px-6      (24px)  — mobile
md:px-10  (40px)  — md+
lg:px-16  (64px)  — lg+ (marketing pages only, not admin)
```

### 5.2 Max Widths

| Context | Max Width |
|---|---|
| Marketing content sections | `max-w-6xl` (72rem) |
| Hero headline text block | `max-w-3xl` |
| Footer inner | `max-w-7xl` |
| Blog/case-study prose | `max-w-3xl` |
| Admin content area | `max-w-full` (fluid within sidebar layout) |

### 5.3 Vertical Rhythm

Per the design philosophy principle "less sections, more impact" — sections are generously spaced, not stacked tightly:

```
Section padding:      py-24 md:py-32
Hero padding:         py-32 md:py-40
Card grid gap:        gap-8
Admin section gap:    gap-6 (tighter — density is appropriate in CMS)
```

### 5.4 Navbar Height

```css
--navbar-h: 88px;    /* mobile */
--navbar-h: 96px;    /* md+ */
```

Fixed navbar, frosted-glass background (`bg-nav-bg backdrop-blur-md`). Content offset via spacer `<div>` immediately following `<nav>`.

---

## 6. Borders & Shadows

### 6.1 Border Radius

| Component | Radius |
|---|---|
| Service / portfolio cards | `rounded-2xl` (16px) |
| Buttons | `rounded-full` (pill) — matches "strong contrast, rounded corners" spec |
| Testimonial cards | `rounded-2xl` |
| Admin table containers | `rounded-lg` (8px) |
| Tags / badges | `rounded-full` |
| Input fields | `rounded-lg` |

### 6.2 Card Borders

Cards use `border border-border-primary` on light sections, `border border-border-inverse` on dark sections. Per spec: **avoid heavy borders** — always `border` (1px), never `border-2` or thicker.

### 6.3 Shadows

| Use | Class |
|---|---|
| Resting card | `shadow-none` (border does the work) |
| Card hover | `shadow-lg` via `hover:shadow-lg transition-shadow duration-300` |
| Primary CTA button | `shadow-md shadow-accent/20` |
| Admin modal / dialog | `shadow-xl` |

> Spec explicitly prohibits "excessive shadows." Default to borders for definition; reserve shadow for hover/elevation feedback only.

---

## 7. Animation & Motion

### 7.1 Duration & Easing Reference

| Use | Duration | Easing |
|---|---|---|
| Color / opacity transitions | `200ms` | `ease` |
| Card hover (shadow/lift) | `300ms` | `ease-out` |
| Nav underline expand | `250ms` | `ease-out` |
| Mobile menu open/close | `300ms` | `ease-in-out` |
| Section fade-in on scroll | `600ms` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Button hover fill | `200ms` | `ease-out` |

### 7.2 `fadeInUp` Entrance Animation

Used for scroll-triggered section reveals (via `IntersectionObserver` or a lightweight library — no heavy animation dependency):

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
```

### 7.3 Win-Feel & Reduced-Motion Rules

- **Keep interactions snappy (`≤ 400ms`):** Tactile tap press (`active:scale-[0.98]`), subtle hover lift (`hover:-translate-y-0.5`), and clear selection states (`Selected` badge with `aria-live="polite"`) give immediate, rewarding feedback.
- **Native scrolling:** Use `scroll-behavior: auto`—never install smooth-scroll hijacking libraries (such as Lenis) or multi-second loading screens.
- **Reduced-motion safe:** Always gate Framer Motion animations with `useReducedMotion()` and animate only `transform` and `opacity`.

---

## 8. Component Patterns

### 8.1 Navbar

- `fixed top-0 z-50 w-full h-[88px] md:h-[96px] bg-nav-bg backdrop-blur-md border-b border-nav-border`
- Logo left, links center/right, CTA button far right.
- Links: `text-sm font-medium text-muted hover:text-foreground transition-colors`, active state adds `text-foreground` + 2px underline.
- CTA button: `"Start Your Project"` — see Button spec below.
- Mobile: hamburger → full-screen overlay `fixed inset-0 z-40 bg-background`, links stagger in with `50ms` delay increments.

### 8.2 Hero

```jsx
<section className="bg-inverse text-inverse py-32 md:py-40 px-6 md:px-10">
  <div className="max-w-3xl mx-auto text-center">
    <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
      Not another template website.
      <br />A digital experience crafted for your business.
    </h1>
    <p className="mt-6 text-lg text-muted-inverse max-w-xl mx-auto">
      We design and develop custom websites that help businesses build trust,
      attract customers, and grow online.
    </p>
    <div className="mt-10 flex justify-center gap-4">
      <Button variant="accent">Start Your Project</Button>
      <Button variant="ghost-inverse">See Our Work</Button>
    </div>
  </div>
  {/* Visual: browser mockup / device showcase — never stock photography */}
</section>
```

### 8.3 Buttons

```jsx
// Primary (accent)
className="bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold text-sm
  shadow-md shadow-accent/20 hover:bg-accent-hover transition-colors duration-200"

// Secondary (ghost, light section)
className="border border-border-primary text-foreground px-6 py-3 rounded-full font-semibold text-sm
  hover:bg-surface-soft transition-colors duration-200"

// Secondary (ghost, dark section)
className="border border-border-inverse text-inverse px-6 py-3 rounded-full font-semibold text-sm
  hover:bg-white/5 transition-colors duration-200"
```

Copy: `"Get Free Audit"` (primary site-wide CTA across Header, Hero, and Footer fallback), `"WhatsApp for Free Audit"` (when a phone/WhatsApp number is active in the Footer). One action should have one name across the site.

### 8.4 Service Card

```jsx
<div className="bg-surface-card border border-border-primary rounded-2xl p-8
  hover:shadow-lg transition-shadow duration-300">
  <span className="text-xs uppercase tracking-widest text-muted font-semibold">
    Custom Website Development
  </span>
  <h3 className="mt-3 text-lg font-semibold text-foreground">
    Unique websites designed around your business.
  </h3>
  <Link href="/services/website-development" className="mt-4 inline-flex items-center gap-1
    text-sm font-medium text-accent hover:gap-2 transition-all">
    Learn more →
  </Link>
</div>
```

Five services, outcome-first labels: **Custom Website Development** → "Unique websites designed around your business." · **Local SEO** → "Help customers discover your business." · **AI Automation** → "Use intelligent systems to save time." · **Maintenance** → "Keep your website secure and improving." · **Website Redesign** → "Transform outdated sites into modern, high-converting experiences."

### 8.5 Portfolio Card

Never a bare screenshot + title. Always structured as problem → solution → result:

```jsx
<div className="bg-surface-card border border-border-primary rounded-2xl overflow-hidden
  hover:shadow-lg transition-shadow duration-300">
  <Image src={coverImage} alt={title} className="w-full aspect-video object-cover" />
  <div className="p-6">
    <span className="text-xs uppercase tracking-widest text-muted font-semibold">
      {industry} {/* e.g. "Restaurant" */}
    </span>
    <h3 className="mt-2 text-lg font-semibold">{clientTitle}</h3>
    <dl className="mt-4 space-y-2 text-sm text-secondary">
      <div><dt className="font-medium text-foreground">Challenge</dt><dd>{problem}</dd></div>
      <div><dt className="font-medium text-foreground">Solution</dt><dd>{solution}</dd></div>
      <div><dt className="font-medium text-foreground">Result</dt><dd>{result}</dd></div>
    </dl>
  </div>
</div>
```

### 8.6 Testimonial Card

```jsx
<div className="bg-surface-soft rounded-2xl p-8">
  <p className="text-lg text-secondary leading-relaxed">"{message}"</p>
  <div className="mt-6 flex items-center gap-3">
    <Image src={avatar} className="w-10 h-10 rounded-full object-cover" alt={name} />
    <div>
      <div className="text-sm font-semibold text-foreground">{name}</div>
      <div className="text-xs text-muted">{company}</div>
    </div>
  </div>
</div>
```

### 8.7 Footer

- `bg-bg-inverse text-white border-t border-white/10`
- Top conversion band with plain-English headline, 48-hour audit subtext, and primary + email CTAs (stacked full-width on mobile).
- Columns: Brand (logo, short description, address, phone/WhatsApp, email, LinkedIn) | Services (5 + `View all →`) | Industries (5 + `View all →`) | Company (Work, About, Pricing, Contact, Blog).
- Bottom bar: copyright left; `Privacy`, `Terms`, `Refund Policy`, `Sitemap` right (no dot separators).

---

## 9. Page Patterns

### 9.1 Homepage (`/`)

Fixed section order per brand spec — do not add sections beyond this list without revisiting the "less sections, more impact" principle:

```
Hero → Trust Indicators → Problem Statement → Services →
Industries → Portfolio (preview, 3 items) → Process →
Testimonials → Final CTA → Footer
```

### 9.2 Service Detail (`/services/[slug]`)

`Hero (service-specific headline) → Benefits (3-4, outcome-framed) → Process → FAQ → CTA`

### 9.3 Portfolio (`/portfolio`, `/portfolio/[slug]`)

Listing: grid of Portfolio Cards (§7.5). Detail page: full narrative — Client → Challenge → Solution → Implementation → Result → Testimonial (if available) → CTA to start a similar project.

### 9.4 Blog (`/blog`, `/blog/[slug]`)

Listing: featured article (large card) + grid of remaining articles. Detail: `PageHeader` → cover image → prose content → author/date meta → related posts → CTA.

### 9.5 Contact (`/contact`)

Two-column on desktop: lead form (React Hook Form + Zod) left, WhatsApp CTA + email + location + FAQ right. Single column, form-first on mobile.

### 9.6 Empty States

```
No projects yet:
  Message: "No projects added yet."
  Action:  "Create your first project." (admin) — or nothing shown publicly, section omitted.
```

### 9.7 Error States

```
Message: "Unable to load content. Please try again."
```
Clear, human-friendly, always paired with a retry action — never a raw error code shown to visitors.

---

## 10. Admin Dashboard Theme

The CMS is visually **distinct** from the public site — a "modern SaaS dashboard" personality, not the editorial marketing aesthetic. Do not apply hero/dark-section styling here.

### 10.1 Layout

- Fixed left sidebar (`w-64`, `bg-surface-card border-r border-border-primary`) with nav: Dashboard, Services, Blogs, Portfolio, Testimonials, Media, SEO.
- Top bar: page title + primary action button (e.g. "+ New Service").
- Content area: `bg-surface-soft` with `max-w-full px-8 py-6`.

### 10.2 Dashboard Cards

```jsx
<div className="bg-surface-card border border-border-primary rounded-lg p-6">
  <div className="text-xs uppercase tracking-wide text-muted font-medium">Leads</div>
  <div className="mt-2 text-3xl font-bold text-foreground">{count}</div>
</div>
```

Cards: Services · Blog Posts · Projects · Leads (new/contacted/converted breakdown).

### 10.3 Data Tables

`bg-surface-card border border-border-primary rounded-lg` container. Row hover: `hover:bg-surface-soft`. Standard columns: title/name, status badge, updated date, actions (edit/delete icon buttons). Search + status filter above every table.

### 10.4 Forms / Editors

Clean, grouped fields with clear section labels. Rich text via a WYSIWYG editor for blog/service descriptions. Image fields open the shared Media Library modal rather than raw URL input. Every create/edit form has a live preview toggle where feasible (blog, service).

---

## 11. Responsive Breakpoints

Standard Tailwind breakpoints.

| Breakpoint | Key Changes |
|---|---|
| `sm` (640px) | Footer becomes multi-column, testimonial cards go 2-up |
| `md` (768px) | Desktop nav appears, hamburger hidden, service/portfolio grids go 2–3 col, section padding increases |
| `lg` (1024px) | Hero visual and text can go side-by-side on service pages, admin sidebar always visible |
| `xl` (1280px) | Max page gutter (`lg:px-16`) applies, portfolio grid goes 3-col |

Mobile priority requirements (marketing pages): clear typography at base size, single large CTA button always visible without scrolling on hero, fast image loading (`next/image` with priority on hero visual only).

---

## 12. Accessibility

- WCAG 2.1 AA minimum across public and admin surfaces.
- All interactive elements have visible focus states: `focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`.
- Icon-only buttons (hamburger, close, admin table actions) require `aria-label`.
- Color contrast: dark hero/footer use `--text-inverse` (near-white) on `--bg-inverse` (near-black) — verify AA+ before shipping any accent-on-dark text combination.
- Forms: every input has an associated `<label>`, error messages are programmatically linked via `aria-describedby`.
- Keyboard navigation: full tab order through nav → hero CTA → content → footer; admin tables/forms fully operable without a mouse.

---

## 13. Icon System

Use a single icon set for consistency — `lucide-react` (already available in the project's dependency set) for both public site and admin.

| Context | Size |
|---|---|
| Inline with text / nav links | `w-4 h-4` |
| Service/portfolio card icons | `w-5 h-5` |
| Admin sidebar icons | `w-5 h-5` |
| Admin dashboard stat card icons | `w-5 h-5`, `text-muted` |
| Social/footer icons | `w-4 h-4` |

Do not mix icon libraries (no `react-icons` + `lucide-react` in the same view) — pick one per surface and stay consistent.

---

## 14. Do / Don't Summary

| ✅ DO | ❌ DON'T |
|---|---|
| Use warm tokens (`bg-bg-primary`, `bg-surface`, `bg-bg-inverse`, `#fffdf9`) | Hardcode cold `#ffffff` / `#000000` / `gray-*` |
| Write warm, plain-English copy for local business owners | Use developer jargon in public-facing trust strips |
| Show only verifiable proof (40/40/20 billing, 100% ownership, Vapi meetings) | Invent client logos, fake counters, or unverified metrics |
| Use `border border-outline` and subtle warm shadows (`rgba(28,25,23,0.03)`) | Use `border-2` or heavy drop shadows |
| Add tactile win-feel feedback (`active:scale-[0.98]`, `Selected` pill, `44px` targets) | Use dark patterns, fake scarcity, or smooth-scroll hijacking |
| Respect `useReducedMotion()` across all animated components | Ship un-gated motion or animate layout properties |
| Keep CTA naming consistent (`Get Free Audit` / `WhatsApp for Free Audit`) | Mix different CTA labels for the same action across Header, Hero, and Footer |
| Structure portfolio entries as Challenge → Solution → Result | Show a bare screenshot + title |
| Style the admin CMS as a distinct "SaaS dashboard" surface | Bleed marketing-page dark/editorial styling into `/admin/*` |