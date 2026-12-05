# Homepage Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the capybarahq.com homepage as the seven-section, show-don't-tell page of the spec: hero, a 1:1 product replica playing a skill-authoring scenario, three highlights, architecture, plugins, downloads and self-host.

**Architecture:** Same Next.js static site. Pure data and logic (demo timeline, downloads, plugin showcase, architecture trace) live in `lib/` with unit tests. Sections are client components reading copy from `useSite().t`. Styles are one CSS file per section under `styles/`, imported once from `app/layout.tsx`, so tasks do not collide in `globals.css`.

**Tech Stack:** Next.js 15.5 (App Router, `output: "export"`), React 19, TypeScript 5.9, plain CSS, Vitest (new, unit tests of `lib/` only), Playwright (new devDependency, the local screenshot script only).

**Spec:** [docs/superpowers/specs/2026-12-05-homepage-redesign-design.md](../specs/2026-12-05-homepage-redesign-design.md). Reference mockup: [../specs/assets/2026-12-05-homepage-mockup.html](../specs/assets/2026-12-05-homepage-mockup.html) and its PNG render. Read both before any task. The mockup's markup and inline CSS are the visual source of truth; port them, don't reinvent them.

## Global Constraints

- Copy: one eyebrow, one title, one line per section; no paragraphs, no slogans; no PostgreSQL / Redis / Valkey names; no meta1 links; no star counts.
- English copy: sentence case; official spellings GitHub, OpenAI, MCP.
- zh UI says 智能体, 平台, never 企业 for the platform layer (the word 企业 is fine for "company", as in 企业边界).
- The demo must not show member-built plugin submission (core #1500); plugins appear only in sections 4 and 5.
- Client version: `0.1.0-rc.2`. The hero badge carries no version; download rows show `v0.1.0-rc.2`.
- Product tokens inside the demo frame (dark / light): bg `#0A0A0A` / `#FDFDFC`, panel `#111110` / `#F9F8F5`, sidebar `#171716` / `#EDECE7`, raised `#141413` / `#FFFFFF`, line `#2A2A28` / `#D9D8D2`, ink `#E6E6E3` / `#1A1A18`, muted `#8E8E89` / `#5E5E5A`, faint `#5A5A56` / `#9A9A94`, accent `#FF6A13` / `#CC4609`, ok `#3FD483` / `#16803F`, warn `#F2C14B` / `#8F6500`.
- Demo UI font: Sarasa Mono SC (`public/fonts/SarasaMonoSC-*.woff2`); page font Inter + Source Han Sans SC.
- Plugin strip IDs: `anthropic · connector-openapi · skills-core · device-docker · lark`.
- Themes: system / light / dark via `data-theme` on `<html>` (existing `site.tsx`); languages zh / en (existing).
- `prefers-reduced-motion: reduce` and no-JS show the demo's final state, no playback.
- Dev server for this repo runs on port 3100 (`pnpm dev -p 3100`); 3000 belongs to the core web app.

## Review Focus

1. **No JS / reduced motion**: the static HTML must show the final demo state (approved), not an empty chat. Pinned by `INITIAL_STEP === "approved"` in Task 2 and the reduced-motion screenshots in Task 9.
2. **390px phones**: no horizontal scroll anywhere; the demo frame scales instead. Pinned by the overflow assertion in the screenshot script (Task 1), run in Task 9.
3. **Light theme inside the frame**: the demo must switch to product light tokens, not keep dark colors on a light page. Checked in the light screenshots (Task 9).
4. **Language switch mid-playback**: switching zh / en must swap strings without restarting or breaking the timeline (step state is language-free). Pinned by the timeline API taking no strings (Task 2) and a manual check in Task 9.
5. **Off-screen tab**: playback pauses when the frame leaves the viewport and resumes when it returns (15% visibility, as today). Manual check in Task 9.

---

### Task 1: Tooling, styles skeleton, copy dictionary

**Files:**
- Modify: `package.json` (scripts `test: "vitest run"`, `shots: "node scripts/shots.mjs"`; devDependencies `vitest` latest 3.x, `playwright` `1.64.1`)
- Modify: `.github/workflows/ci.yml` (after `pnpm install`: `pnpm typecheck`, `pnpm test`, then `pnpm build`)
- Modify: `.gitignore` (add `shots/`)
- Create: `vitest.config.ts` (`test.include: ["lib/**/*.test.ts"]`, alias `@` → repo root)
- Create: `scripts/shots.mjs`
- Create: `styles/base.css`, `styles/header.css`, `styles/hero.css`, `styles/demo.css`, `styles/highlights.css`, `styles/architecture.css`, `styles/plugins.css`, `styles/downloads.css`, `styles/selfhost.css`, `styles/footer.css` (only `base.css` gets content now; the others hold a one-line comment)
- Modify: `app/layout.tsx` (import the ten files in that order; drop the `globals.css` import), delete `app/globals.css` at the end of Task 9, not now (old components still use it). Until then, import `globals.css` first, then the new files.
- Modify: `content/types.ts`, `content/zh.ts`, `content/en.ts`

**Interfaces:**
- Produces: `Dict` with top-level keys `nav, theme, hero, demo, highlights, arch, plugins, downloads, selfHost, footer`. Old keys stay until Task 9 deletes the old components (type them as optional or keep them; pre-0.1.0, no compatibility needed after Task 9).
- Produces: CSS custom properties in `styles/base.css`: page chrome (`--bg --panel --line --ink --muted --faint --accent --on-accent`, dark default plus `[data-theme="light"]` and the `prefers-color-scheme` fallback, as `globals.css` does today) and the product token set scoped to `.demo` as `--d-bg --d-panel --d-side --d-raised --d-line --d-ink --d-muted --d-faint --d-acc --d-ok --d-warn` with the Global Constraints values. Shared primitives: `.eyebrow`, `.section-title`, `.section-line`, `.card` (gradient ground, top highlight edge), `.grid-bg`, `.chip`, `.tile` (ported from the mockup CSS).
- Produces: `scripts/shots.mjs [baseUrl=http://localhost:3100]`: for widths 1440, 900, 390 × theme dark, light × lang zh, en, with `reducedMotion: "reduce"` and an init script setting `localStorage.theme` / `localStorage.lang`, takes a full-page screenshot to `shots/<w>-<theme>-<lang>.png` and exits non-zero if `document.documentElement.scrollWidth > innerWidth` on any page.

- [ ] **Step 1:** Add the dependencies, scripts, `vitest.config.ts`, CI steps and `.gitignore` line. Run `pnpm install`. Expected: lockfile updated, `pnpm test` reports "No test files found" (exit code 1 is fine at this point; Task 2 adds the first test).
- [ ] **Step 2:** Write `scripts/shots.mjs` as specified in Interfaces.
- [ ] **Step 3:** Create the `styles/` files and the layout imports; port the shared primitives from the mockup CSS into `base.css`.
- [ ] **Step 4:** Write the new `Dict` keys in `types.ts` and fill `zh.ts` with the exact strings from the spec's sections (and the mockup where the spec quotes it), `en.ts` with the spec's English. Demo strings include: sidebar labels and conversation names, the user message, the five process-step labels and arguments, the reply (with the bold amount, the file name and the skill name as separate parts), the approval block's title, kind, tool, four key/value rows, three buttons and policy, the submitted line, the approved line, the composer placeholder, model and effort labels, and the right panel's three cards. en names: Acme Group, Finance assistant, Lin Yue, Wang Lei.
- [ ] **Step 5:** Run `pnpm typecheck && pnpm build`. Expected: both pass (old components still compile).
- [ ] **Step 6:** Commit: `chore: add tests, screenshot script and copy for the homepage redesign`.

### Task 2: Demo timeline

**Files:**
- Create: `lib/timeline.ts`, `lib/timeline.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type StepId = "ask" | "think" | "connector" | "read" | "bash" | "write" | "reply" | "approval" | "submitted" | "approved";
  export type PluginId = "anthropic" | "connector-openapi" | "skills-core" | "device-docker" | "lark";
  export const STEPS: readonly StepId[];          // the order above
  export const MOMENTS: readonly { at: number; step: StepId }[];
  export const LOOP_MS: number;                    // 20000
  export const INITIAL_STEP: StepId;               // "approved" (server render and reduced motion)
  export const PLUGINS: readonly PluginId[];       // strip order above
  export function stepAt(ms: number): StepId;      // last moment with at <= ms % LOOP_MS
  export function reached(current: StepId, step: StepId): boolean;   // index(step) <= index(current)
  export function activePlugins(step: StepId): readonly PluginId[];
  ```
  Moments (ms): ask 0, think 1500, connector 3000, read 4500, bash 6000, write 7500, reply 9000, approval 11000, submitted 13500, approved 15500. Plugins per step: think [anthropic], connector [connector-openapi], read [skills-core], bash [device-docker], write [device-docker], reply [anthropic, skills-core], submitted [lark], others [].

- [ ] **Step 1: Write the failing tests** in `lib/timeline.test.ts`:
  - `stepAt(0) === "ask"`, `stepAt(3100) === "connector"`, `stepAt(19999) === "approved"`, `stepAt(LOOP_MS + 3100) === "connector"`
  - `reached("bash", "read") === true`, `reached("read", "bash") === false`, `reached("ask", "ask") === true`
  - `activePlugins("submitted")` equals `["lark"]`; `activePlugins("approval")` equals `[]`; `activePlugins("reply")` equals `["anthropic", "skills-core"]`
  - every `PluginId` in `PLUGINS` is returned by `activePlugins` for at least one step
  - `INITIAL_STEP === "approved"`; `MOMENTS` is sorted by `at` and covers every `StepId` exactly once
- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement `lib/timeline.ts` with the values above.
- [ ] **Step 4:** Run `pnpm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: add the homepage demo timeline`.

### Task 3: Downloads, plugin showcase and architecture data

**Files:**
- Create: `lib/downloads.ts`, `lib/downloads.test.ts`, `lib/architecture.ts`, `lib/architecture.test.ts`
- Modify: `lib/plugins.ts` (replace `PLUGIN_GROUPS`; keep `MARKETPLACE = "https://github.com/capybara-hq/plugins"`), create `lib/plugins.test.ts`

**Interfaces:**
- Produces (`lib/downloads.ts`):
  ```ts
  export const CLIENT_VERSION = "0.1.0-rc.2";
  export function releaseAsset(file: string): string; // https://github.com/capybara-hq/clients/releases/download/v${CLIENT_VERSION}/${file}
  export type PlatformId = "mac" | "windows" | "linux";
  export interface DownloadRow { id: string; ext: string; href?: string }
  export const PLATFORMS: readonly { id: PlatformId; live: boolean; rows: readonly DownloadRow[] }[];
  export const MAC_DMG: string; // releaseAsset(`Capybara-${CLIENT_VERSION}-universal.dmg`)
  ```
  Rows: mac `mac-dmg` `.dmg` (MAC_DMG), `mac-zip` `.zip` (`Capybara-${v}-universal-mac.zip`); windows `win-x64` `.exe`, `win-arm64` `.exe`; linux `linux-x64` `.deb · .AppImage`, `linux-arm64` `.deb`. Windows and Linux rows have no `href`, `live: false`.
- Produces (`lib/plugins.ts`):
  ```ts
  export type PluginKind = "models" | "channels" | "connectors" | "execution" | "storage" | "tools" | "ui";
  export interface ShowcasePlugin { id: string; name: string; kind: PluginKind; icon: string } // icon = sprite id without "i-"
  export const SHOWCASE: readonly ShowcasePlugin[];
  export function filterPlugins(kind: PluginKind | "all"): readonly ShowcasePlugin[];
  ```
  SHOWCASE in order: anthropic (Anthropic, models, cpu), openai-compatible (OpenAI-compatible, models, cpu), lark (Lark, channels, chat), slack (Slack, channels, chat), connector-mcp (MCP, connectors, plug), connector-openapi (OpenAPI, connectors, plug), device-docker (Docker sandbox, execution, box), browser (Browser, tools, globe), memory (Memory, tools, bulb), object-store-s3 (S3 storage, storage, hdd), theme-cyberpunk (Cyberpunk, ui, palette). Names render as given in both languages except where `t.plugins.names` overrides (zh: 飞书, Docker 沙箱, 浏览器, 记忆, S3 存储).
- Produces (`lib/architecture.ts`):
  ```ts
  export type SocketId = "model" | "channel" | "connector" | "execution" | "storage" | "identity" | "ui" | "skills";
  export type EntryId = "web" | "mobile" | "im" | "sso";
  export type ResourceId = "models" | "erp" | "api" | "saas" | "laptop" | "sandbox" | "storage";
  export const SOCKETS: readonly SocketId[]; export const ENTRIES: readonly EntryId[]; export const RESOURCES: readonly ResourceId[];
  export const TRACE: Readonly<Record<SocketId, { entries: readonly EntryId[]; resources: readonly ResourceId[] }>>;
  ```
  TRACE: model → [], [models]; channel → [im], []; connector → [], [erp, api, saas]; execution → [], [laptop, sandbox]; storage → [], [storage]; identity → [sso], []; ui → [web, mobile], []; skills → [web, mobile, im], [].

- [ ] **Step 1: Write the failing tests:**
  - downloads: `MAC_DMG === "https://github.com/capybara-hq/clients/releases/download/v0.1.0-rc.2/Capybara-0.1.0-rc.2-universal.dmg"`; every mac row has `href`; no windows or linux row has `href`; `PLATFORMS.map(p => p.id)` equals `["mac", "windows", "linux"]`
  - plugins: `SHOWCASE.length === 11`; ids equal the list above in order; `filterPlugins("tools").map(p => p.id)` equals `["browser", "memory"]`; `filterPlugins("all").length === 11`; every id is in the real repo list `anthropic ark atlassian bailian browser collab connector-mcp connector-openapi deepseek device-docker device-e2b device-local file-preview github google jina lark memory object-store-s3 openai openai-compatible push-apns push-fcm push-jpush sandbox-docker sandbox-e2b skills-core slack telegram theme-cyberpunk todo`
  - architecture: every `EntryId` and every `ResourceId` appears in at least one `TRACE` entry; `TRACE` has a key for every `SocketId`
- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL on the three new files.
- [ ] **Step 3:** Implement the three modules. Old components importing `PLUGIN_GROUPS` / `PluginGroup` keep compiling: leave those exports in place, marked for removal in Task 9.
- [ ] **Step 4:** Run `pnpm test && pnpm typecheck`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: add download, plugin and architecture data for the homepage`.

### Task 4: Icons, header, hero and footer

**Files:**
- Modify: `components/icons.tsx` (add sprite symbols the mockup uses and the sprite lacks: `search, inbox, sliders, kanban, bulb, terminal, edit, key, server, globe, history, lock, palette, layers, list, updown, gear, branch, arrow-up-right, chevron-right`; drawn from the mockup's `I` table in the same lucide style)
- Modify: `components/Header.tsx`, `components/Footer.tsx`
- Create: `components/Hero.tsx` (replace the old body)
- Modify: `styles/header.css`, `styles/hero.css`, `styles/footer.css`

**Interfaces:**
- Consumes: `t.nav`, `t.hero`, `t.footer`, `MAC_DMG` (Task 3), `LogoMark` and `lib/bitmaps.ts` (`wordmark`, `dither`).
- Produces: `<Hero />` with the badge linking `#download`, primary button `href={MAC_DMG}`, secondary `#self-host`, the small line linking `#download`. Section ids used by later tasks: `demo`, `highlights`, `architecture`, `plugins`, `download`, `self-host`.

- [ ] **Step 1:** Port the header: logo, `CAPYBARA` in mono, links Docs (`https://github.com/capybara-hq/core#readme`), Plugin marketplace (`MARKETPLACE`), Changelog (`https://github.com/capybara-hq/core/releases`); right side keeps the existing theme and language controls and `GitHub ↗`; keep the mobile menu.
- [ ] **Step 2:** Build the hero per spec §1 and the mockup (60px title on desktop, `clamp` down to about 36px; buttons stack full width below 560px).
- [ ] **Step 3:** Build the footer per spec "Footer": dither strip, full-width wordmark with the gradient (dark `#1c1c1a` → `#121211`; light from today's footer), rule, row with the 18px orange logo, `capybarahq.com · Apache-2.0`, and links Docs, Plugin marketplace, Changelog, Discussions (`https://github.com/capybara-hq/core/discussions`), GitHub.
- [ ] **Step 4:** Run `pnpm dev -p 3100`, open it, compare with the mockup PNG top and bottom in both themes. Run `pnpm typecheck`. Expected: matches; passes.
- [ ] **Step 5:** Commit: `feat: redesign the homepage header, hero and footer`.

### Task 5: Product replica (the demo)

**Files:**
- Create: `components/demo/Demo.tsx` (section wrapper, glow, frame, strip, controls), `components/demo/DemoSidebar.tsx`, `components/demo/DemoChat.tsx`, `components/demo/DemoPanel.tsx`, `components/demo/PluginStrip.tsx`, `components/demo/usePlayback.ts`
- Modify: `styles/demo.css`

**Interfaces:**
- Consumes: Task 2's timeline API, `t.demo`, Task 4's icons.
- Produces: `usePlayback(ref: RefObject<HTMLElement>): { step: StepId; playing: boolean; play(): void; pause(): void; replay(): void }`: starts at `INITIAL_STEP`; when the element is at least 15% visible and reduced motion is off, resets to `ask` and advances with `requestAnimationFrame` via `stepAt(elapsed)`; pauses when hidden; after `approved` holds until `LOOP_MS` then loops. Every child takes `step: StepId` and decides visibility with `reached(step, X)`.

- [ ] **Step 1:** Port the frame from the mockup (`.app` rules): 1056 × 640 canvas, sidebar 236, paper inset 8px radius 12, right panel 262, product tokens via `.demo` vars, Sarasa Mono.
- [ ] **Step 2:** `DemoSidebar`: spec §2 "Sidebar" exactly; the `个性化` row shows a `+1` badge when `reached(step, "approved")`. Before the PR (Task 9) compare with core `apps/web` on main.
- [ ] **Step 3:** `DemoChat`: user bubble (from `ask`), the process rows appearing at their steps with the current row's icon in accent, the reply (from `reply`), the approval block (from `approval`; buttons show pressed state at `submitted`), the submitted line (from `submitted`), the approved line (from `approved`), composer always.
- [ ] **Step 4:** `DemoPanel`: the three cards; the to-do items tick as `connector`, `read`, `reply` are reached and `沉淀为组织技能` is current from `write`; files appear as `reply` (xlsx) and `write` (SKILL.md, check.py) are reached; context percentage moves 12% → 31% across the run.
- [ ] **Step 5:** `PluginStrip`: one chip per `PLUGINS`; `on` when `activePlugins(step)` contains it.
- [ ] **Step 6:** Controls (play / pause / replay) as the current `ProductPreview` has them, with `t.demo.controls` labels.
- [ ] **Step 7:** Scaling: below 1120px viewport the canvas scales with `transform: scale()` to the wrapper width (wrapper height follows); below 720px the right panel is hidden and the canvas is 794px wide.
- [ ] **Step 8:** Run the dev server; watch two full loops in both themes and both languages; switch language mid-run (Review Focus 4); scroll it away and back (Review Focus 5). Run `pnpm typecheck`.
- [ ] **Step 9:** Commit: `feat: replay skill authoring in a 1:1 product replica`.

### Task 6: Highlights

**Files:**
- Create: `components/Highlights.tsx`
- Modify: `styles/highlights.css`

**Interfaces:**
- Consumes: `t.highlights`, icons, `LogoMark`.

- [ ] **Step 1:** Port the three cards from the mockup HTML (the WHY CAPYBARA section): private deployment boundary with racks, LEDs, shield gate and dimmed globe; FDE hub with six icon spokes; self-evolving count `38 +1`, area line chart, two skill rows. Hover lifts the card and brightens the border, nothing else moves.
- [ ] **Step 2:** Light theme: grid lines, rack and tile grounds use light page tokens; the chart stays accent.
- [ ] **Step 3:** Grid: 3 columns ≥ 1024px, 2 at ≥ 640px (third card spans), 1 below.
- [ ] **Step 4:** Check in the dev server, both themes; `pnpm typecheck`.
- [ ] **Step 5:** Commit: `feat: add the homepage highlights`.

### Task 7: Architecture

**Files:**
- Create: `components/Architecture.tsx`
- Modify: `styles/architecture.css`

**Interfaces:**
- Consumes: Task 3's `SOCKETS`, `ENTRIES`, `RESOURCES`, `TRACE`; `t.arch`.

- [ ] **Step 1:** Port the mockup layout: entries column, the boundary with the kernel box (four capability tiles 2 × 2), dashed drops, eight sockets, the note, resources column.
- [ ] **Step 2:** Trace: hovering or focusing a socket sets `active: SocketId | null`; entries and resources not in `TRACE[active]` and the other sockets get `data-dim="true"` (opacity .35). Sockets are buttons (keyboard focusable).
- [ ] **Step 3:** Below 1024px stack entries / boundary / resources vertically; sockets wrap to 4 per row.
- [ ] **Step 4:** Check in the dev server, both themes; `pnpm typecheck`.
- [ ] **Step 5:** Commit: `feat: show the kernel and its plugin sockets`.

### Task 8: Plugins, downloads and self-host

**Files:**
- Create: `components/Plugins.tsx`, `components/Downloads.tsx`, `components/SelfHost.tsx`
- Modify: `styles/plugins.css`, `styles/downloads.css`, `styles/selfhost.css`

**Interfaces:**
- Consumes: `SHOWCASE`, `filterPlugins`, `MARKETPLACE`, `PLATFORMS`, `CLIENT_VERSION`; `t.plugins`, `t.downloads`, `t.selfHost`.

- [ ] **Step 1:** Plugins per spec §5: filter chips (`all` plus the seven kinds), grid of `filterPlugins(kind)` plus the dashed "your plugin" card always last, the CLI strip, the marketplace button. 4 / 2 / 1 columns at ≥ 1024 / ≥ 640 / below.
- [ ] **Step 2:** Downloads per spec §6 from `PLATFORMS`: live rows are links showing `v${CLIENT_VERSION}` and a download icon; other rows dimmed with `t.downloads.soon`, not links.
- [ ] **Step 3:** Self-host per spec §7: steps left, terminal right. The terminal shows the commands of today's `components/Sections.tsx` deploy block verbatim (move that string into `SelfHost.tsx`), then the ready lines; the copy button copies the commands only and shows `t.selfHost.copied` for 2 s.
- [ ] **Step 4:** Check in the dev server, both themes; `pnpm typecheck`.
- [ ] **Step 5:** Commit: `feat: add plugins, downloads and self-host sections`.

### Task 9: Assemble, clean up, verify

**Files:**
- Modify: `app/page.tsx` (Header, Hero, Demo, Highlights, Architecture, Plugins, Downloads, SelfHost, Footer)
- Delete: `components/ProductPreview.tsx`, `components/DemoSidebar.tsx`, `components/PluginWorkspace.tsx`, `components/OverviewMap.tsx`, `components/Sections.tsx`, `components/Section.tsx` (if unused), `app/globals.css`, old `Dict` keys, `PLUGIN_GROUPS` / `PluginGroup`
- Modify: `app/layout.tsx` (drop the `globals.css` import), `README.md` (the walkthrough sentence: "a DOM replica of the Capybara workspace in which an agent reviews expense reports, turns the check into a skill and submits it for approval")

- [ ] **Step 1:** Assemble the page and delete the old files and keys. Run `pnpm typecheck && pnpm test && pnpm build`. Expected: all pass, no unused-key references.
- [ ] **Step 2:** Compare the replica's sidebar with core `apps/web` on `origin/main` (`git -C ~/Capybara/core fetch` then read the shell's sidebar component, or screenshot `http://localhost:3000` if the core dev stack is running). If the #54 layout has shipped and differs, follow the product.
- [ ] **Step 3:** Run `pnpm dev -p 3100` and `pnpm shots`. Expected: exit 0 (no horizontal overflow at 1440 / 900 / 390), twelve screenshots in `shots/`.
- [ ] **Step 4:** Read every screenshot against the mockup and Review Focus 1–3: final demo state visible under reduced motion, light theme uses product light tokens in the frame, nothing clipped at 390. Fix and re-run until clean.
- [ ] **Step 5:** Commit: `refactor: remove the previous homepage sections`.
- [ ] **Step 6:** Open an issue "Redesign the homepage" in `capybara-hq/website` and a PR from `feat/homepage-redesign` linking it, with the 1440 dark/light zh/en and 390 dark zh screenshots attached and the spec and plan linked.
