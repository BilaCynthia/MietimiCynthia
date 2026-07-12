---
trigger: always_on
---

# Design System Rules

Authoritative reference for every design token, spacing rule, and component pattern used on this site. If AGENTS.md and this file ever conflict, this file wins for exact values.

## Colors

| Token | Value | Usage |
|---|---|---|
| `background` | `#FAFAF8` | Primary background, every page |
| `background-alt` | `#FCFCFB` | Optional alternate background for subtle section separation |
| `accent` | `#3730E0` | CTAs, links, hover states, active states, small accent markers ONLY |
| `text-primary` | `#1A1A1A` | Headlines, body copy |
| `text-secondary` | `#6B6B6B` | Captions, metadata, timestamps, labels |
| `border` | `#E8E8E6` | Dividers, card borders, input borders |

### Accent color rule (strict)
The accent color (`#3730E0`) may appear at most 1–2 times per screen as a fill (e.g. one primary button). Beyond that, use it only for text links, icon strokes, or thin active-state indicators. Never use it as a large background block, section background, or decorative shape. If a screen has more than two solid accent-colored elements, that's a violation of the system — flag it and reduce.

### Contrast requirements
- `text-primary` on `background`: must pass WCAG AA (already compliant at these values)
- White text on `accent`: must pass WCAG AA for button labels — verify before shipping any button variant
- `text-secondary` on `background`: acceptable for non-critical text only (captions, metadata) — never for primary body copy or CTAs

## Typography

- **Font family:** Bricolage Grotesk for headlines, Inter for body copy — both loaded via `next/font/google`, no custom font files needed.
- **No serif fonts anywhere on this site.** This is a hard rule — the minimal, technical positioning depends on it.
- **Headline weights:** 600–700, with clear size jumps between H1/H2/H3 (avoid weak hierarchy where headings look too similar in size)
- **Body weight:** 400, line-height 1.6–1.7 for comfortable long-form reading (case study copy will run long)
- **Type scale (suggested, adjust in-browser as needed):**
  - H1: 48–64px desktop / 32–40px mobile
  - H2: 32–40px desktop / 24–28px mobile
  - H3: 20–24px
  - Body: 16–18px
  - Caption/meta: 13–14px

## Spacing

- Use a consistent spacing scale (4px or 8px base unit — pick one and apply it everywhere via Tailwind's default scale, don't invent arbitrary values)
- Section vertical padding: generous — minimum 80–120px between major page sections on desktop, 48–64px on mobile
- Never let content touch viewport edges — maintain consistent horizontal padding/margin at every breakpoint

## Layout

- Mobile-first: design and build for mobile viewport first, then scale up
- Max content width: constrain body text and case study content to a readable measure (~680–760px) even on wide desktop screens; full-width is fine for hero sections and image galleries
- Grid: use a simple, consistent grid (12-column or CSS Grid with defined breakpoints) — don't mix layout systems across pages

## Components

### Buttons
- Primary: accent background (`#3730E0`), white text, used once per screen for the single most important action
- Secondary: outline or ghost style, `text-primary` or `accent` text, no fill
- Never more than one primary (filled) button visible at once in a given viewport

### Cards (case study index, etc.)
- Background: `background` or white, with `border` token for the outline — no heavy drop shadows, keep it flat and clean
- Consistent padding and corner radius across all card instances

### Links
- Accent color, underline on hover (or always-visible underline — pick one pattern and use it everywhere)

### Contact CTAs (WhatsApp / Email)
- Treat as primary buttons wherever they appear (Home, Contact page)
- Use recognizable icons (WhatsApp logo, mail icon) alongside text labels — don't rely on icon alone

## Motion

- Framer Motion for scroll reveals and page transitions
- Standard reveal: fade + slight upward translate (8–16px) on scroll into view, 300–500ms ease-out
- Page transitions: simple fade or slide, under 400ms — never longer
- No looping/ambient animation anywhere
- Respect `prefers-reduced-motion` — disable non-essential motion for users who have it set

## What NOT to do
- No gradients as a primary design element (a subtle one on a hero image overlay is fine; gradients as backgrounds/buttons are not)
- No drop shadows heavier than a subtle 1–2px elevation cue
- No more than one accent color in the entire palette — resist the urge to add a secondary/tertiary brand color
- No stock photography anywhere
- No decorative icons without functional purpose