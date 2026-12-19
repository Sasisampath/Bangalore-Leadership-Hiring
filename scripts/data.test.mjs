import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateEdition } from "./validate-data.mjs";

const edition = JSON.parse(readFileSync(new URL("../src/data/editions/bangalore-2026-12.json", import.meta.url), "utf8"));

test("bangalore edition passes schema validation", () => {
  assert.deepEqual(validateEdition(edition).errors, []);
});

test("roles match the reel sequence, titles and experience", () => {
  assert.deepEqual(
    edition.roles.map((r) => [r.company, r.designation, r.experience]),
    [
      ["Cognition", "Regional Sales Director, Majors (India)", "8+ years"],
      ["Xoxoday", "VP Engineering", "10–13 years"],
      ["Xoxoday", "Chief Technology Officer", "15–17 years"],
      ["SurveyMonkey", "Director, Engineering - Market Research", "16+ years"],
      ["Uniphore", "VP, Product Engineering", "18+ years"],
      ["Wipro", "VP & GM Technology (Gen AI, Agentic AI)", "20+ years"],
    ],
  );
});

test("every role is open and no placeholder links remain", () => {
  for (const r of edition.roles) {
    assert.equal(r.status, "open", r.id);
    assert.doesNotMatch(r.applicationUrl, /example\.|localhost|#$/i, r.id);
  }
});

test("validator rejects a recruiter listing with no note and a bad URL", () => {
  const bad = structuredClone(edition);
  bad.roles[0].employerType = "recruiter";
  bad.roles[1].applicationUrl = "http://example.com/job";
  const { errors } = validateEdition(bad);
  assert.ok(errors.some((e) => e.includes("recruiterNote")));
  assert.ok(errors.some((e) => e.includes("applicationUrl")));
});
