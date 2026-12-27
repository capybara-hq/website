# AGENTS.md

Capybara website: the source of [capybarahq.com](https://capybarahq.com), the bilingual (Simplified
Chinese and English) marketing and product tour site for [Capybara](https://github.com/capybara-hq/core).
Next.js App Router exported as static files (`output: "export"`), deployed on Vercel, TypeScript,
pnpm, Apache-2.0.

Skills in `.agents/skills/` (`onboarding`, `contributing`, `reviewing-prs`) are synced from
`capybara-hq/.github` (`.claude/skills` links there): edit them in `capybara-hq/.github` and run the
sync command, never in place.

## Repository map

| Path          | What it is                                                                                                                                                      |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/`        | Next.js App Router root (`layout.tsx`, `page.tsx`, `icon.svg`)                                                                                                  |
| `components/` | Page sections (`Hero`, `WorkspaceTour`, `Execution`, `Plugins`, `Architecture`, `Phone`, `Downloads`, `SelfHost`, …) and interactive DOM walkthroughs (`demo/`) |
| `content/`    | Bilingual site copy and tour definitions (`zh.ts`, `en.ts`, `journey.ts`, `types.ts`)                                                                           |
| `lib/`        | Pure presentation/data helpers (`architecture.ts`, `downloads.ts`, `execution.ts`, `plugins.ts`, `timeline.ts`) and their Vitest unit tests (`*.test.ts`)       |
| `styles/`     | Section stylesheets imported by `app/layout.tsx`                                                                                                                |
| `public/`     | Static assets: fonts, plugin icons, mobile/workspace screenshots, valley SVGs                                                                                   |
| `scripts/`    | Local asset/screenshot scripts (`shots.mjs`, `valley.mjs`) and dev tooling (`worktree.mjs`, `doctor.mjs`, `verify.mjs`)                                         |

## Rules

- **Static export only:** `next.config.ts` sets `output: "export"` (`out/`). Never add runtime API
  routes, Server Actions, dynamic `headers()` / `cookies()`, or runtime image optimization.
- **Bilingual parity and terminology:** keep `content/zh.ts` and `content/en.ts` aligned in structure
  and meaning (typed against `content/types.ts`). First-time visitors get Chinese when their browser
  prefers `zh`, English otherwise, with manual language override persisted client-side.
  - Chinese copy uses 平台 / 超级管理员 / 智能体, never 企业 or the Latin word `agent`.
  - English copy uses sentence case for headings, navigation and button labels, official spellings
    (`GitHub`, `OpenAI`, `MCP`), and end punctuation on paragraphs and question headings.
- **Language:** English for code, comments, identifiers and commit messages.
- **Formatting, linting and readability:** Biome (`biome.json`) enforces formatting, import
  organization, and strict lint rules with `--error-on-warnings`: no `any`, no non-null assertions
  (`!`), no nested ternaries, no unused code, template literals over concatenation, and max
  cognitive complexity of 25 per function. Source files under `app/`, `components/`, `content/`,
  `lib/`, and `scripts/` (excluding tests and `.d.ts`) are capped at 800 lines via
  `scripts/check-code-size.mjs` (existing oversized files in `scripts/code-size-baseline.json`
  cannot grow).
- **Tests:** pure logic lives in `lib/*.ts` with Vitest tests in `lib/*.test.ts` (no fixed sleeps,
  no per-test timeouts).

## Commands

```bash
pnpm install
pnpm dev             # local Next dev server on http://localhost:3000
pnpm lint            # biome check --error-on-warnings .
pnpm format          # biome check --write .
pnpm check:code-size # enforce 800-line file cap (scripts/check-code-size.mjs)
pnpm typecheck       # tsc --noEmit
pnpm test            # vitest run
pnpm build           # static export into out/
pnpm shots           # regenerate Playwright screenshots (scripts/shots.mjs)
pnpm doctor:env      # check environment (--json, --fix; use pnpm -s for clean JSON)
pnpm verify --fast   # quick local check: lint + code-size + typecheck + vitest (--json; without --fast also runs build)
pnpm wt:new <branch> # start a task worktree under .worktrees/ (`pnpm wt:prune` cleans merged ones)
```

## Branches, CI and commits

- The main checkout stays on `main`, enforced for all agents and terminals by `.githooks/`
  (`core.hooksPath`). Do all task work in a worktree: `pnpm wt:new <branch>`; after merge,
  `pnpm wt:rm <branch>` or `pnpm wt:prune`.
- Before pushing, run `pnpm verify` (`lint`, `check:code-size`, `typecheck`, `test` and `build`).
- Changes reach `main` only through pull requests; required statuses are `ci-ok` and `issue-linked`.
  Vercel deploys previews on PRs and production from `main`.
- Conventional Commits, body lines ≤ 100 characters.
