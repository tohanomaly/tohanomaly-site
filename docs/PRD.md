# PRD — Site rebuild v2 (2026-12-31)

## Problem
v1 static HTML read as unprofessional: "demo" in showcase, weak copy,
no proof structure, no pricing clarity. Jannati rejected it.

## Goal
A convincing, professional site that sells 3 n8n workflow products
($19–29, bundle $49) and done-for-you setup services ($35/$79/$149),
honestly, with zero reviews to lean on.

## Audience
Small service businesses (clinics, real estate, restaurants, agencies)
and DIY n8n users. Non-technical owners first.

## Pages
1. `/` — hero (outcome), pain points, products, how it works,
   proof (73 automated tests, verified logic, honest limits),
   services teaser, FAQ, CTA (waitlist email — checkout not live yet).
2. `/products` — full product cards, bundle anchor, what's included,
   requirements, FAQ, license/refund notes.
3. `/services` — done-for-you packages, process, requirements, FAQ.

## Non-goals
No fake checkout, testimonials, scarcity, or income claims.
No CMS, no backend, no paid services.

## Quality bar
- Typecheck + lint + unit tests + build green before deploy.
- Desktop + mobile screenshots reviewed; fix overflow/contrast.
- Accessible: semantic HTML, focus states, contrast, alt text.
- Fast: static export, system fonts, inline SVG diagrams.

## Tasks
- [x] Research buyer sites (../SITE-RESEARCH.md)
- [x] Scaffold Next.js + TS + Tailwind + shadcn-style UI
- [x] Build sections + copy (no "demo" wording)
- [x] Tests + link/content checks
- [x] Screenshots desktop/mobile, iterate
- [x] Deploy Cloudflare Pages, curl-verify
- [ ] GitHub remote (blocked on Jannati `gh auth login`)
