/**
 * Enforces the maximum source file size (`MAX_FILE_LINES = 800`) with a shrinking baseline.
 *
 * Scans `app/`, `components/`, `content/`, `lib/`, and `scripts/` for `.ts`, `.tsx`, `.js`,
 * and `.mjs` files (excluding `*.test.*` and `*.d.ts`).
 *
 * Existing oversized files recorded in `scripts/code-size-baseline.json` may never grow beyond
 * their recorded line count, and new files may never exceed `MAX_FILE_LINES`.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url)).replace(/[\\/]+$/, "");
const SCAN_DIRS = ["app", "components", "content", "lib", "scripts"];
const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".mjs"]);
const BASELINE_PATH = join(ROOT, "scripts", "code-size-baseline.json");
const MAX_FILE_LINES = 800;

function isIncludedFile(name) {
  if (!SOURCE_EXTENSIONS.has(extname(name))) return false;
  if (name.endsWith(".d.ts")) return false;
  if (/\.test\.[^.]+$/.test(name)) return false;
  return true;
}

function collectFiles(dir, out) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, out);
    } else if (entry.isFile() && isIncludedFile(entry.name)) {
      out.push(full);
    }
  }
}

function countLines(filePath) {
  const content = readFileSync(filePath, "utf8");
  if (content.length === 0) return 0;
  const lines = content.split("\n");
  return content.endsWith("\n") ? lines.length - 1 : lines.length;
}

function loadBaseline() {
  if (!existsSync(BASELINE_PATH)) return {};
  return JSON.parse(readFileSync(BASELINE_PATH, "utf8"));
}

function run() {
  const baseline = loadBaseline();
  const files = [];
  for (const dir of SCAN_DIRS) collectFiles(join(ROOT, dir), files);
  files.sort();

  const seen = new Set();
  const failures = [];
  const baselined = [];

  for (const full of files) {
    const rel = relative(ROOT, full).replaceAll("\\", "/");
    seen.add(rel);
    const lines = countLines(full);
    const limit = baseline[rel];

    if (lines <= MAX_FILE_LINES) {
      if (limit !== undefined) {
        failures.push(
          `${rel}: ${lines} lines (now <= ${MAX_FILE_LINES}); remove stale entry from scripts/code-size-baseline.json`,
        );
      }
      continue;
    }

    if (limit === undefined) {
      failures.push(`${rel}: ${lines} lines exceeds the ${MAX_FILE_LINES}-line limit`);
    } else if (lines > limit) {
      failures.push(
        `${rel}: ${lines} lines grew past baseline of ${limit} (limit: ${MAX_FILE_LINES})`,
      );
    } else {
      baselined.push(`${rel}: ${lines}/${limit} lines (baselined)`);
    }
  }

  for (const rel of Object.keys(baseline)) {
    if (!seen.has(rel)) {
      failures.push(
        `${rel}: file not found; remove stale entry from scripts/code-size-baseline.json`,
      );
    }
  }

  if (failures.length > 0) {
    console.error("Code size check failed:");
    for (const msg of failures) console.error(`  - ${msg}`);
    process.exitCode = 1;
    return;
  }

  console.log(
    `Code size check passed (${files.length} files scanned, max ${MAX_FILE_LINES} lines${
      baselined.length > 0 ? `, ${baselined.length} baselined` : ""
    }).`,
  );
}

run();
