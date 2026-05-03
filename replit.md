# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## MakZeon Website (`artifacts/makzeon`)

Corporate website for MakZeon — an engineering, AI, and project delivery organisation.

### Design System
- **Aesthetic**: Neo-Industrial Futurism
- **Colors**: Deep navy (#080d1a, #060b17) backgrounds, electric blue (#0ea5e9, #38bdf8) accents, white/slate typography
- **CSS custom utilities**: `.grid-bg`, `.hero-grid-bg`, `.blue-glow`, `.blue-glow-hover`, `.text-gradient`, `.card-hover`
- **Animations**: Framer Motion scroll-reveal (`FadeUp` component pattern per page)

### Pages
- `/` — Home (hero, capabilities strip, Who We Are, Core Capabilities, Selected Experience, Industries, CTA)
- `/about` — About (story, mission/vision, values, leadership, metrics)
- `/services` — Services (4 pillars: Energy, AI & Consulting, Project Delivery, Training)
- `/projects` — Projects (filterable case-study card grid)
- `/insights` — Insights (featured article, secondary articles, sidebar)
- `/contact` — Contact (validated form, contact info panel)
- `*` — 404 branded page

### Key Files
- `src/lib/data.ts` — All content (services, projects, capabilities, metrics, insights, contact)
- `src/components/layout/` — Navbar, Footer, Layout
- `src/pages/` — Page components
- `src/index.css` — Theme tokens (dark navy HSL palette) + custom utilities
