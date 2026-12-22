# Portfolio Evidence Ledger

Every meaningful claim published on the portfolio, traced to its source.
Audited 2026-07-28 against local clones in `~/dev/` and the GitHub account
`TheRealTradeX` (authenticated `gh` CLI). Counts were measured directly with
`find`, `grep`, and `git log` — not taken from README claims.

Re-audited 2026-08-05 (Phase 10) against the same local repositories:
registered-user count verified and published (see the verification record
below), and the 878-commit note below normalized.

**Velocity Labs update (2026-11-06).** Product claims were re-audited against
the private repositories at these commits: `resolveos` `staging` `5e2d5cb` and
`main` `e09b981`, `rivyx-platform` `main` `de586c9`, `plate` `main` `10fc704`, and
`VF-Client-Dashboard` `main` `ce1d30d`. Experience, skills, and education now
follow `Jefrey_Peralta_Master_Resume.pdf`. Where the resume describes product
status differently, the site follows this ledger.

**Confidence scale:** High = measured directly from files/history · Medium =
stated in Jefrey's own docs and consistent with code · Low = unverifiable.

**Resume source.** `public/resume.pdf` is a document supplied directly by
Jefrey and is never generated. The phone number appears in the PDF only; the
site itself omits it.

## Published claims

| Claim | Project | Evidence | Repository / File | Confidence | Publicly safe | Final wording |
|---|---|---|---|---|---|---|
| Sole engineer, 878 commits over ~7 months | Velocity Platform | `git rev-list --count main` = 878 (merges included; 784 with `--no-merges`); 2 email identities, one person, zero third-party authors; re-measured 2026-08-05 at tip `ce1d30d` | VF-Client-Dashboard | High | Yes | "878 commits on the main branch, merges included" — stated once, in the case study's scale expandable |
| Launched to production 2026-05-04 | Velocity Platform | `ARCHITECTURE.md:8` "Launched: 2026-05-04"; launch-day migration `20260504000003_enable_v3_realtime_publications.sql`; May commit spike (273) | VF-Client-Dashboard | High | Yes | "launched 2026-05-04" |
| 237 API route handlers | Velocity Platform | `find apps/web/app/api -name route.ts \| wc -l` = 237 | VF-Client-Dashboard | High | Yes | "237 API route handlers" |
| 83 PostgreSQL tables | Velocity Platform | Unique `CREATE TABLE` names across 69 active migrations = 83 | VF-Client-Dashboard `supabase/migrations/` | High | Yes | "an 83-table schema" |
| 69 active migrations (+97 archived) | Velocity Platform | File count in `supabase/migrations/` and `_archived/` | VF-Client-Dashboard | High | Yes | "69 active migrations" |
| 120 RLS policies, 82 RLS-enabled tables | Velocity Platform | `grep -c 'CREATE POLICY'` / `ENABLE ROW LEVEL SECURITY` across active migrations | VF-Client-Dashboard | High | Yes | "120 row-level-security policies" |
| ~199k lines TypeScript (~189k hand-written) | Velocity Platform | `wc -l` across workspaces; 10.7k of realtime is generated protobuf typings | VF-Client-Dashboard | High | Yes | "roughly 190,000 hand-written lines of TypeScript" |
| 4-workspace Turborepo monorepo | Velocity Platform | `pnpm-workspace.yaml`: apps/web, services/worker, services/realtime, packages/shared | VF-Client-Dashboard | High | Yes | as stated |
| 65 pages (21 trader + 39 admin) | Velocity Platform | `find apps/web/app -name page.tsx` | VF-Client-Dashboard | High | Yes | "65 pages" |
| 309 React components | Velocity Platform | `find apps/web/components -name '*.tsx'` | VF-Client-Dashboard | High | Yes | "300+ components" |
| Payments: Authorize.Net, Accept.js tokenization, ARB recurring billing | Velocity Platform | `lib/authorizenet/client.ts` (772 LOC), `api/checkout/charge/route.ts` (1,853 LOC), 74 files | VF-Client-Dashboard | High | Yes | "Authorize.Net checkout with client-side tokenization — card data never touches the server" |
| Webhook idempotency ledger | Velocity Platform | `api/volumetrica/webhook/route.ts`: content-hash event ID → unique-index ledger insert → BullMQ enqueue → inline fallback; 281 `idempot*` occurrences in 40 files | VF-Client-Dashboard | High | Yes | as described in case study |
| 8 typed BullMQ queues with Zod payload schemas | Velocity Platform | `packages/shared/src/queue/names.ts` | VF-Client-Dashboard | High | Yes | as stated |
| Two Redis instances (queue + rate limiting) | Velocity Platform | `REDIS_URL` (Railway/BullMQ) + Upstash REST envs; 21 distinct rate limiters in `lib/rate-limit.ts` | VF-Client-Dashboard | High | Yes | "21 distinct rate limiters" |
| Protobuf-over-WSS realtime market-data consumer | Velocity Platform | `services/realtime`: `.proto` sources, generated bindings, connection/dispatch/handlers | VF-Client-Dashboard | High | Yes | as stated |
| dxFeed market data via platform vendor | Velocity Platform | `packages/shared/src/lib/volumetrica/config.ts:22`; also stated in Jefrey's own public README | VF-Client-Dashboard + velocity-funds-platform README | High | Yes (vendor already public in Jefrey's README) | "dxFeed market data through the platform vendor" |
| Provisioning state machine (6 steps) | Velocity Platform | `lib/provisioning/`: orchestrator, state-machine, 6 step files | VF-Client-Dashboard | High | Yes | as stated |
| 9-variant account lifecycle state union | Velocity Platform | `packages/shared/src/lib/accounts/lifecycle-state.ts` | VF-Client-Dashboard | High | Yes | as stated |
| VI suite: Pulse, Sentinel, Debrief; OpenAI; 13 versioned prompts; model router; SSE streaming | Velocity Platform | `lib/ai/` provider/prompts/model-router; `api/ai/chat/stream/route.ts` | VF-Client-Dashboard | High | Yes | as stated (OpenAI, not "AI" generically) |
| Fraud/abuse detection layer | Velocity Platform | `lib/risk/detectors/` — 8 detectors + orchestrator | VF-Client-Dashboard | High | Categories yes, heuristics no | "a fraud and abuse detection layer" (heuristics deliberately not described) |
| Payout eligibility engine, cent-precision frozen amounts | Velocity Platform | `lib/payouts/` (13 files); `amounts.ts` freezes `*_cents` + `reward_split_bps` at creation | VF-Client-Dashboard | High | Yes (thresholds withheld) | as stated without business numbers |
| Email: Resend, 29 React Email templates, outbox/suppressions, signature-verified webhook | Velocity Platform | `emails/` templates; email tables in migrations; `api/webhooks/resend/route.ts` + test | VF-Client-Dashboard | High | Yes | as stated |
| KYC tax-ID encryption AES-256-GCM with versioned keys | Velocity Platform | `lib/kyc/tax-id-crypto.ts` | VF-Client-Dashboard | High | Yes (pattern only) | as stated |
| 10 Vercel cron jobs + worker-scheduled crons with allowlist | Velocity Platform | `apps/web/vercel.json`; `services/worker/src/scheduled.ts`; `CRON_ENDPOINT_ALLOWLIST` z.enum | VF-Client-Dashboard | High | Yes | as stated |
| 74 test files, pure decision-function focus, no framework | Velocity Platform | count of `tests/` + colocated `.test.ts`; `node:assert/strict` via tsx | VF-Client-Dashboard | High | Yes | stated honestly incl. "no test framework, no CI" |
| Sentry across 3 services with correlation IDs | Velocity Platform | `@sentry/nextjs` + `@sentry/node`; AsyncLocalStorage correlation tagger | VF-Client-Dashboard | High | Yes | as stated |
| 1,576-line architecture doc, 13 runbooks, 47 forensics scripts | Velocity Platform | `ARCHITECTURE.md`, `Docs/Runbooks/`, `scripts/forensics/` | VF-Client-Dashboard | High | Yes | as stated |
| Launch-day realtime incident + fix | Velocity Platform | `ARCHITECTURE.md:477` + migration `20260504000003` | VF-Client-Dashboard | High | Yes | described in case study "What failed" |
| Chapter Two transition (prop-firm wind-down → trader OS direction) | Velocity Platform | `lib/transition/chapter-two.ts`; final commits disable new purchases | VF-Client-Dashboard | High | Yes | "the evaluation business was deliberately wound down in July 2026 as the product pivots" |
| app.velocityfunds.io production deployment | Velocity Platform | 64 URL references in code; ARCHITECTURE.md launch record | VF-Client-Dashboard | High | Yes | as stated |
| Independent Velocity Labs product, recovery CRM | ResolveOS | Repository and product docs | `resolveos` (private) | High | Yes | case study |
| In production: Accounts, Workspace, notes, worklists, opportunities, payment logging, dashboard, CSV import | ResolveOS | Routes and migrations on `main` `e09b981` | `resolveos` | High | Yes | "In production" row |
| Works on staging: Home, Work Queue, portfolio scopes, capabilities, Reports overview, global search | ResolveOS | Routes and CRM migrations on `staging` `5e2d5cb` | `resolveos` | High | Yes | "Works on staging" row |
| Staging demo: Command Center, Offer Desk, approvals, client rules, Client Portal, settlement, simulated ledger, analytics | ResolveOS | Demo schema and domain adapter on `staging` | `resolveos` | High | Yes | "Staging demo" row, and labeled in captions |
| Demo adapter excluded from production builds, checked by a bundle scan in CI | ResolveOS | `scripts/ci/bundle-scan.mjs`; `NEXT_PUBLIC_RESOLVEOS_ENVIRONMENT` build literal; `.github/workflows/ci.yml` | `resolveos` | High | Yes | as stated |
| AI: deterministic Ask and Account briefs on staging; gated model layer never run live | ResolveOS | `src/lib/ai/ask.js`, `accountBrief.js`; `store: false`; strict JSON schema; no recorded live call | `resolveos` | High | Yes | "AI capabilities are in development" |
| Writes through named commands with expected versions and atomic audit events; RLS is read-only | ResolveOS | CRM migrations: public invoker wrappers, private definer functions, event log | `resolveos` | High | Yes | as stated |
| 15 CRM tables, 26 write commands, 20 reads | ResolveOS | Counted from CRM migrations at `5e2d5cb` | `resolveos` | High | Yes | as stated |
| 681 unit tests in CI | ResolveOS | CI run for `5e2d5cb`, 681 of 681 passing | `resolveos` | High | Yes | as stated |
| 32 header aliases onto 13 fields | ResolveOS | Header map at `5e2d5cb` | `resolveos` | High | Yes | as stated |
| Queue refresh behavior: visible only, backoff, drafts preserved | ResolveOS | `tests/workspace-layout.browser.mjs` freshness assertions | `resolveos` | High | Yes | as stated |
| White-label trader portal and firm console, one isolated stack per firm, no tenant column | RIVYX | `ARCHITECTURE.md` section 1; 0 occurrences of `tenant_id` in migrations | `rivyx-platform` (private) | High | Yes | as stated |
| Trading interfaces stay outside the platform | RIVYX | `ARCHITECTURE.md` section 1 | `rivyx-platform` | High | Yes | as stated |
| Read-back confirmation for provisioning | RIVYX | `ARCHITECTURE.md` section 5.2 | `rivyx-platform` | High | Yes | as stated |
| Deterministic usage metering with a SHA-256 of ordered detail | RIVYX | `docs/DECISIONS.md`; metering migration | `rivyx-platform` | High | Yes | as stated |
| CI gates with must-fail fixtures, rebuild from zero, generated-types drift check | RIVYX | `.github/workflows/ci.yml`; `ARCHITECTURE.md` | `rivyx-platform` | High | Yes | as stated |
| Ported code records its origin | RIVYX | `Ported-From` commit trailers; `docs/ORIGIN.md` | `rivyx-platform` | High | Yes | as stated |
| 11 workspaces, 19 tables, 29 policies, 433 tests in 55 files | RIVYX | Counted at `de586c9` | `rivyx-platform` | High | Yes | as stated |
| No customers; payments fake; payout rail stubbed; risk read-only; AI modules planned; live connector partial | RIVYX | `docs/PHASE.md`; `ARCHITECTURE.md`; module configuration | `rivyx-platform` | High | Yes | "Current state" |
| iOS meal planner, local-first, no accounts or backend | PLATE | `README.md` | `plate` (private) | High | Yes | as stated |
| Deterministic planner; hard constraints as filters, preferences as weighted scores | PLATE | `README.md`; `docs/planner.md` | `plate` | High | Yes | as stated |
| Allergens derived from ingredients; decoder rejects declared values | PLATE | `docs/content.md` | `plate` | High | Yes | as stated |
| Food value and estimated basket as separate numbers | PLATE | `docs/pricing.md` | `plate` | High | Yes | as stated |
| One stored inventory number, the rest derived | PLATE | `docs/inventory.md` | `plate` | High | Yes | as stated |
| 22 screens, 30 recipes, 80 ingredients, 10 migrations | PLATE | Counted at `10fc704` | `plate` | High | Yes | as stated |
| Not released; Expo Go; native testing ahead; Discover and artwork are placeholders | PLATE | `README.md`; no bundle ID, EAS, or TestFlight configuration | `plate` | High | Yes | "Current state" |
| www.velocityfunds.io remains online with the launch-era offer | velocityfunds.io site | HTTP 200 on 2026-11-05; `/checkout` returns 404 | live check | High | Yes | "still showing the launch-era offer" |
| Marketing site: 60 commits, 100% Jefrey, 10,797 LOC, 85 files | velocityfunds.io site | `git log`, `wc -l` | velocityfunds.io-V2 | High | Yes | as stated |
| GSAP + ScrollTrigger + lazy three.js five-act homepage | velocityfunds.io site | package.json; Act components; `ssr:false` dynamic imports | velocityfunds.io-V2 | High | Yes | as stated |
| Server-side lead API → platform CRM with service token | velocityfunds.io site | `src/app/api/lead/route.ts` (267 LOC) → `/api/marketing/lead`; receiving end verified in VF-Client-Dashboard | both repos | High | Yes | as stated |
| Consent-gated pixel framework | velocityfunds.io site | `src/lib/pixels/` + CookiePreferences/CookieToast | velocityfunds.io-V2 | High | Yes | as stated |
| Perf: demo video 76 MB → 4 MB, deferred third-party scripts | velocityfunds.io site | commit `perf: shrink VIL demo 76MB->4MB, lazy-load video, defer Trustpilot` | velocityfunds.io-V2 | High | Yes | as stated |
| Hand-written CSP on live site | velocityfunds.io site | live response headers match `next.config.ts` | velocityfunds.io-V2 | High | Yes | as stated |
| VELOBOT: Discord gateway + FastAPI webhook receiver on one asyncio loop | VELOBOT | `ARCHITECTURE.md` + `web/server.py`, `bot.py`; 2,547 LOC, 21 commits, 100% Jefrey; Railway config | VELOBOT | High | Yes | as stated, framed as community ops automation |
| Waitlist edge API: Turnstile, IP-hash rate limiting, dedupe, UTM attribution | Velocity waitlist | `functions/api/waitlist.js` (239 LOC), `d1/waitlist.sql` (16-col schema) | waitlist_velocityfunds | High | Yes | as stated |
| 86 registered platform users during the operating period | Velocity Platform | Admin Users screen census capture, 2026-08-04 22:40 ET; see the verification record below | VF-Client-Dashboard + production admin console | High | Yes | "86 registered platform users" / at-a-glance "Registered users: 86 during the operating period" |
| Experience, skills, education | — | `Jefrey_Peralta_Master_Resume.pdf`, supplied 2026-11-06 | resume PDF | Medium-High | Yes | Titles and dates as on the resume |
| Salesforce CRM work at Leverage Companies | Experience | resume v4 + older html-resume | resume | Medium | Yes | qualitative only |
| Contact: email, LinkedIn, location | — | user account email; html-resume Contact page; resume draft | html-resume `public/Contact me.html` | High | Yes (phone deliberately omitted) | as stated |

