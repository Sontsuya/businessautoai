# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains an AI affiliate website for the "AI Tools for Small Businesses" niche.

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
- **Frontend**: React + Vite (react-vite artifact)
- **Styling**: Tailwind CSS v4, Shadcn/UI components
- **Routing**: Wouter
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Hookform Resolvers
- **SEO**: React Helmet Async

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── ai-affiliate/       # AI Tools affiliate website (React+Vite, previewPath: /)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## AI Affiliate Website (artifacts/ai-affiliate)

A complete, production-ready affiliate website for AI Tools targeting small businesses.

### Pages
- `/` — Home page (Hero, Featured Tools, Categories, Comparison Preview, Blog, Testimonials, Newsletter, FAQ)
- `/best-ai-tools` — Tool listing with category filters
- `/tools/:slug` — Individual tool review template (Jasper, Semrush, HubSpot, Canva, ConvertKit, n8n, Zapier, Runway)
- `/comparison` — Side-by-side comparison table for all 8 tools
- `/blog` — Blog listing with sidebar
- `/blog/:slug` — Single blog post template
- `/about` — About page with team section
- `/contact` — Contact form page
- `/affiliate-disclosure` — FTC-compliant affiliate disclosure
- `/privacy-policy` — Full privacy policy

### Data Files
- `src/data/tools.ts` — 8 tool definitions with reviews, features, FAQ, pricing
- `src/data/blog.ts` — 6 blog posts with full content

### Key Components
- `src/components/layout/Header.tsx` — Sticky header with affiliate disclosure banner and mobile menu
- `src/components/layout/Footer.tsx` — 4-column footer
- `src/components/layout/Layout.tsx` — Page wrapper with Framer Motion transitions
- `src/components/shared/ToolCard.tsx` — Reusable tool card with affiliate CTA buttons
- `src/components/shared/SeoMeta.tsx` — SEO meta tags via React Helmet Async

### Affiliate Setup
- All CTA buttons have `rel="nofollow sponsored"` and `href="#"` (replace with real affiliate links)
- Affiliate disclosure banner in header
- Disclosure text on tool listing and comparison pages
- FTC-compliant /affiliate-disclosure page

### Branding
- Brand: AISmallBiz
- Colors: Dark navy/slate primary, Blue accent (#2563eb), white backgrounds
- Fonts: Inter (body), Outfit (display headings)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
