// Live link check: every applicationUrl and sourceUrl must return HTTP 2xx.
// Writes docs/LINK_VALIDATION.md. Usage: npm run validate:links
import { readFileSync, writeFileSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const edition = JSON.parse(readFileSync(join(root, "src/data/editions/bangalore-2026-12.json"), "utf8"));
const urls = [...new Set(edition.roles.flatMap((r) => [r.applicationUrl, r.sourceUrl]))];
const run = promisify(execFile);
// curl, not fetch(): some employer sites (Wipro, Workday) bot-block Node's TLS fingerprint but serve curl and browsers.
const UA = "Mozilla/5.0";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function check(url) {
  const started = Date.now();
  let last;
  // Retry rate limits (429) with backoff; anything else is final.
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const { stdout } = await run("curl", ["-s", "-L", "-o", "/dev/null", "-m", "25", "-A", UA, "-w", "%{http_code} %{url_effective}", url]);
      const [code, ...rest] = stdout.trim().split(" ");
      const status = Number(code);
      last = { url, status, ok: status >= 200 && status < 300, rateLimited: status === 429, finalUrl: rest.join(" "), ms: Date.now() - started };
    } catch (e) {
      last = { url, status: 0, ok: false, finalUrl: "", ms: Date.now() - started, error: String(e.code ?? e.message) };
    }
    if (!last.rateLimited) return last;
    await sleep(2000 * (attempt + 1));
  }
  return last;
}

// Sequential: parallel bursts trigger rate limits on employer sites.
const results = [];
for (const u of urls) { results.push(await check(u)); await sleep(1500); }
const byUrl = Object.fromEntries(results.map((r) => [r.url, r]));
const stamp = new Date().toISOString();
const cell = (u) => { const r = byUrl[u]; return `${r.ok ? "✅" : r.rateLimited ? "⚠️ rate-limited (inconclusive)" : "❌"} ${r.status || r.error}`; };

const lines = [
  "# Application link validation",
  "",
  `Checked: ${stamp} · Edition: ${edition.slug}`,
  "",
  "HTTP check only: a 2xx proves the page loads, not that the vacancy is open. Ashby is also checked against its public job-board API and Workday against its job API (see docs/VERIFICATION.md).",
  "",
  "| # | Company | Role | Application URL (View opportunity) | Source URL |",
  "|---|---|---|---|---|",
  ...edition.roles.map((r, i) => `| ${i + 1} | ${r.company} | ${r.designation} | ${cell(r.applicationUrl)} <br><${r.applicationUrl}> | ${cell(r.sourceUrl)} |`),
  "",
];
writeFileSync(join(root, "docs/LINK_VALIDATION.md"), lines.join("\n"));
results.forEach((r) => console.log(`${r.ok ? "OK  " : r.rateLimited ? "WARN" : "FAIL"} ${r.status || r.error} ${r.url}`));
// Rate-limited responses are inconclusive, not broken links.
process.exit(results.some((r) => !r.ok && !r.rateLimited) ? 1 : 0);
