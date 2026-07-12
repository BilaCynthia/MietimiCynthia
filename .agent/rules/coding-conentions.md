---
trigger: always_on
---

# Coding Conventions

Project-specific conventions for this Next.js 14 App Router build. Antigravity should follow these exactly — do not default to generic Next.js patterns that conflict with what's specified here.

## Tech Stack Recap
- Next.js 14, App Router (not Pages Router)
- TypeScript throughout — no `.js`/`.jsx` files
- Tailwind CSS for all styling — no CSS Modules, no styled-components
- Framer Motion for animation
- Case study content in MDX or structured TypeScript/JSON files (no CMS, no database, no API routes for content)
- Deployed on Vercel

## Folder Structure
```
/app
  /page.tsx                 → Home
  /work
    /page.tsx                → Work index
    /[slug]/page.tsx          → Individual case study page
  /process/page.tsx
  /about/page.tsx
  /contact/page.tsx
  /layout.tsx
  /globals.css
/components
  /ui/                       → Reusable primitives (Button, Card, Link, etc.)
  /sections/                 → Page-specific section components (Hero, ProofStrip, etc.)
  /case-study/                → Case study template components (ProblemBlock, VisualGallery, etc.)
/content
  /case-studies/               → One .md or .mdx file per project (see workflow-new-case-study.md)
/lib
  /case-studies.ts            → Functions to read/parse case study content at build time
/public
  /case-studies/[slug]/        → Image assets per case study, organized by folder
```

## Naming Conventions
- Components: PascalCase (`CaseStudyCard.tsx`)
- Utility/lib files: camelCase (`getCaseStudies.ts`)
- Content files: kebab-case matching the slug (`collins-education.md`)
- CSS/Tailwind: use Tailwind utility classes directly in JSX; avoid custom CSS unless a utility genuinely doesn't exist for the need (then add to `globals.css` sparingly)

## Component Patterns
- Prefer Server Components by default (Next.js 14 App Router default). Only add `'use client'` when the component genuinely needs interactivity (Framer Motion animations, hooks, event handlers).
- Keep components small and single-purpose — a case study page should compose several small section components, not be one giant file.
- Extract repeated UI (buttons, cards, section headers) into `/components/ui` rather than duplicating markup across pages.
- Images: always use `next/image`, never a raw `<img>` tag, for automatic optimization and required for the Lighthouse 90+ target.

## TypeScript Conventions
- Define a shared `CaseStudy` type (in `/lib/case-studies.ts` or a `/types` file) covering frontmatter fields: `title`, `slug`, `category`, `role`, `status`, `stack`, `images`, etc. — matches the frontmatter schema used across all 8 case study content files.
- No `any` types. If content shape is uncertain, define an explicit interface.
- Strict mode enabled in `tsconfig.json`.

## Content Loading
- Case study content is parsed at build time from `/content/case-studies/*.md` (frontmatter + markdown body) — use a standard frontmatter parser (e.g. `gray-matter`) plus an MDX or markdown renderer.
- Do not fetch case study content client-side or via an API route — this is static content, resolved at build time for performance and simplicity.

## Accessibility Requirements (enforced in code, not just design)
- Every `next/image` usage requires a meaningful `alt` — pull from the `alt` field already present in each case study's image frontmatter.
- Semantic HTML: use `<nav>`, `<main>`, `<section>`, `<article>`, proper heading hierarchy (one `<h1>` per page).
- All interactive elements (buttons, links) must be reachable and operable via keyboard.
- Color contrast must meet WCAG AA per the design-system.md rules.

## Performance Requirements (enforced in code)
- Target Lighthouse 90+ mobile — this means: optimized images via `next/image`, no unnecessary client-side JavaScript, minimal third-party scripts (there are none currently — WhatsApp/email are plain links, not embedded widgets).
- No unnecessary re-renders — keep client components scoped tightly to the interactive element, not entire page sections.

## What NOT to do
- No contact form component — contact is `mailto:` and `wa.me` links only, per the PRD. Do not build form state, validation, or submission logic.
- No CMS integration, no database, no auth — this is a fully static portfolio site.
- No dark mode toggle or theme system — single light theme only, per brand direction.
- No unused dependencies — if a library isn't actively used (e.g. a CMS SDK, a form library), don't install it "just in case."