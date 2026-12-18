# Kambal Quest: project state

Single source of truth for this repo. Read this file first in every session. Update it after every edit that changes goals, stack, structure or status. Do not reload old chat transcripts; if something is missing here, ask the user or read the code.

Last updated: 2026-12-18 (design A approved and ported to the app: landing, story map, /home).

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
- Design language: prototype A ("Night shift", dark navy and gold) APPROVED by the user on 2026-12-18 and ported to the real app the same day. The old neobrutalism look was rejected. Hero is an image-clipped "Kambal" wordmark with live temperature, wind and feels-like; all buttons square; short copy; pinned scroll story over a real map. Prototypes stay in `public/design/` (a-night-shift.html is the reference, b-warm-paper.html only supplied the wordmark idea).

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
- Libraries: `gsap` (ScrollTrigger), `lenis` (smooth scroll), `motion`, `lucide-react` (v1 names, e.g. `House`), `clsx`, `swr`, `h3-js`, `maplibre-gl`, `aws-amplify`, `@aws-amplify/ui-react`.
- Fonts via `next/font/google`: Instrument Serif (display), Schibsted Grotesk (body), JetBrains Mono (labels).
- Map: landing story uses keyless OpenFreeMap vector tiles through MapLibre, recoloured navy in code. The worker file is copied to `public/maplibre/` by `scripts/copy-maplibre.mjs` (runs on `predev` and `prebuild`; folder is gitignored) because Turbopack breaks MapLibre's own worker URL. Production map for the app is still planned as Amazon Location Maps v2 in `ap-south-1`, browser key restricted by referer.

Backend (planned): Amplify Gen 2 (auth, data), Lambda (Python container for solver), Step Functions, EventBridge Scheduler, DynamoDB streams, AppSync, Bedrock (blocked, see open items), Rekognition, Web Push with VAPID.

Python: `solver/` with a 3.12 venv (scipy, OR-Tools).

Tooling: AWS CLI profile `kambal` (region `ap-south-1`), Colima plus Docker for container builds, Agent Toolkit for AWS (`aws-mcp`) installed; AWS rules live in `AGENTS.md`.

Secrets: all in `.env` (gitignored), names listed in `.env.example`. Never put key values in docs, chat or commits.

## 4. Design system

Palette (tokens in `app/globals.css`, `@theme inline`): night `#070b18` (page), deep `#0a1128`, fg `#e6eef5`, mute `#7f8ea8`, gold `#ffb629` (accent, CTAs), flame `#ff5a36` (high need), cream `#f2e7d3` (dawn section). `--bg` and `--fg` live on `<html>`; GSAP tweens them per section through `data-bg` and `data-fg` (story `#0b1330`, hood and roles `#150e12`, dawn cream with dark text). `bg-page`, `text-fg`, `border-fg/15` work with opacity.

Type: Instrument Serif for headings (italic for taglines), Schibsted Grotesk for body, JetBrains Mono uppercase with wide tracking for labels.

Utilities: `label` (mono caption), `cta` (square button), `ghost` (underlined text link), `wordmark` (image-clipped hero text), `no-bar` (hide scrollbar). One easing, `ease-snap` = `cubic-bezier(.76,0,.24,1)`.

Rules: no rounded buttons, no gradients, no glass, no card shadows. Film grain overlay on body. Reduced motion switches animations off. Animate transforms and opacity only.

Layout rule: phone gets a bottom tab bar with a centre square gold Report button; desktop (`lg`) gets a left sidebar and a multi-pane dashboard. Landing switches layout at `md`.

## 5. Repo layout

- `app/`: routes. `layout.tsx`, `globals.css`, `page.tsx` (landing), `home/` (layout and page; phone and desktop variants swap with `lg:`).
- `components/ui/`: LinkButton, Logo.
- `components/landing/`: Smooth (Lenis plus section colour tweens), Cursor, Nav, Hero, LiveNow, Statement, Story plus `useStoryMap` (MapLibre scroll story), Marquee, Hood, Facts, Roles, Dawn, Footer, Magnetic, Rise.
- `components/live/`: ConditionsCard (live weather card).
- `components/home/`: RoleProvider, RoleSwitch, RoleBadge, NavItem, Sidebar, TabBar, TopBar, Section, Actions, Feed, Impact, Zones, NeedMap (SVG hex heatmap), MobileHome, DesktopHome.
- `lib/`: `need.ts` (wind chill, H3 hex grid, need score), `weather.ts` (SWR hooks `useConditions` with feels-like, `useHexes`), `nav.ts`, `data.ts` (roles, steps, hood, facts, quests, impact, zone names), `story.ts` (landing map data: spots, hexes, route, camera and phase curves), `gsap.ts` (plugin registration, `calm()` reduced-motion check).
- `scripts/copy-maplibre.mjs`: copies the MapLibre worker into `public/maplibre/`.
- `amplify/`, `solver/`, `sim/`, `data/`: backend, solver, simulation and seed data (mostly empty).
- Pushed to https://github.com/avirizzz/KambalQuest.git at commit 567c94e (old design). The design A port is NOT committed yet. Do not commit or push unless the user asks.

## 6. Current state

Done:
- Project scaffold, dependencies, AWS profile, Agent Toolkit, `.env` filled (Location key, OpenAQ key, VAPID, Bedrock model id), zero-spend budget alert.
- Design A ported (2026-12-18): tokens, fonts, root layout, landing (hero, statement, MapLibre story, marquee, hood with counters, roles, dawn) and the restyled home screen (phone and desktop variants).
- Shared lib: need score, hex grid, weather hooks, nav tabs, static content.
- Verified 2026-12-18 after the port: `tsc` clean, `npm run build` passes, lint has 0 errors, landing and `/home` checked at about 1280 px and 375 px in the in-app browser with no console errors and no horizontal overflow. Fixed a hydration mismatch in `NeedMap` (use constant `transformBox: fill-box`, never computed pixel strings) and a grid overflow in `MobileHome` (`grid-cols-1`).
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
