---
trigger: always_on
---

# Workflow: Deploying to Vercel

Steps and checklist for deploying this site, whether it's the first deploy or a routine update.

## Prerequisites
- Repository connected to Vercel (GitHub/GitLab/Bitbucket integration)
- No environment variables required for MVP — this is a fully static site with no CMS, database, or auth. If that changes later, document required env vars here.

## Pre-Deploy Checklist
Run through this before every deploy, not just the first one.

### Content accuracy
- [ ] All case study content follows `case-study-template.md` structure
- [ ] No `[ADD: ...]` placeholder text remains anywhere in published content
- [ ] Contact links (`mailto:` and `wa.me`) point to the correct, current email and WhatsApp number
- [ ] All live project URLs (e.g. Collins Education) are correct and working

### Accessibility
- [ ] Every image has meaningful `alt` text
- [ ] Heading hierarchy is correct on every page (one `<h1>`, logical nesting after)
- [ ] Color contrast checked against `design-system.md` requirements, especially white text on the accent color

### Performance
- [ ] Run Lighthouse locally or via Vercel's preview deployment — target 90+ mobile score
- [ ] All images optimized via `next/image`, no unoptimized large image files in `/public`
- [ ] No unused dependencies in `package.json`

### SEO
- [ ] Meta title and description present on every page, written per `content-voice.md`
- [ ] OG image configured per case study (or a consistent site-wide OG image at minimum for v1)
- [ ] `sitemap.xml` and `robots.txt` present and correct

### Cross-device check
- [ ] Test on an actual mobile device, not just browser dev tools resize — check tap target sizes on contact CTAs especially
- [ ] Test the Work index and at least 2–3 case study pages on both mobile and desktop before every deploy

## Deploy Steps
1. Push changes to the connected branch (main/production branch, per repo setup)
2. Vercel auto-builds and generates a preview deployment
3. Review the preview deployment against the checklist above
4. Promote to production once checklist passes
5. Spot-check the live production URL after promotion — confirm contact links and case study images load correctly in production (not just preview)

## Rollback
If something breaks in production, use Vercel's instant rollback to the previous deployment from the Vercel dashboard — do not attempt to hotfix directly against production without a preview check first.

## Post-Deploy
- Note the deploy in whatever changelog/tracking method is being used (even a simple dated note is enough for a portfolio site — no formal release process needed)
- If a new case study was added, confirm it's indexed correctly for search engines over the following days (Google Search Console, if set up)