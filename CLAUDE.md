@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Frontend stack

Next.js 16 (App Router) + React 19 + TypeScript. Styling is Tailwind CSS 4,
utility classes only via `cn()` in `frontend/lib/utils.ts` (clsx +
tailwind-merge). UI primitives are shadcn/ui + radix-ui, variants via
`class-variance-authority` (see `frontend/components/ui/button.tsx`).

## Dev server

```bash
cd frontend && npm install
cp .env.example .env.local   # sets NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000
```

Lint: `npm run lint`. Build: `npm run build`.

## Folder structure

- `frontend/app/` — App Router routes, each a folder with a lowercase
  `page.tsx` (e.g. `app/products/[id]/page.tsx`). Root layout/providers in
  `app/layout.tsx` / `app/providers.tsx`.
- `frontend/components/` — shared components, PascalCase filenames
  (`ProductCard.tsx`).
  - `components/home/` — homepage-only sections (`HeroSection.tsx`).
  - `components/ui/` — shadcn/ui primitives, kebab-case (`dropdown-menu.tsx`).
- `frontend/lib/` — non-component logic: `api.ts`, `auth.ts`, `cart.ts`,
  `utils.ts`.

## Naming conventions

PascalCase for components, camelCase for functions/vars. Route segment
files (`page.tsx`, `layout.tsx`) stay lowercase per Next.js convention;
`components/ui/*` mirrors shadcn's kebab-case, everything else PascalCase.
