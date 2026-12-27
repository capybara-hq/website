/**
 * Checks a contributor's environment (`pnpm doctor:env`; plain `pnpm doctor` is pnpm's own command).
 *
 *   node scripts/doctor.mjs [--json] [--fix]
 *
 * Runs before `pnpm install`, so it imports only Node built-ins.
 * `--fix` runs `pnpm install` when `deps` fails and installs `.githooks` when `git-hooks` fails.
 */
import { spawnSync } from "node:child_process";
import { lstatSync, readFileSync, readlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)).replace(/[\\/]+$/, "");
const REPO = "website";
const REMOTE_RE = new RegExp(
  `^(?:https://(?:[^@/]+@)?github\\.com/|git@github\\.com:|ssh://git@github\\.com/)capybara-hq/${REPO}(?:\\.git)?/?$`,
  "i",
);

function exec(cmd, args) {
  const r = spawnSync(cmd, args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  return { status: r.status ?? 1, stdout: r.stdout ?? "" };
}

function readText(relPath) {
  try {
    return readFileSync(join(root, relPath), "utf8");
  } catch {
    return null;
  }
}

function isSymlinkTo(relPath, target) {
  try {
    const p = join(root, relPath);
    return lstatSync(p).isSymbolicLink() && readlinkSync(p).replaceAll("\\", "/") === target;
  } catch {
    return false;
  }
}

function major(version) {
  return Number.parseInt(version.trim().replace(/^v/, ""), 10);
}

function findUpstream(raw) {
  const remotes = [];
  for (const line of raw.split("\n")) {
    const match = line.match(/^remote\.(.+)\.url\s+(.+)$/);
    if (match) remotes.push({ name: match[1], url: match[2].trim() });
  }
  const matches = remotes.filter((r) => REMOTE_RE.test(r.url));
  const hit = matches.find((r) => r.name === "origin") ?? matches[0];
  if (!hit) return null;
  return { remote: hit.name, fork: hit.name !== "origin" };
}

function checkNode() {
  const nodeMajor = major(process.version);
  const nodeOk = nodeMajor >= 22;
  return {
    id: "node",
    title: "Node.js >= 22",
    status: nodeOk ? "pass" : "fail",
    detail: `found ${process.version}`,
    ...(nodeOk ? {} : { fix: "Install Node.js 22 or 24 (for example with nvm, fnm or mise)." }),
  };
}

function checkPnpm() {
  const pnpm = exec("pnpm", ["--version"]);
  const pnpmOk = pnpm.status === 0 && major(pnpm.stdout) === 10;
  return {
    id: "pnpm",
    title: "pnpm 10",
    status: pnpmOk ? "pass" : "fail",
    detail: pnpm.status === 0 ? `found ${pnpm.stdout.trim()}` : "pnpm not found",
    ...(pnpmOk
      ? {}
      : { fix: "Install pnpm 10: corepack enable && corepack prepare pnpm@10 --activate" }),
  };
}

function checkDeps() {
  const installed = readText("node_modules/.pnpm/lock.yaml");
  const lock = readText("pnpm-lock.yaml");
  const depsOk = installed !== null && lock !== null && installed === lock;
  let detail = "node_modules differs from pnpm-lock.yaml";
  if (depsOk) detail = "node_modules matches pnpm-lock.yaml";
  else if (installed === null) detail = "dependencies are not installed";
  return {
    id: "deps",
    title: "Dependencies match the lockfile",
    status: depsOk ? "pass" : "fail",
    detail,
    ...(depsOk ? {} : { fix: "pnpm install" }),
  };
}

function checkSkillsLink() {
  const linkOk = isSymlinkTo(".claude/skills", "../.agents/skills");
  return {
    id: "skills-link",
    title: ".claude/skills symlink",
    status: linkOk ? "pass" : "fail",
    detail: linkOk
      ? ".claude/skills -> ../.agents/skills"
      : ".claude/skills is not a symlink to ../.agents/skills",
    ...(linkOk
      ? {}
      : {
          fix: "Run `git config core.symlinks true` and re-checkout the file: rm -rf .claude/skills && git checkout -- .claude/skills",
        }),
  };
}

function checkGitHooks() {
  const hooksPath = exec("git", ["config", "--get", "core.hooksPath"]);
  const hooksVal = hooksPath.stdout.trim();
  const hooksOk = hooksPath.status === 0 && hooksVal === ".githooks";
  let detail = "core.hooksPath is not set (.githooks are inactive)";
  if (hooksOk) detail = "core.hooksPath is .githooks";
  else if (hooksPath.status === 0 && hooksVal !== "") {
    detail = `core.hooksPath is "${hooksVal}", expected ".githooks"`;
  }
  return {
    id: "git-hooks",
    title: "Git branch-safety hooks",
    status: hooksOk ? "pass" : "fail",
    detail,
    ...(hooksOk ? {} : { fix: "node .githooks/install.mjs --force" }),
  };
}

function checkRemotes() {
  const remotes = exec("git", ["config", "--get-regexp", "^remote\\..*\\.url$"]);
  const upstream = findUpstream(remotes.stdout);
  let detail = `no remote points to github.com/capybara-hq/${REPO}`;
  if (upstream !== null) {
    detail = upstream.fork
      ? `fork clone; upstream is "${upstream.remote}"`
      : 'main repository; upstream is "origin"';
  }
  return {
    id: "remotes",
    title: "Upstream remote",
    status: upstream !== null ? "pass" : "fail",
    detail,
    ...(upstream === null
      ? { fix: `git remote add upstream https://github.com/capybara-hq/${REPO}.git` }
      : {}),
  };
}

function checkGitIdentity() {
  const name = exec("git", ["config", "user.name"]);
  const email = exec("git", ["config", "user.email"]);
  const identityOk =
    name.status === 0 &&
    name.stdout.trim() !== "" &&
    email.status === 0 &&
    email.stdout.trim() !== "";
  return {
    id: "git-identity",
    title: "Git identity",
    status: identityOk ? "pass" : "fail",
    detail: identityOk
      ? `${name.stdout.trim()} <${email.stdout.trim()}>`
      : "git user.name or user.email is not set",
    ...(identityOk
      ? {}
      : {
          fix: 'git config --global user.name "Your Name" && git config --global user.email "you@example.com"',
        }),
  };
}

function checkGh() {
  const ghVersion = exec("gh", ["--version"]);
  const ghAuth = ghVersion.status === 0 ? exec("gh", ["auth", "status"]) : null;
  const ghOk = ghAuth !== null && ghAuth.status === 0;
  let detail = "gh is not logged in";
  if (ghAuth === null) detail = "gh not installed";
  else if (ghOk) detail = "gh is authenticated";
  return {
    id: "gh",
    title: "GitHub CLI logged in",
    status: ghOk ? "pass" : "warn",
    detail,
    ...(ghOk
      ? {}
      : {
          fix:
            ghAuth === null
              ? "Install the GitHub CLI (https://cli.github.com), then run `gh auth login`."
              : "gh auth login",
        }),
  };
}

function runDoctor() {
  return [
    checkNode(),
    checkPnpm(),
    checkDeps(),
    checkSkillsLink(),
    checkGitHooks(),
    checkRemotes(),
    checkGitIdentity(),
    checkGh(),
  ];
}

function printReport(checks, json) {
  const ok = checks.every((c) => c.status !== "fail");
  if (json) {
    console.log(JSON.stringify({ ok, checks }, null, 2));
    return ok ? 0 : 1;
  }
  for (const c of checks) {
    console.log(`${c.status.toUpperCase().padEnd(4)} ${c.title}: ${c.detail}`);
    if (c.fix !== undefined) console.log(`     fix: ${c.fix}`);
  }
  const count = (s) => checks.filter((c) => c.status === s).length;
  console.log(
    `\n${ok ? "OK" : "NOT OK"}: ${count("pass")} passed, ${count("fail")} failed, ${count("warn")} warnings, ${count("skip")} skipped`,
  );
  return ok ? 0 : 1;
}

const args = process.argv.slice(2);
const json = args.includes("--json");
let checks = runDoctor();
if (args.includes("--fix")) {
  let fixed = false;
  if (
    checks.some((c) => c.id === "pnpm" && c.status === "pass") &&
    checks.some((c) => c.id === "deps" && c.status === "fail")
  ) {
    console.error("Running pnpm install ...");
    spawnSync("pnpm", ["install"], { cwd: root, stdio: ["ignore", json ? 2 : 1, 2] });
    fixed = true;
  }
  if (checks.some((c) => c.id === "git-hooks" && c.status === "fail")) {
    console.error("Installing Git hooks (.githooks) ...");
    spawnSync(process.execPath, [".githooks/install.mjs", "--force"], {
      cwd: root,
      stdio: ["ignore", json ? 2 : 1, 2],
    });
    fixed = true;
  }
  if (fixed) checks = runDoctor();
}
process.exitCode = printReport(checks, json);
