# Kambal Quest: project state

Single source of truth for this repo. Read this file first in every session. Update it after every edit that changes goals, stack, structure or status. Do not reload old chat transcripts; if something is missing here, ask the user or read the code.

Last updated: 2026-12-18 (NCR coverage, three roles, item forms, NGOs, alerts, Run tonight, stock levels).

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

User types (Cognito groups): Seeker (needy person with a phone), Volunteer (delivers, spots, donates, joins drives; one person can do all on different nights), Coordinator (runs an NGO or drive: alerts, stock, Run tonight). Spotter and Donor were merged into Volunteer on 2026-12-18. Coverage is all of Delhi NCR: Delhi, Gurugram, Noida, Ghaziabad.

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

Layout rule: one menu for phone and desktop. Tapping the Kambal wordmark drops a blanket overlay from the top (tabs as woven fabric bands with a tassel fringe; rows on phone, columns on `lg`). Hover, focus or press lifts a band to a lighter dye and a coarser weave; shades live in `lib/nav.ts`, weave and fringe in `app/globals.css`. Swiping left or right (or arrow keys) pulls the neighbouring tab over the page as another blanket (`SwipeNav`); the map and form fields opt out via `data-no-swipe` and inputs. Desktop (`lg`) keeps the multi-pane dashboard. Landing switches layout at `md`. Utility `hex` (clip-path hexagon) is used instead of rounded shapes.

## 5. Repo layout

- `app/`: `layout.tsx`, `globals.css`, `page.tsx` (landing), `signin/` (demo sign-in), `(app)/` route group (`layout.tsx` = session shell, `home/`, `map/`, `quests/`, `me/`, `alerts/`, `tonight/` and `stock/` (coordinator only)), `api/auth/{signin,signout}`, `api/requests` (GET, POST), `api/requests/[id]` (PATCH accept or complete), `api/requests/stream` (SSE), `api/stock` (GET, POST), `api/alerts` (GET, POST), `api/alerts/[id]` (PATCH join or leave), `api/messages` (GET, POST), `api/ngo` (GET, POST).
- `proxy.ts`: verifies the session cookie, redirects signed-out users to `/signin`, blocks routes the role lacks a permission for. The `matcher` must be a static array literal and kept in step with the routes.
- `components/ui/`: LinkButton, Logo, Sheet (bottom sheet on phone, centred panel on desktop), Field (Field, Select, PrimaryButton). `components/landing/`: Smooth, Cursor, Nav, Hero, LiveNow, Statement, Story plus `useStoryMap`, Marquee, Hood, Facts, Roles, Dawn, Footer, Magnetic, Rise.
- `components/nav/`: Menu (blanket overlay), MenuBand (one fabric strip), MenuFooter (create action, user, sign out), SwipeNav and SwipeCover (swipe between tabs), `useTabs` (permission-filtered tabs). `components/session/`: SessionProvider (`useSession`, `useCan`, `<Can>`), Guard (server permission check in Suspense).
- `components/live/`: ConditionsCard, RequestsProvider (SSE client, popup queue, composer state), RequestPopup (Uber-style accept popup), Composer (one sheet for need, behalf, spot, donation and message), WhereField (city chips, area grid, device location), PhotoField (optional photo, shrunk client side), LiveMap (MapLibre plus H3 need hexes plus live pins).
- `components/home/`: TopBar (Kambal menu button), Section, Actions, Feed (Quests near you), MyRequests (seeker tracker), RoleSections, Impact, Zones, MobileHome, DesktopHome, `useCreateAction`. `components/map/`: MapScreen. `components/ops/`: AlertsScreen, AlertCard, AlertForm, StockScreen (sortable), TonightScreen. `components/me/`: NgoPicker.
- `lib/auth/`: `roles.ts` (roles, `Perm`, `can`), `users.ts` (demo users), `token.ts` (HMAC-SHA256 signed cookie `kq_session`), `session.ts` (`getSession`, `requireSession`, `requirePerm`), `routes.ts` (route to permission map).
- `lib/requests/`: `types.ts`, `rules.ts` (`canSee`), `store.ts` (in-memory store plus subscribe, validates input, seeds 6 open requests across NCR; completing a donation adds stock). `lib/ops/`: `types.ts`, `ngos.ts` (4 NGOs, each managed by a coordinator), `store.ts` (server-only: stock, alerts, messages, NGO membership). `lib/catalog.ts` (item list, genders, sizes), `lib/call.ts` (fetch helper).
- `lib/`: `need.ts` (wind chill, H3 hex grid, need score, `needGeo`), `weather.ts` (SWR hooks), `map.ts` (shared MapLibre setup), `geo.ts` (hub distance, ETA), `areas.ts` (21 areas in 4 cities, NCR bounds, nearest area), `nav.ts`, `data.ts` (roles, actions with `perm`, steps, hood, facts, impact, zone names), `story.ts`, `gsap.ts`, `useNow.ts`.
- `scripts/copy-maplibre.mjs`: copies the MapLibre worker into `public/maplibre/`.
- `amplify/`, `solver/`, `sim/`, `data/`: backend, solver, simulation and seed data (mostly empty).
- Pushed to https://github.com/avirizzz/KambalQuest.git up to commit `122edd5` (RBAC, live requests). The 2026-12-18 role rework below is uncommitted. Do not commit or push unless the user asks.

