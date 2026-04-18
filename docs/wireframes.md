# Xalvo . wireframes (MVP)

These are structural wireframes (no visuals), aligned to the plan’s premium motion + SEO requirements.

## Home `/{locale}`
- Hero (H1/H2 + CTAs + dot motif + scroll indicator)
- Chapter01 Identity (proof + featured case card)
- Chapter02 Social systems (system demo teaser)
- Chapter03 Tools/plugins (featured product cards)
- Chapter04 Proof/work (selected work grid)
- Chapter05 Start (contact CTA + micro lead form)
- Below-fold SEO layer (minimal typography blocks)
- Footer SEO block

## Services index `/{locale}/services`
- Hero
- Service pillars grid (Brand / Social / Graphic / Web / UI/UX / Plugin dev)
- Process strip
- Proof strip (logos/testimonials)
- Internal links block (2 services + 1 case + 1 plugin + home + contact)

## Service page template `/{locale}/services/[slug]`
- Keyword hero + CTA
- What we do
- Process
- Case studies teaser
- Pricing hint
- FAQ
- Internal links block (required graph)

## Work index `/{locale}/work`
- Filters (Brand / Social / Web / Tools)
- Featured case studies grid
- Work Vault teaser (Phase 2)
- Internal links block

## Case study `/{locale}/work/[slug]`
- Hero + proof strip
- Sticky chapters: Challenge / Strategy / System / Results
- Artifacts gallery + before/after
- Related: 2 cases + 1 service + 1 plugin

## Plugins index `/{locale}/plugins`
- Hero + filters (category, newest, popular)
- Product poster-cover cards
- Trust strip (license/support/payment)
- Internal links block

## Product page `/{locale}/plugins/[slug]`
- Hero (poster cover + CTA)
- Preview-first: Input → UI → Output
- Features
- License + updates
- FAQ
- Related products + custom plugin CTA

## Checkout (login required)
- Cart slide panel
- Step indicator (cart → redirect → processing → unlocked)
- “Processing payment…” state until webhook confirmation

## Account
- `/account/orders`: list, detail states
- `/account/downloads`: entitlement list + reissue link UX

