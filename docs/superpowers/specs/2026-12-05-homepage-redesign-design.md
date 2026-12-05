# Homepage redesign: an enterprise agent engine, shown rather than told

Date: 2026-12-05. Status: approved direction (maintainer picked the visual direction, the demo
scenario, the section list and the build approach in conversation). Reference mockup:
[assets/2026-12-05-homepage-mockup.html](assets/2026-12-05-homepage-mockup.html) (open in a browser;
fonts load from `/files/`, so copy `public/fonts/*.woff2` next to it or ignore the font) and its
full-page render [assets/2026-12-05-homepage-mockup.png](assets/2026-12-05-homepage-mockup.png).
The mockup is in Chinese; English copy follows the same structure.

## Intent

The current homepage says too much. The maintainer's rule: **what a visitor can see needs no copy.**

The page must position Capybara correctly. It is not a coding agent and not a personal assistant.
It is an **enterprise agent platform**: a privately deployable agent engine. Its plugins and
extension points make it the tool forward deployed engineers (FDE) use to implement it at a
company. After that, the company's members write their own skills and plugins, so the platform
**evolves by itself**.

The visual reference is the ZCode homepage (dark, centered hero, a large high-fidelity product
frame, then sections that each lead with a designed visual card). We follow its rhythm, not its
content or branding.

## Goals

- A visitor understands "enterprise, private, extensible, self-evolving" from visuals within one
  scroll, reading at most a title and one line per section.
- Section 2 is a DOM replica of the real Capybara UI that is 1:1 with the product: the same layout,
  tokens and fonts, and the same components as `apps/web`. It plays one scenario with several tool
  calls that use several plugins.
- Clear entry points: download the desktop client, or self-host.
- Both themes (system / light / dark) and both languages (zh / en) keep working, as today.

## Non-goals

- No new pages (docs, changelog, marketplace pages stay external links).
- No server code; the site stays a static export on Vercel.
- No sharing code with `capybara-hq/core` (`@capybara-hq/design` is private and stays private).

## Anti-goals (a failure even if it works)