## 6. Current state

Done:
- Project scaffold, dependencies, AWS profile, Agent Toolkit, `.env` filled (Location key, OpenAQ key, VAPID, Bedrock model id), zero-spend budget alert.
- Design A ported (2026-12-18): tokens, fonts, root layout, landing (hero, statement, MapLibre story, marquee, hood with counters, roles, dawn) and the restyled home screen (phone and desktop variants).
- Shared lib: need score, hex grid, weather hooks, nav tabs, static content.
- Verified 2026-12-18 after the port: `tsc` clean, `npm run build` passes, lint has 0 errors, landing and `/home` checked at about 1280 px and 375 px in the in-app browser with no console errors and no horizontal overflow. Fixed a hydration mismatch in `NeedMap` (use constant `transformBox: fill-box`, never computed pixel strings) and a grid overflow in `MobileHome` (`grid-cols-1`).
- Scaffold SVGs removed from `public/`.

Done (2026-12-18, app pass):
- Role based access control: signed cookie session, permission matrix (`lib/auth/roles.ts`), enforcement in `proxy.ts`, pages (`requirePerm`/`Guard`) and route handlers (`getSession` plus `can`), and permission-filtered UI. Replaces the old "Playing as" switch. Verified with curl: signed-out redirects, tampered cookie rejected, seeker gets 403 on accept and on spot reports, seeker cannot see other users' requests.
- Real-time requests: new request creates a live event over SSE; volunteers (`request:accept`) get an Uber/Rapido-style popup with 20 s countdown, Accept or Skip. Skip or timeout demotes the request into the "Quests near you" feed. The creator sees status live (Sent, Accepted by X, Delivered).
- Blanket overlay menu on the Kambal wordmark with per-tab fabric shades, plus swipe or arrow-key navigation between tabs.
- Real MapLibre map with H3 need hexes and live request pins on `/home` and `/map`.
- Static quests list removed (user: not scalable, will change later); the store seeds 4 open requests instead.
- Checks: `tsc`, lint and `next build` pass. Browser checked at 375 px and 1280 px as volunteer; seeker flow checked via curl.

