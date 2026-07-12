---
trigger: always_on
---

# Workflow: Adding or Updating a Case Study

Step-by-step process for adding a new case study or updating an existing one. Follow this exactly so content stays consistent with the rest of the site.

## Adding a New Case Study

### 1. Create the image folder
```
/public/case-studies/[new-slug]/
```
Add all screenshots/assets here first. Use descriptive filenames (`landing-page.png`, `dashboard-overview.png`) — not generic names like `image1.png`.

### 2. Create the content file
```
/content/case-studies/[new-slug].md
```
Follow `case-study-template.md` exactly — all required frontmatter fields, all 6 body sections in order.

### 3. Fill in the frontmatter `images` array
Reference every image added in step 1, with accurate `alt` text and a short `caption` for each. Do not skip `alt` text — it's required for accessibility compliance.

### 4. Write the body content
Follow `content-voice.md` for tone. Follow `case-study-template.md` for structure. Be accurate about role and status — see the "What breaks the template" section for what to avoid.

### 5. Add to the locked case study list
If this is a genuinely new addition to the final 6 (not a replacement), update the list in `AGENTS.md` under "Final 6 Case Studies" and confirm with Mietimi Cynthia before treating it as permanent — the list is locked and shouldn't silently grow or shrink.

### 6. Verify routing
Confirm `/app/work/[slug]/page.tsx` correctly resolves the new slug via the dynamic route — no manual route needs to be added since this is handled by the `[slug]` dynamic segment reading from `/content/case-studies/`.

### 7. Check the Work index
Confirm the new case study appears correctly in `/app/work/page.tsx` — card image, title, category, and role should all pull automatically from frontmatter if the index page is built correctly. If it doesn't appear, check the content-loading logic in `/lib/case-studies.ts` before touching the index page itself.

### 8. Pre-publish checklist
- [ ] All 6 required sections present, in order
- [ ] All images have `alt` text and captions
- [ ] Role and status are accurate, not inflated
- [ ] Copy passes the `content-voice.md` review checklist
- [ ] No mention of biochemistry, non-design background, or social media management
- [ ] Live URL added if applicable

## Updating an Existing Case Study
1. Locate the file in `/content/case-studies/[slug].md`
2. Make edits directly in the markdown — do not recreate the file from scratch unless restructuring significantly
3. If adding new images, add them to the existing `/public/case-studies/[slug]/` folder and update the `images` frontmatter array to match
4. Re-run the pre-publish checklist above before considering the update final

## Removing a Case Study
Only do this on explicit instruction, since the 8 are locked. If removed:
1. Delete `/content/case-studies/[slug].md`
2. Delete `/public/case-studies/[slug]/` folder
3. Update the "Final 6 Case Studies" list in `AGENTS.md`
4. Confirm the Work index no longer references it and no internal links are broken