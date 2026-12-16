# Capybara website

The source of [capybarahq.com](https://capybarahq.com), the website of
[Capybara](https://github.com/capybara-hq/core), the open-source enterprise AI agent platform.
The site introduces the platform, its plugin ecosystem, and deployment options in English and
Simplified Chinese. First-time visitors see Chinese when their browser prefers Chinese, and English
otherwise. The site remembers a manual language selection.

Deployed on Vercel from `main`; every pull request gets a preview deployment.

## Development

A Next.js App Router site exported as static files (`output: "export"`).

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # static site in out/
pnpm test    # unit tests of lib/
pnpm shots   # screenshots at 1440 / 900 / 390 into shots/ (needs pnpm dev -p 3100)
```

Copy lives in `content/zh.ts`, `content/en.ts` and `content/journey.ts`.
The workspace tour plays two scripted DOM sequences in `components/WorkspaceTour.tsx`.
The local peer workflow is a concept preview. The team tour links to real Capybara Web
screenshots with sample data and scripted replies.
Keep both locales in `public/workspace/` up to date when replacing captures.
The two phone sequences in `public/phone/` are compact Capybara Web renders of sample
conversations using the design system's ConversationPage, ToolGroup and ComposerBox.
File names encode locale, scenario (0 local, 1 server) and frame (0–4).
Plugin icons come from the corresponding capybara-hq/plugins packages.
Platform marks come from Devicon v2.16.0 (see `public/platform/LICENSE.txt`).

Run `node scripts/valley.mjs` to regenerate the day and night illustrations.

For English site copy, use sentence case for headings, navigation, and button labels. Keep
official spellings such as GitHub, OpenAI, and MCP. Use end punctuation for paragraphs and
question headings.

## Contributing

Changes reach `main` through pull requests linked to an issue, like every capybara-hq repository.
See the [contributing guide](https://github.com/capybara-hq/.github/blob/main/CONTRIBUTING.md).

## License

Apache-2.0