## Claims deliberately withheld

| Candidate claim | Reason withheld |
|---|---|
| "$50K to $500K" monthly revenue growth at Leverage Companies | Absent from the master resume, so no longer published. |
| Nova Resolutions Group flip and wholesale volumes | On the master resume with no supporting evidence. Held back pending confirmation. |
| "AI-native", "private beta", "running privately" | On the resume, but the repositories do not support them. See the product rows above. |
| Trading vendor names and protocol detail for RIVYX | No consent to name the vendor, and its guide is confidential. |
| RIVYX pricing, PLATE retailer prices, ResolveOS production counts and security findings | Commercially sensitive or unreviewed. Never published. |
| Stripe integration | Dead code/legacy tables only; no dependency. Never claim. |
| Rise / payout-provider integration | No integration in code — payouts are a manual disbursement workflow with ops batch exports. Described as such. |
| Other payment processors | Processing code is Authorize.Net. Only Authorize.Net is claimed. |
| CI / GitHub Actions on the platform | No `.github/` directory exists in VF-Client-Dashboard. Listed as an honest gap instead. |
| Anthropic/Claude API usage in the platform | Zero usage in code; AI provider is OpenAI. |
| Other trading-platform integrations on Velocity | None exist. The platform has a single vendor. |
| Affiliate commission percentages, payout thresholds/caps, drawdown thresholds, fraud-detection heuristics | Real but commercially sensitive / adversarially useful. Patterns described, numbers withheld. |
| Customer names, account IDs, vendor contract terms | PII or confidential. Never published. |
| Velocity-CRM as a built system | 195/205 commits belong to the public `arhamkhnz/next-shadcn-admin-dashboard` template author; Jefrey's layer is a 3-day UI prototype on top. Excluded. |
| worldmonitor | Pure fork, 0 commits by Jefrey. Excluded. |
| moment.ai | Spec + empty scaffold (44 LOC of TS). Excluded. |
| html-portfolio / html-resume as projects | App Brewery bootcamp coursework (contains instructor solution files). Excluded from portfolio; kept on GitHub as learning history. |
| Revenue, MRR, transaction totals, payout dollar totals, conversion or engagement metrics | No verifiable source suitable for publication. Omitted. (The registered-user count is no longer withheld — see the verification record below.) |

