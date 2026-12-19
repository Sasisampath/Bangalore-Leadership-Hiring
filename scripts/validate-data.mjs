// Validates every edition file. Exits 1 on any error; exits 0 with warnings for roles that need review.
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "editions");
const CATEGORIES = ["C-Suite", "VP", "Director"];
const STATUSES = ["open", "closed", "needs-review"];
const EMPLOYER_TYPES = ["employer", "recruiter"];
const isIso = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const isHttps = (s) => { try { return new URL(s).protocol === "https:"; } catch { return false; } };
// Placeholder links must never ship.
const PLACEHOLDER = /(example\.(com|org)|localhost|#$|lorem|todo|tbd|placeholder)/i;

export function validateEdition(edition, name = edition?.slug ?? "edition") {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(`${name}: ${m}`);
  for (const k of ["slug", "edition", "city", "monthLabel", "experienceRange", "verifiedOn"]) {
    if (typeof edition[k] !== "string" || !edition[k]) err(`missing "${k}"`);
  }
  if (!isIso(edition.verifiedOn)) err("verifiedOn must be YYYY-MM-DD");
  if (!Array.isArray(edition.roles) || edition.roles.length === 0) { err("roles must be a non-empty array"); return { errors, warnings }; }

  const ids = new Set();
  edition.roles.forEach((r, i) => {
    const at = `${name} role ${i + 1} (${r?.id ?? "?"})`;
    const e = (m) => errors.push(`${at}: ${m}`);
    for (const k of ["id", "company", "designation", "experience", "location", "function", "description", "applicationUrl", "sourceUrl", "verifiedOn"]) {
      if (typeof r[k] !== "string" || !r[k].trim()) e(`missing "${k}"`);
    }
    if (ids.has(r.id)) e("duplicate id"); ids.add(r.id);
    if (!CATEGORIES.includes(r.category)) e(`category must be one of ${CATEGORIES.join(", ")}`);
    if (!STATUSES.includes(r.status)) e(`status must be one of ${STATUSES.join(", ")}`);
    if (!EMPLOYER_TYPES.includes(r.employerType)) e(`employerType must be one of ${EMPLOYER_TYPES.join(", ")}`);
    if (r.employerType === "recruiter" && !r.recruiterNote) e("recruiter listings need a recruiterNote naming that they are not the hiring employer");
    if (!Number.isInteger(r.minYears) || r.minYears <= 0) e("minYears must be a positive integer");
    else if (!r.experience?.startsWith(String(r.minYears))) e(`experience "${r.experience}" does not start with minYears ${r.minYears}`);
    if (r.postedOn !== null && !isIso(r.postedOn)) e("postedOn must be YYYY-MM-DD or null");
    if (!isIso(r.verifiedOn)) e("verifiedOn must be YYYY-MM-DD");
    if (r.workMode !== null && typeof r.workMode !== "string") e("workMode must be a string or null");
    for (const k of ["applicationUrl", "sourceUrl"]) {
      if (!isHttps(r[k])) e(`${k} must be an https URL`);
      else if (PLACEHOLDER.test(r[k])) e(`${k} looks like a placeholder`);
    }
    if (r.status !== "open") warnings.push(`${at}: status is "${r.status}", flag for review before publishing`);
  });
  return { errors, warnings };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let bad = 0;
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const { errors, warnings } = validateEdition(JSON.parse(readFileSync(join(dir, f), "utf8")), f);
    warnings.forEach((w) => console.warn("WARN ", w));
    errors.forEach((x) => console.error("ERROR", x));
    bad += errors.length;
    if (!errors.length) console.log(`OK    ${f}`);
  }
  process.exit(bad ? 1 : 0);
}
