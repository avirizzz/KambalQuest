# Kambal Quest: project state

Single source of truth for this repo. Read this file first in every session. Update it after every edit that changes goals, stack, structure or status. Do not reload old chat transcripts; if something is missing here, ask the user or read the code.

Last updated: 2026-12-18 (home screen verified).

## 1. Goals

Entry for the WeMakeDevs x AWS "Winter Hacks" hackathon (Dec 17 to Dec 20, 2026, deadline midnight IST). Event page: https://www.wemakedevs.org/aws/winter

Event rules that matter: Indian university students 18+, teams of 1 to 4 (we are solo). Build only after the clock starts. AWS must be used and visible in the demo video. Submission: public repo, a writeup listing AI tools used, and a YouTube demo video under 3 minutes. Prizes are AWS credits; the top 10 get a fast-track Amazon interview.

Project: **Kambal Quest**, a "Pokemon Go for blankets" cold-wave drive for Delhi NCR. It finds where winter exposure hurts most, plans who should carry which blankets and jackets where, and turns the delivery into quests for volunteers.

Product goals:
- Technically deeper than the event's six "too simple" ideas, with real computation visible "under the hood".
- Specific to winter and India, genuinely helpful, fun and Gen Z in presentation.
- Built on AWS and Amplify, using tools Amazon uses in real operations.

Constraints from the user:
- No IoT hardware and no AWS IoT Core.
- No points currency for now. Kept: role unlocks, an impact counter, and real-world credit as a proposal only.
- The kite idea and the shaadi seating idea are dropped.
- Code style: short code, human variable names, only necessary short comments, many small files, use libraries where they fit.
- Mobile first, responsive on phones and tablets, with a separate layout for desktop and phone.
- Design language: ethereal with light neobrutalism and minimalism.

## 2. Product design

Real data: live weather and air quality from Open-Meteo (no key needed). Seeded data: shelters, volunteers, stock and about 40 hand-picked rough-sleeper spots in Delhi (disclose this in the demo).

Core maths:
- Wind chill: `WCI = 13.12 + 0.6215T - 11.37 V^0.16 + 0.3965 T V^0.16`.
- Need per H3 res-8 hex: `need = pop_exposed * (wind_chill_deficit * 0.5 + aqi_penalty * 0.2 + fog * 0.1 + unmet_reports_decay * 0.2)`.
- Stock allocation: linear program (scipy `linprog`, HiGHS) with shadow prices.
- Volunteer routing: CVRP with OR-Tools, distances from Amazon Location `CalculateRouteMatrix` (haversine fallback), in a container-image Lambda.
- Quests complete by GPS proximity (haversine within about 75 m).
- Per-spot presence model for people who may have left: `p_present = alpha / (alpha + beta)` (Beta posterior).
- Optional: Rekognition person count and blur check; Jacket Swap matching with Bedrock vision and `linear_sum_assignment`.

User types (Cognito groups): Spotter, Volunteer, Donor, Coordinator, Seeker (a needy person who has a phone).

Pipeline: EventBridge Scheduler to Step Functions (fetch, need, LP, CVRP, quests, notify), with a "Run tonight" button. Live re-plan: DynamoDB Stream to Step Functions. Alerts: AppSync subscriptions and Web Push. Sharing: native share sheet to WhatsApp (no bot), public alert page at `/q/<shareToken>`.

Agents (proposal): an intake/outcome parser first, a coordinator copilot (Strands on Bedrock) later. Solvers stay deterministic.

"Under the hood" panel: heatmap, Step Functions graph, solver runtime, shadow prices, agent trace.

Cut order if time runs short: Rekognition verify, Jacket Swap, agents, CVRP to greedy, game polish. Never cut: need score, LP, pipeline, under-the-hood panel. Bedrock features must degrade gracefully.

## 3. Tech stack

Frontend:
- Next.js 16.5.3 App Router (breaking changes versus older versions; read `node_modules/next/dist/docs/` before using an API). `next.config.ts` enables `cacheComponents` and `partialPrefetching`.
- React 19.3.1, TypeScript, Tailwind CSS 4.3.3 (CSS-first config in `app/globals.css`).
- Libraries: `motion`, `lucide-react` (v1 names, e.g. `House`), `clsx`, `swr`, `h3-js`, `maplibre-gl`, `aws-amplify`, `@aws-amplify/ui-react`.
- Fonts via `next/font/google`: Bricolage Grotesque (display), DM Sans (body), JetBrains Mono (mono).
- Map: Amazon Location Service Maps v2 in `ap-south-1`, style `Standard`, browser API key restricted by referer.

Backend (planned): Amplify Gen 2 (auth, data), Lambda (Python container for solver), Step Functions, EventBridge Scheduler, DynamoDB streams, AppSync, Bedrock (blocked, see open items), Rekognition, Web Push with VAPID.

Python: `solver/` with a 3.12 venv (scipy, OR-Tools).

