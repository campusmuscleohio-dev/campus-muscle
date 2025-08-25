# CLAUDE.md

This file guides Claude Code when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (Turbopack)
- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint`
- **Generate Prisma client**: `npx prisma generate`
- **Open Prisma Studio**: `npx prisma studio`

## Project Overview

This is a basic website built on Next.js 15 (App Router) and modern React patterns. It uses TypeScript and Tailwind CSS, with optional Framer Motion for micro-interactions.

### Technical Foundation
- **App Router** (`app/` directory)
- **Server Actions** where applicable (`"use server"`)
- **Styling**: Tailwind CSS v4 (utility-first)
- **TypeScript** everywhere
- **React 19** idioms

### Supporting Libraries (if present)
- NextAuth.js (v5 beta) for auth (Google OAuth supported)
- Prisma (PostgreSQL) with UUID PKs
- Framer Motion for animations
- Lucide React for icons
- Class Variance Authority (CVA) for variants
- ESLint 9

### Design System & Theme
- Theme tokens live in `lib/theme.ts` (colors, gradients, glassmorphism helpers, motion variants).
- Prefer Tailwind utilities and theme tokens over hard-coded hex.
- Maintain accessible color contrast (WCAG AA).

### Database & Prisma
- **Schema**: `schema.prisma`
- **Client**: `lib/prisma.ts` (global instance for dev) exported as `db`
- **Env**: set `DATABASE_URL` in `.env`

### Code Conventions
- Components in `components/` (keep page files thin).
- Use `lib/utils.ts` for helpers (e.g., `cn()`).
- Keep UI modular; avoid large monolith page files.
- Follow existing auth/server-action patterns if present.

---

## Subagents

We use two focused subagents to keep work clean and fast:

- **wireframer**: Creates sitemap, scaffolds routes/components, handles layout/structure/a11y. **No color/visual design** decisions.
- **colorist**: Applies color, theme tokens, gradients, and motion. **No structural changes**.

Claude should prefer a two-step flow: **wireframer → colorist**.

### Recommended Workflow

1) **Wireframing pass** (structure first)
   - Propose/update sitemap (e.g., `/`, `/about`, `/contact`, and any project-specific routes).
   - Scaffold semantic layout (header/nav/main/footer), responsive structure, and neutral styles (grays/opacity/spacing).
   - Create reusable components in `components/` (NavBar, Footer, Hero, FeaturesGrid, CTA, etc.).
   - Produce a TODO list for **colorist**.

2) **Color/styling pass**
   - Read `lib/theme.ts` and apply tokens (primary/secondary/accent, gradients, glassmorphism).
   - Add hover/focus states, verify contrast, and (if used) introduce light motion via Framer variants.
   - Keep structure intact—visual changes only.
   - Output a brief style-guide snippet (tokens, gradients, usage).

### Guardrails
- Do **not** add new heavyweight deps without explicit instruction.
- Keep a11y in mind (landmarks, alt text, focus rings, keyboard nav).
- Avoid hard-coded colors across components; route through `lib/theme.ts`.

---

## How to Use in Claude Code

**Kickoff (wireframing):**
> Use the **wireframer** subagent to propose a simple sitemap and scaffold `/`, `/about`, `/contact` with modular components (NavBar, Hero, FeaturesGrid, CTA, Footer). Keep styles neutral and output a short TODO for the colorist.

**Color pass:**
> Use the **colorist** subagent to apply the site’s theme from `lib/theme.ts`, add accessible focus states and subtle gradients to the hero, and keep the existing structure intact. Provide a short style-guide snippet at the end.

If a red/white palette is desired, **colorist** should update theme tokens in `lib/theme.ts` (rather than hard-coding) and note any contrast adjustments needed.
