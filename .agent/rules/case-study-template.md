---
trigger: always_on
---

# Case Study Template Rules

Every case study on this site — all 6, and any added later — must follow this exact structure. Consistency here is what lets a visitor compare projects quickly; deviating from the template undermines that.

## Required Frontmatter Fields
```yaml
---
title: "Project Name"
slug: "project-slug"
category: "Industry / Product Type"
role: "Design" | "Design + Build"
status: "Live and shipped" | "Figma design only" | "Solo design project, Figma prototype shipped" | etc. — be specific and accurate
stack: ["Tech", "Used", "If Any"]   # empty array if design-only
images:
  - src: "/case-studies/[slug]/[filename].png"
    alt: "Descriptive, specific alt text — required for accessibility"
    caption: "Short caption shown under the image"
  # repeat for each image
---
```

Optional fields as relevant per project: `live_url`, `design_system` (font/color system used), `persona` (if the project was built around a named user persona).

## Required Body Sections (in this order)

### 1. Problem
What was actually broken, missing, or painful for the user/business. Grounded and specific — not a generic industry problem statement. If there's a real persona or user quote, use it here.

### 2. Process
The actual design thinking: key decisions made, why they were made, tradeoffs considered. This is the section that should be longest and most specific — it's where the "research-first, methodical" positioning gets proven, not just claimed. Use sub-bullets or bolded decision headers for scannability on longer processes.

### 3. Role
One or two sentences, stated plainly: design only, or design + build, and any relevant collaboration context (e.g. "built live in collaboration with a developer," "solo project," "capstone for [program]"). Never inflate this — accuracy here builds more credibility than scope.

### 4. Outcome
What actually shipped or was validated. If live, link it. If a prototype, say so. If there's real client feedback, quote it directly. It's fine for this section to be short if the honest answer is short — don't pad it.

### 5. Visuals
A one-line list of what images are included and what they show — this doubles as the caption context for the image gallery. Actual images are pulled from the `images` frontmatter array, not hardcoded in the body.

### 6. Stack
Explicit tech stack list if design + build, or a plain "Design only — no build stack for this project" if design-only. Never leave this ambiguous.

## Formatting Rules
- Use `##` for each of the 6 section headers exactly as named above (Problem, Process, Role, Outcome, Visuals, Stack) — this allows the case study page template to reliably parse and style each section consistently.
- Bold key decision points within Process for scannability, but don't overuse bold — reserve it for genuine emphasis.
- Keep paragraphs short (3–5 sentences max) — this is web content, not a printed report.

## What Breaks the Template (avoid)
- Skipping a section because there's not much to say — write the honest short version instead (e.g. Outcome can be one sentence: "Figma prototype only, not user-tested.")
- Adding extra sections not in this list (e.g. a "Reflections" or "What I'd do differently" section) — if this becomes a pattern you want, it needs to be added to the template here first so all 8 case studies get it, not just one.
- Reordering sections — Problem always comes first, Stack always comes last.