Tooling: AWS CLI profile `kambal` (region `ap-south-1`), Colima plus Docker for container builds, Agent Toolkit for AWS (`aws-mcp`) installed; AWS rules live in `AGENTS.md`.

Secrets: all in `.env` (gitignored), names listed in `.env.example`. Never put key values in docs, chat or commits.

## 4. Design system

Palette (tokens in `app/globals.css`): mist `#f8f4ee` (background), haze `#ece5da`, ink `#1f2530` (text and borders), slate `#5b6573` (muted text), amber `#f2994a` (primary accent), sage `#a9bfa9`, moss `#5f8f6b` (live/ok), sky `#c5d5e0`, rose `#eab3a3`, flame `#e0673f` (high need).

Utilities: `edge` (1.5px ink border), `pop` (small 3px offset shadow), `press` (hover/active motion), `glass` (frosted white card), `no-bar` (hide scrollbar).

Backgrounds in `public/images/` (Pexels, free license): `hero-fog.jpg` (landing hero), `sunrise.jpg` (landing CTA), `avenue.jpg` (app background).

Layout rule: phone gets a bottom tab bar with a centre Report button; desktop (`lg`) gets a left sidebar and a multi-pane dashboard.

## 5. Repo layout

- `app/`: routes. `layout.tsx`, `globals.css`, `page.tsx` (landing), `home/` (layout and page; phone and desktop variants swap with `lg:`).
- `components/ui/`: Backdrop, Heading, LinkButton, Logo, Reveal.
- `components/landing/`: Nav, Hero, Steps, RoleCards, Hood, Cta, Footer.
- `components/live/`: ConditionsCard (live weather card).
- `components/home/`: RoleProvider, RoleSwitch, RoleBadge, NavItem, Sidebar, TabBar, TopBar, Section, Actions, Feed, Impact, Zones, NeedMap, MobileHome, DesktopHome.
- `lib/`: `need.ts` (wind chill, H3 hex grid and need score), `weather.ts` (SWR hooks `useConditions`, `useHexes`), `nav.ts` (tab list), `data.ts` (roles, steps, quests, impact, zone names, chips).
- `amplify/`, `solver/`, `sim/`, `data/`: backend, solver, simulation and seed data (mostly empty).
- Not a git repo yet. Do not run `git init`, commit or push unless the user asks.

## 6. Current state

Done:
- Project scaffold, dependencies, AWS profile, Agent Toolkit, `.env` filled (Location key, OpenAQ key, VAPID, Bedrock model id), zero-spend budget alert.
- Design tokens, fonts, root layout.
- Landing page (seven sections) and home screen (phone and desktop variants).
- Shared lib: need score, hex grid, weather hooks, nav tabs, static content.
- Verified 2026-12-18: `npx tsc --noEmit` clean, `npm run build` passes (`/`, `/home` static). Home checked at 373, 768 and 1280 px: no horizontal overflow. Fixed a hydration mismatch in `NeedMap` (use constant `transformBox: fill-box`, never computed pixel strings) and a grid overflow in `MobileHome` (`grid-cols-1`).
- Scaffold SVGs removed from `public/`.

Known gaps: the in-app browser viewport emulation misreports width; test responsive layout with an iframe of fixed width. Home is built, but the tabs Map, Quests, Alerts and Me are "soon" with no routes. Report button has no action yet. Home still uses static quests and impact numbers from `lib/data.ts`.

Not started: every backend piece (Amplify, solver, pipeline), report flow, quests logic, under-the-hood panel, README and writeup.

## 7. Next steps

Next (today is Dec 18, so backend is behind the original plan):
1. Amplify Gen 2 backend: `amplify/` auth with five Cognito groups, data schema (Spot, Shelter, Stock, Quest, Report), seed script from `data/`.
2. Solver in `solver/`: need score and LP (scipy linprog HiGHS, shadow prices) as plain Python first, tested locally; then container Lambda.
3. Step Functions pipeline plus EventBridge Scheduler and "Run tonight" button.
4. CVRP and quests, claim and handover.
5. Frontend: Map tab with MapLibre and Amazon Location, Quests tab, report flow, under-the-hood panel.

Hackathon build order (original plan):
- Dec 17: Amplify project, auth groups, schema, seed data, need score and LP in Python, hex heatmap.
- Dec 18: container Lambda and pipeline, CVRP and quests, claim and handover.
- Dec 19: report flow, live re-plan, share and alert page, under-the-hood panel, simulation baselines.
- Dec 20: freeze at noon, README, writeup, demo video, public repo, YouTube.

## 8. Open items

- Bedrock: `ValidationException: Operation not allowed` in `ap-south-1` for `in.anthropic.claude-haiku-5-5`. The user must open an AWS Support case (account and billing) or email AWS verification. Re-test when the user says so. The build does not depend on it.
- Location key referer restriction: user says it was added; a fake referer still returned 200 earlier, so enforcement is unconfirmed.
- `aws-mcp` tools did not load in the earlier session; a fresh session should load them.
- Account facts: free plan, university enrollment verified, solo team, signed in as root.
