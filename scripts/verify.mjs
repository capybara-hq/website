/**
 * Runs the local checks before pushing (`pnpm verify [--fast] [--json]`).
 *
 * `--fast` runs lint, code-size, typecheck and vitest unit tests. Without `--fast`, it also runs `pnpm build`.
 * `--json` prints only the report on stdout: `{ ok, checks: [{ id, title, status, detail }] }`,
 * the contract the shared contributing skill reads.
 */
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url)).replace(/[\\/]+$/, "");
const json = process.argv.includes("--json");
const fast = process.argv.includes("--fast");
// In --json mode stdout carries only the report; progress goes to stderr.
const say = (s) => (json ? console.error(s) : console.log(s));

function formatFailureReason(r) {
  if (r.error) return r.error.message;
  if (r.signal) return `signal ${r.signal}`;
  return `exit ${r.status}`;
}

const steps = [
  { id: "lint", title: "Lint", cmd: ["pnpm", "lint"] },
  { id: "code-size", title: "Code size", cmd: ["pnpm", "check:code-size"] },
  { id: "typecheck", title: "Typecheck", cmd: ["pnpm", "typecheck"] },
  { id: "test", title: "Tests", cmd: ["pnpm", "test"] },
];
if (!fast) steps.push({ id: "build", title: "Static build", cmd: ["pnpm", "build"] });

const checks = [];
for (const step of steps) {
  say(`\n==> ${step.title}: ${step.cmd.join(" ")}`);
  const [cmd, ...args] = step.cmd;
  const r = spawnSync(cmd, args, {
    cwd: root,
    encoding: "utf8",
    stdio: json ? "pipe" : "inherit",
    maxBuffer: 256 * 1024 * 1024,
  });
  const ok = r.status === 0;
  const tail = json
    ? `${r.stdout ?? ""}${r.stderr ?? ""}`.trimEnd().split("\n").slice(-20).join("\n")
    : "";
  const reason = formatFailureReason(r);
  checks.push({
    id: step.id,
    title: step.title,
    status: ok ? "pass" : "fail",
    detail: ok ? step.cmd.join(" ") : `${reason}${tail ? `\n${tail}` : ""}`,
  });
}

if (fast) {
  say("\nfast check only; run `pnpm verify` (or `pnpm build`) to test the static export");
}
say("");

const ok = checks.every((c) => c.status !== "fail");
if (json) {
  console.log(JSON.stringify({ ok, checks }, null, 2));
} else {
  for (const c of checks) {
    const detail = c.status === "fail" ? `\n${c.detail}` : ` (${c.detail})`;
    console.log(`${c.status.toUpperCase()} ${c.title}${detail}`);
  }
  const failed = checks.filter((c) => c.status === "fail").length;
  console.log(`\n${ok ? "OK" : "NOT OK"}: ${checks.length - failed} passed, ${failed} failed`);
}
process.exitCode = ok ? 0 : 1;