## Verification record: registered Velocity users

**Verified fact.** 86 registered platform users, verified 2026-08-04 at
22:40 ET (America/New_York) from the production admin console's Users
screen ("Total Users: 86"), captured by the platform owner while the
production database was temporarily restored. Supporting stat cards on the
same capture: 1 admin account.

- **Method.** The admin Users page
  (`apps/web/app/(admin)/admin/users/page.tsx`) computes Total Users as a
  Supabase `count: "exact"` query on `public.profiles` with no filters —
  equivalent to `SELECT count(*) FROM public.profiles`. Reading the
  rendered stat is therefore reading that query's result.
- **Source counted.** `public.profiles`: exactly one row per authenticated
  account in `auth.users`, guaranteed by the `on_auth_user_created`
  trigger (migration `20260505000002_handle_new_user_trigger.sql`).
- **What qualifies as a registered user.** Any account created through
  checkout signup, email/password signup, Google OAuth, or admin
  provisioning. Registration only — not payment, activity, or funding.
- **Admin/internal accounts.** Included. The capture shows exactly 1
  admin account (the owner's); the other 85 registrants are external.
- **Test accounts.** No test-account exclusion was applied; none are
  identified in the June census documentation, and the count is published
  as the raw registry total.
- **Deleted accounts.** Excluded by construction: the schema has no
  soft-delete on `profiles`; deletion is a hard cascade from
  `auth.users`, so deleted accounts are not in the count.
- **Duplicates.** Auth enforces unique emails and `profiles` is keyed 1:1
  to auth accounts, so no duplicate accounts exist per email. The same
  person registering under two emails cannot be excluded.
- **Cross-check.** The committed census artifact
  `recon-census-prod-2026-06-12T15-06-02-461Z.json`
  (VF-Client-Dashboard `Docs/Audits/`) measured 68 profiles on
  2026-06-12; growth to 86 by August is consistent with June–July signups
  followed by the wind-down.
- **Direct SQL re-verification attempted 2026-08-05** and blocked: the
  Supabase production project exists but is paused (project listed by
  `supabase projects list`; API DNS non-existent; pooler reports tenant
  not found). The paused database is frozen at this final count.

**Interpretation.** Registrations effectively ended with the July 2026
wind-down and the database is paused, so 86 is stable and final.

**Withheld.** Paying-customer, active-trader, funded-trader, purchaser,
and evaluation-customer counts remain unpublished: they are separately
definable and were not separately verified.

**Historical claim.** "120+ users" (GitHub profile) and "more than 900
commits" era claims predate this verification and are not supported;
the GitHub profile correction remains a manual follow-up.

**Current status.** Published as "86 registered platform users" in the
Velocity case study (at-a-glance fact and outcome section), always framed
as registrations during the operating period, never as customers.

## Sensitive sources (never quote or screenshot)

Forensics scripts and audit notes that reference real customers, production
accounts, vendor contacts, or contract terms; commercial terms such as
affiliate tiers, payout caps, floors, cooldowns, and fees; and abuse-detection
heuristics. These stay in private repositories, and this public ledger
describes them only by category.
