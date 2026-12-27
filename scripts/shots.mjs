// Renders the homepage at three widths, both themes and both languages, with reduced motion so the
// demo shows its final state, plus every width with JavaScript off (the static HTML before
// hydration). Fails if any page scrolls horizontally.
// Usage: pnpm dev -p 3100, then pnpm shots [baseUrl]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3100";
const widths = [1440, 900, 390];
const themes = ["dark", "light"];
const langs = ["zh", "en"];

mkdirSync("shots", { recursive: true });
const browser = await chromium.launch();
const overflow = [];

for (const width of widths) {
  for (const theme of themes) {
    for (const lang of langs) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
        colorScheme: theme,
      });
      await context.addInitScript(
        ([t, l]) => {
          localStorage.setItem("theme", t);
          localStorage.setItem("lang", l);
        },
        [theme, lang],
      );
      const page = await context.newPage();
      await page.goto(base, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const scroll = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      if (scroll > 0) overflow.push(`${width}-${theme}-${lang}: ${scroll}px`);
      await page.screenshot({ path: `shots/${width}-${theme}-${lang}.png`, fullPage: true });
      await context.close();
    }
  }
}

// Without JavaScript: the server-rendered page, which is also the first paint before hydration.
for (const width of widths) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  const scroll = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  if (scroll > 0) overflow.push(`${width}-nojs: ${scroll}px`);
  await page.screenshot({ path: `shots/${width}-nojs.png`, fullPage: true });
  await context.close();
}

await browser.close();
if (overflow.length) {
  console.error(`Horizontal overflow:\n${overflow.join("\n")}`);
  process.exit(1);
}
console.log(`ok: ${widths.length * (themes.length * langs.length + 1)} screenshots in shots/`);
