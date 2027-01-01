# Mahir Alam — Automation: Products & Services

> Brand separation (2027-01-01): site copy is the automation business (Mahir Alam) only. `tohanomaly.pages.dev` / repo / email below are infrastructure, not branding. No Tohanomaly entertainment/channel references in site copy.

Professional storefront + services site for n8n automation products
(Instant Lead Alerts, AI Content Pipeline, FAQ Bot) and done-for-you
setup services. Built to convert: problem → outcome → proof → pricing → FAQ → CTA.
No fake reviews, no fake checkout, no "demo" language in the showcase.

## Stack
- Next.js (App Router, static export) + React + TypeScript
- Tailwind CSS v4 + shadcn-style components (`components/ui`)
- Bun for install / dev / test / build
- Cloudflare Pages (project `tohanomaly`, https://tohanomaly.pages.dev/)

## Commands
```bash
bun install
bun run dev        # local dev
bun run typecheck  # tsc --noEmit
bun run lint       # eslint
bun test           # unit tests (content integrity)
bun run build      # static export -> out/
bun run check      # typecheck + lint + test + build
```

## Structure
- `app/` routes: `/` home, `/products` store, `/services` done-for-you
- `lib/products.ts` single source of truth for product data/pricing
- `components/sections/` page sections, `components/ui/` primitives
- `docs/PRD.md` plan, `docs/screenshots/` visual checks

## Deploy
Static export uploaded to Cloudflare Pages via connector API
(see `../DEPLOY.md`). Redeploy after `bun run check` passes and
screenshots are reviewed.

## GitHub
Local git history with conventional commits. Remote push pending:
Jannati must authenticate GitHub for tohanomaly@gmail.com
(`gh auth login`) — no passwords in chat. Then:
`gh repo create tohanomaly-site --private --source=. --push`

## GitHub + Cloudflare Git integration (pending Jannati auth, ~2 min)
GitHub account creation for tohanomaly@gmail.com needs email verification
code + CAPTCHA + password set by Jannati personally (never in chat).
Then either:
1. `gh auth login` on this machine, then
   `gh repo create tohanomaly-site --private --source=. --push`, or
2. Create empty repo `tohanomaly-site` on github.com and push:
   `git remote add origin https://github.com/<username>/tohanomaly-site.git && git push -u origin main`
Then connect in Cloudflare dashboard: Workers & Pages → tohanomaly →
Settings → Builds & deployments → Connect to Git → select repo.
Build command: `bun run build` · Output directory: `out` · Root: `/`
After that, every push to `main` deploys automatically; CI runs
typecheck/lint/tests/build on every push and PR.
Until then the site stays live via direct-upload deployment.
