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
```

Copy lives in `content/zh.ts` and `content/en.ts`. The workspace walkthrough is a DOM simulation
of an agent generating a financial report, opening the workbook preview, and sharing it through Slack.

For English site copy, use sentence case for headings, navigation, and button labels. Keep
official spellings such as GitHub, OpenAI, and MCP. Use end punctuation for paragraphs and
question headings.

## Contributing

Changes reach `main` through pull requests linked to an issue, like every capybara-hq repository.
See the [contributing guide](https://github.com/capybara-hq/.github/blob/main/CONTRIBUTING.md).

## License

Apache-2.0