- Long paragraphs, feature lists in prose, or AI-ish slogans.
- Showing UI the product does not have. The demo shows skill authoring and submission, which
  exist today. Member-built **plugin** submission does not exist yet (core #1500), so the demo must
  not show it. Plugins appear only in sections 4 and 5.
- Disclosing implementation details in copy (no PostgreSQL / Redis / Valkey names).
- Marking the desktop or mobile clients as "in development". Windows and Linux builds are shown
  as "coming soon" placeholders, which is accurate.
- Links to meta1 or any company (capybarahq.com is the community site).
- A fake star count or fake usage numbers presented as real. Fictional data appears only inside the
  product frame or in illustrations explicitly about the fictional org "Acme" (the self-evolving
  card's skill count is one).

## Constraints

- Repo `capybara-hq/website`: Next.js 15 App Router, `output: "export"`, React 19, no CSS
  framework, plain CSS in `app/globals.css`, copy in `content/zh.ts` / `content/en.ts` typed by
  `content/types.ts`, state in `components/site.tsx` (`useSite()` gives `lang`, `t`, `theme`).
- Fonts already in `public/fonts`: Inter, Sarasa Mono SC, Source Han Sans SC.
- Product tokens come from core `docs/design/tokens.json` (dark / light values). The product
  replica uses the **product** values, not the site's own palette. Today the site's light `--bg`
  `#FAF9F6` differs from the product's `#FDFDFC`. The page chrome may keep the site palette, but
  everything inside the product frame uses product tokens.
- English copy: sentence case, official spellings (GitHub, OpenAI, MCP) (README rule).
- Respect `prefers-reduced-motion`: the demo then shows its final state without playback.

## Approaches considered

For section 2 (the product replica), the hard part:

1. **Hand-written DOM in the website repo** (picked). Rewrite the demo components to match the v2
   mockup with product tokens and fonts; drive playback with a timeline as `ProductPreview.tsx`
   does today. It gives full control of animation, a small bundle, and easy themes and i18n. Cost:
   when the product UI changes, the site is updated by hand.
2. Export a DOM snapshot of core's `/dev/ui` (the old `make_site_app.py` route) into a shadow
   root. It is the most faithful, but every product change needs a re-export, step-by-step
   animation means surgery on generated DOM, and the bundle is large.
3. Publish `@capybara-hq/design` to npm and import the real components. It would always be in
   sync, but it turns a private package into a public API with versioning and cross-repo release
   work, for one consumer.

The maintainer picked 1.

## Page structure (decided)

Visual direction **C: dark ground with brand orange**. Pure dark page; the primary button, the
hero badge and a faint orange glow behind the product frame use the accent `#FF6A13` (light theme:
`#CC4609`). Light theme keeps the same layout with light tokens; the glow becomes a much fainter
warm tint. No section numbers anywhere.

Every section has an eyebrow (mono, accent, tracked), one title and one line, nothing more. The
text below is the zh copy from the mockup; en is a faithful sentence-case translation.

### Header

Pixel capybara logo + `CAPYBARA` (mono). Links: Docs, Plugin marketplace, Changelog. Right side:
theme switch, zh / EN switch, `GitHub ↗`. Sticky with blur, as today. Narrow widths use the
existing menu button.

### 1. Hero

- Badge: `● 桌面客户端已发布 ›` / "The desktop client is out", no version number, linking to the
  download section (maintainer: show the real version only in the download rows).
- Title: `企业自己的智能体引擎` / "The agent engine your company owns".
- Line: `私有化部署 · 插件扩展 · 成员共建` / "Private deployment · Plugins · Built by your people".
- Buttons: primary `下载 macOS 客户端` / "Download for macOS" (direct dmg link); secondary `自部署` /
  "Self-host" (scrolls to section 7).
- Small line under the buttons: `也支持 Windows · Linux（即将推出）· 全部下载` (link scrolls to section 6).

### 2. Product replica (the demo)

A frame 1:1 with `apps/web` (dark: sidebar ground `#171716`, paper `#0A0A0A` inset 8px with 12px
radius; Sarasa Mono for the UI as in the product). Sizes from the mockup: frame about 1056 x 640,
sidebar 236, right panel 262.

- **Sidebar**: the layout of core's nav redesign (acceptance item #54; spec
  `docs/superpowers/specs/2026-12-05-workspace-nav-personalize-design.md`, prototype
  `/dev/ui/pages/proto-nav-skills`). Copy it from the prototype now; before the PR is ready, compare
  with `apps/web` on core main and follow whatever has shipped (the product as it ships wins over
  the mockup). Logo row (search, inbox, collapse icons); org
  row `Acme 集团` with the up/down chevron and a gear; nav `新会话 · 智能体 · 自动化 · 个性化 ·
  任务看板 · 更多 ›`; divider; `会话` header; agent groups `财务助手` (conversations `差旅报销审核`
  active with an accent dot, `9 月对账差异`, `供应商合同核对`) and `客服分流` (`退款工单自动分类`
  with a warn dot); bottom `管理后台 ↗` and the avatar row `林悦`.
- **Paper header**: conversation title with chevron; right icons with the side-panel toggle active.
- **Chat column**, in playback order:
  1. user bubble `按新的差旅政策，审一下这周的报销单`
  2. process block (the product's timeline style: line icon, bold tool name, muted argument):
     `思考了 3 秒` → `费控系统 查询报销单 · 本周 42 笔` (connector) → `Read 差旅政策-2026.pdf` →
     `Bash python check.py --city-cap` → `Write skills/travel-policy-check/SKILL.md`
  3. reply: 7 over the city cap, ¥2,380 total, see `超标明细.xlsx`; "this check runs every week, so I
     turned it into the skill **travel-policy-check**; once submitted, all of Finance can use it"
  4. approval block in the product style (accent border): `需要你批准 · 技能：提交到组织 ·
     register_skill`; key/values `name / scope 财务部 / files SKILL.md · check.py / reviewer 王磊
     （组织管理员）· 飞书通知`; buttons `批准 · 本会话内都批准 · 拒绝…`; `策略：提交技能需审批`
  5. after "approval": a short line that the skill was submitted and 王磊 was notified on Lark, then
     `✓ 王磊 已批准 · 财务部可用`. The sidebar `个性化` row gets a `+1` badge.
  6. composer: placeholder, `opus 5.5 ⌄`, `中等 ⌄`, send button.
- **Right panel**: Context card (31% bar; model opus 5.5, device cloud sandbox online, connectors
  费控系统 and 飞书, skills xlsx and pdf), To-do card (3/4, the last item `沉淀为组织技能` current),
  Files card (`超标明细.xlsx`, `SKILL.md`, `check.py` with type tags and sizes). Cards fill in as
  steps complete.
- **Plugin strip** under the frame (outside the product, so the frame stays 1:1). Real plugin IDs
  from `capybara-hq/plugins`, five chips: `anthropic · connector-openapi · skills-core ·
  device-docker · lark`. Each chip lights up while its step plays: `anthropic` during thinking and
  the reply; `connector-openapi` on the 费控系统 call; `skills-core` on Read of the PDF and on the
  xlsx export (its pdf and xlsx skills); `device-docker` on Bash and Write (they run in the
  sandbox); `lark` on the reviewer notification. Skill submission (`register_skill`) is a kernel
  operation, so no chip lights for it.
- **Playback**: about 20 s, auto-start when 15% visible (as today), loop with a pause on the final
  state; small play / pause / replay controls as today. The reduced-motion and no-JS states show
  the final frame.
- **Demo data** (names, numbers, files) is fictional and identical in both languages except for the
  translated strings; en uses English names (e.g. "Acme Group", "Finance assistant", "Lin Yue",
  "Wang Lei") and English UI strings matching the product's en locale.

### 3. Why Capybara: three highlights

Eyebrow `WHY CAPYBARA`; title `为企业落地而造` / "Built for enterprise rollout"; line
`不是个人助手，是装在企业里的引擎。` / "Not a personal assistant: an engine that lives inside your
company." Three cards; each has a visual on a faint grid (about 236px high) and a title plus one
line:

1. **私有化部署 / Private deployment**: a dashed boundary labelled `your-infra` with a lock; inside
   it three rack rows (`capybara-kernel ×3`, `model · self-hosted`, `storage · sandbox`) with green
   status LEDs; a dashed line leaves the boundary through a shield gate to a dimmed globe labelled
   external network. Line: the whole platform runs on your machines, offline if needed; data,
   models and permissions stay with the company.
2. **FDE 实施利器 / Built for FDE rollouts**: the orange capybara tile at the center with a glow,
   dashed spokes to icon tiles (ERP, Lark, SSO, SaaS, internal API, models). Line: connectors,
   skills, templates and plugins connect company systems in days; the agent can configure the
   platform for you.
3. **自我进化 / Self-evolving**: `组织技能 · Acme 集团`, big `38` with `+1`; an orange area line
   chart rising, last point highlighted; below, `vendor-risk` (陈 · 采购部) and the new
   `travel-policy-check` (林 · 刚刚) highlighted in accent. Line: members write skills and plugins;
   after approval the whole company can use them; the more people use it, the more it can do.

On hover a card lifts slightly (border brightens); nothing else moves.

### 4. Architecture: everything is a plugin

Eyebrow `ARCHITECTURE`; title `一切皆插件` / "Everything is a plugin"; line `内核只做企业级的权限、
协作与审计，能力全部来自插件，接入企业内外一切资源。` / "The kernel does enterprise permissions,
collaboration and audit. Every capability is a plugin, connecting everything inside and outside the
company."

One large card on a grid background, three columns:

- Left, `员工从这里来` (where people come in): web and desktop, mobile, Lark / Slack / Telegram,
  SSO and directory, each a row with an icon tile.
- Center, a dashed `企业边界` (company boundary): the kernel box (logo, `Capybara 内核`, `企业级控制面`)
  with four capability tiles in a 2 x 2 grid, each an accent icon, a title and a short line:
  permissions and approvals (who can use, approve, change), multi-org collaboration (platform ·
  org · project · member), audit and replay (every step recorded, replayable), plugin isolation
  (runs under its grant, refused beyond it). Dashed connectors drop to eight **sockets** (dashed
  outline, an icon tile plugged in): model, channel, connector, execution, storage, identity, UI,
  skills. Under them: `每个插槽都是插件：官方的、市场的、你们自己写的`.
- Right, `接入企业内外一切资源` (connect everything): self-hosted / cloud models, ERP · CRM ·
  databases, internal APIs · MCP, SaaS, employee computers, cloud sandboxes, S3 · NAS.

Interaction: hovering a socket highlights it, the resources it reaches, and the entry points that
use it; others dim. This keeps the "trace" idea of the current `OverviewMap` in the new look.

### 4b. Execution: where the work runs

Added 2026-12-06 at the maintainer's request, between the architecture and the plugins. Two earlier
takes (a static diagram, then one request walked through three columns) did not show where reasoning
and execution live; the maintainer picked a split screen (option B). The section is enterprise:
every device runs under the company's rules, execution happens on a real or a virtual device, and
the artifact comes back to the private deployment to be shared, referenced and audited.

Eyebrow `EXECUTION`; title `服务器思考，设备动手` / "Server thinks, devices act" (shortened 12-06 to match the other titles; was "Reasoning on your server, execution on
your people's devices"). Top: the private server card with a `推理在这里` pill, two columns (the
reasoning stream: thought, permission profile, approval, "sent to <device>"; the shared artifacts:
the file, shared with a department, referenced by a colleague, audit opens). Middle: a dashed
org-policy bar (device types, network allowlist, permission profiles, resource limits; what admins
set today, with no claim of a fleet inventory page). Bottom: `执行在这里`, four devices (two
employee Macs, an E2B and a Docker sandbox assigned to departments); a beam runs down to the active
device while it works and back up when the artifact returns.

Three highlight buttons under the devices name the runs, each with its plugin id: 电脑操作
(`device-local`: a command and a file on the employee's Mac; there is no GUI desktop control, so the
copy says commands and files only), 浏览器 (`browser`: a supplier portal in a sandbox, with "live
view · take over"), 多智能体协作 (`local-agents`: Claude Code fixes an issue on Chen Chen's Mac and
Codex reviews it). The script is `lib/execution.ts` (13 s loop), played by the demo's
`usePlayback`: paused off-screen; each loop moves to the next run until the visitor picks one, which
replays it; under reduced motion and before hydration the picked run shows finished. The section
keeps one height: each device screen reserves the tallest finished run; an idle device shows its
setup under the policy (system and tools, network, resources, wake on work), and the artifact slot
waits as a dashed row naming the device. At 1023 px
and below the devices take two columns; at 640 px the server card is one column.

### 5. Plugins and the marketplace

Eyebrow `PLUGINS`; title `按需装，随时换` / "Install what you need, swap any time"; line
`官方市场开箱即用，也能搭自己的市场。装卸不重启。` / "The official marketplace works out of the box;
you can run your own. No restarts." A light button `浏览插件市场 ↗` links to the marketplace
(today `https://github.com/capybara-hq/plugins`).

Category filter chips (all, models, channels, push, connectors, execution, storage, tools, UI), each
with its count, filter a 4-column grid (2 on phones) of the official plugins of the marketplace
(30 today, maintainer's call 2026-12-06: the curated eleven left out device-e2b, device-local and
others), compact cards with an icon tile, the localized name and the kind. Every plugin is official
today, so cards carry no official / community tag. The list lives in `lib/plugins.ts` as `CATALOG`,
and a test keeps it equal to the marketplace's list. Under "all" the grid keeps to four rows
(maintainer, 2026-12-06): fourteen `FEATURED` plugins on four columns (the first six on two), a card
"还有 N 个 · 浏览插件市场" linking to the marketplace, then the dashed card; a kind shows all of its
plugins. The last card is always the dashed accent `＋ 你写的
插件 · 任何一个扩展点` / "Your plugin · any extension point". Under the grid, a mono strip:
`$ npx capybara-plugin init my-erp-connector` … `pack → 管理后台导入 → 审批 → 全公司可用`.

### 6. Download

Eyebrow `DOWNLOAD`; title `下载客户端` / "Download the client"; line `连接你们公司的 Capybara。` /
"Connect to your company's Capybara." Three columns: macOS (live), Windows and Linux (dimmed,
`即将推出` / "Coming soon").

- macOS rows: `Apple 芯片 / Intel · .dmg` and `通用 · .zip`, each with the version and a download icon,
  showing the real tag (today `v0.1.0-rc.2`, maintainer's call) and linking to the release assets
  of `capybara-hq/clients` (today
  `Capybara-0.1.0-rc.2-universal.dmg` / `-universal-mac.zip` on release `v0.1.0-rc.2`).
- Windows rows: x64 `.exe`, ARM64 `.exe`. Linux rows: x64 `.deb · .AppImage`, ARM64 `.deb`. These are
  not links until builds exist.

### 7. Self-host

Two columns. Left: eyebrow `SELF-HOST`, title `一台机器，五分钟` / "One machine, five minutes", line
`Docker Compose 拉起整套平台。生产可多副本，可完全离线。`, then three numbered steps (accent mono
`01 02 03`): prepare Docker, git, openssl; generate keys and start; open localhost:3000 and create
the org. Right: a terminal card (traffic-light dots, `~/capybara`, copy button) with **the real
commands the current site already shows** (the `.env` generation block from
`components/Sections.tsx` and `docker compose up -d`), followed by `✓ kernel ready ✓ web ready`
and `→ http://localhost:3000`. Copy copies the commands only.

### Footer

Keep the existing pixel wordmark footer, refined: a fading Bayer dither strip above, the 5x7
`CAPYBARA` wordmark across the width in a subtle gradient (dark: `#1c1c1a` → `#121211`; light: the
current light values), then a rule and a row with the small orange logo, `capybarahq.com · Apache-2.0`
and links (Docs, Plugin marketplace, Changelog, Discussions, GitHub).

## Responsive behaviour

Breakpoints follow the current site. At medium widths the highlight and plugin grids drop to two
columns and the architecture stacks entry points / boundary / resources vertically. At compact widths:

- the hero title wraps and the buttons stack full width;
- the product frame keeps its desktop layout scaled down to fit the width (CSS transform on a fixed
  1056px canvas), with the right panel hidden below about 720px. A phone-shaped replica is not
  built; the frame stays recognisably the product;
- the highlight, download and plugin grids become one column, and the self-host columns stack.

Before the PR is ready, render each section at 1440, 900 and 390 widths in both themes and both
languages and attach the screenshots to the PR.

## What changes in the repo

- `components/`: replace `Hero`, `ProductPreview`, `DemoSidebar`, `PluginWorkspace`, `OverviewMap`
  and the bodies in `Sections.tsx` with the new sections. Suggested split: `Hero.tsx`,
  `demo/` (`DemoFrame`, `DemoSidebar`, `DemoChat`, `DemoPanel`, `PluginStrip`, `timeline.ts`),
  `Highlights.tsx`, `Architecture.tsx`, `Plugins.tsx`, `Downloads.tsx`, `SelfHost.tsx`, `Footer.tsx`.
  The builder may choose the split.
- `components/icons.tsx`: add the line icons the mockup uses (lucide-style 24px strokes).
- `content/types.ts`, `zh.ts`, `en.ts`: new, much smaller dictionaries; drop keys the page no longer
  uses (pre-0.1.0, no compatibility).
- `lib/downloads.ts` (new): the client version and asset URLs in one place, so a release bump is a
  one-line change.
- `app/globals.css`: restyle; add a product-token block scoped to the demo frame.
- `README.md`: update the description of the walkthrough.

## Calls made after the builder check

Settled by the designer, not the maintainer; check while reading: the plugin strip IDs and step
mapping, the curated plugin grid without official / community tags, the sidebar following the
product as shipped, and the Acme skill-count illustration being allowed.

## Calls left to the builder

- Exact animation timings and easing, as long as the whole loop is about 20 s and each step is
  readable.
- Component file split and CSS organisation.
- Icon drawing details, as long as they match the product's line-icon style.
- The en wording, within the sentence-case and no-slogan rules.