Done (2026-12-18, role rework):
- NCR coverage: 21 areas in Delhi, Gurugram, Noida, Ghaziabad; need map hex grid and map camera cover the region.
- Roles cut to seeker, volunteer, coordinator (18 permissions). Seeker: "I need..." with item dropdown (blanket, jacket, sweater, socks, cap and gloves, shawl, warm food, medicine, tent) and a "Call a helper" message to coordinators (stub for a later feature).
- Volunteer: Navigate and Mark delivered appear only after accepting a quest; Report a spot is one form with location from the device and an optional photo; Share alert; Donate with item dropdown plus drop-off points; Join a drive (alerts); raise a request for a seeker; pick an NGO or work independently on `/me`.
- Coordinator: Post an alert (drive or activity, optional volunteer slots, audience all or own NGO), Run tonight (active jobs with volunteer and NGO, waiting requests, recent spots with photos, busy and free volunteers, seeker messages, filter All or My NGO), Stock levels (sort by item, gender, size, quantity, donated date; filter by item; add stock). Run tonight and Stock are bands in the menu.
- Checks: `tsc`, lint and `next build` pass. RBAC verified with curl for all three roles (pages and APIs). Browser checked at 375 px and 1280 px.

Done (2026-12-18, map symbols, drop-offs, reroute):
- Sleeping spot is titled plainly and shows unverified or verified. Anyone with `spot:verify` (volunteer, coordinator) verifies it in one tap, no accept step; the reporter cannot verify their own spot. Seekers cannot see spots.
- Map symbols: one shape per activity (need circle, spot diamond, donation square, alert triangle, drive star, NGO drop hexagon); fill shows state (ring = in progress, faded with a tick = done, latest 30). Defined once in `lib/mapMarks.ts`, used by the MapLibre symbol layer in `components/live/LiveMap.tsx` and by `components/map/Legend.tsx`. Alerts have an optional `area` so they pin on the map.
- Every NGO has a drop-off point with the items it takes (`Ngo.drop` in `lib/ops/ngos.ts`). The map has a "What do you have to give?" filter: it shows only open needs for that item plus the drop-offs that take it. Panels for request, drop-off and alert live in `components/map/Panels.tsx`.
- "Not there anymore?" (`components/quest/NotThere.tsx`, shown on the helper's active quest): reroute to another open quest, give to an NGO (needs only, closes the need with `drop`, adds stock), or cancel (request goes back to open). API actions `verify`, `cancel`, `reroute`, `toNgo` on `PATCH /api/requests/[id]`.
- Coordinators and volunteers get a "Raise a request for a seeker" button on the alerts screen.
- Checks: `tsc` and lint clean. New PATCH actions verified with curl (seeker 403, unknown action 400, wrong helper 403, NGO that does not take the item 403, reroute to a spot 409). Browser checked at 1280 px and 375 px.

Known gaps:
- Sign-in is demo only (pick an identity, no password). Stand-in for Cognito groups; `SessionUser` shape is the same.
- Request store is in memory on `globalThis` and SSE works on a single Node process only. Replace with DynamoDB plus AppSync.
- Volunteer distance is measured from a fixed hub (Connaught Place), not real geolocation.
- Impact numbers are still static. Weather is Delhi only. NCR area coordinates are approximate stand-ins.
- Alerts, stock, messages and NGO data are in memory and polled with SWR (about 4 s), not pushed. Photos are small JPEG data URLs held in memory.
- "Call a helper" and "Message us" only land in Run tonight. Device location flow and photo upload not exercised in a real browser (need real permission).
- Quests model (claiming, routing, GPS completion) is deferred.

Not started: every backend piece (Amplify, solver, pipeline), quests logic, under-the-hood panel, README and writeup.

## 7. Next steps

Next (today is Dec 18, so backend is behind the original plan):
1. Amplify Gen 2 backend: `amplify/` auth with five Cognito groups, data schema (Spot, Shelter, Stock, Quest, Report), seed script from `data/`.
2. Solver in `solver/`: need score and LP (scipy linprog HiGHS, shadow prices) as plain Python first, tested locally; then container Lambda.
3. Step Functions pipeline plus EventBridge Scheduler and "Run tonight" button.
4. CVRP and quests, claim and handover.
5. Frontend: swap demo auth for Cognito, swap the in-memory store for DynamoDB plus AppSync, Amazon Location map, under-the-hood panel.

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
