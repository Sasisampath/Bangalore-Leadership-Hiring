# Vacancy verification

Verified: **19 December 2026** (reel dataset approved 18 December 2026).
Primary dataset: `reels/jazzhq-updates/src/editions/bangalore-leadership-2026-12/companies.json`, as the brief requires when the reel project has a verified file. Role order follows the reel's `links.md`.

## Differences from the preliminary table in the brief

| Preliminary | Reel dataset (used) | Why |
|---|---|---|
| Nreach, VP Engineering | **Xoxoday**, VP Engineering | Nreach Online Services Pvt Ltd is the legal entity. The listings and careers page say Xoxoday. |
| Aviate (Recruiter), CTO, 15–17 yrs | **Xoxoday**, Chief Technology Officer, 15–17 yrs | Aviate's listing was LinkedIn-only and did not name the employer. Xoxoday's own board has the CTO role. No recruiter listing remains. |
| SurveyMonkey, Director, Engineering | Director, Engineering **- Market Research** | Official title has the suffix. |
| Wipro, VP & GM Technology, GenAI and Agentic AI | VP & GM Technology **(Gen AI, Agentic AI)** | Official title. |

## Evidence (re-checked 19 Dec 2026)

| # | Company / role | Evidence |
|---|---|---|
| 1 | Cognition, Regional Sales Director, Majors (India) | Ashby public job-board API: listed, Bangalore, not remote, published 2026-12-14. Employer listing page 200. |
| 2 | Xoxoday, VP Engineering | Employer Keka board page 200. Body shows title, "10-13", Bangalore, Full-Time. |
| 3 | Xoxoday, Chief Technology Officer | Employer Keka board page 200. Body shows title, "15-17", Bangalore, Full-Time. |
| 4 | SurveyMonkey, Director, Engineering - Market Research | Ashby API: listed, Bengaluru, published 2026-12-08. Careers page 200. |
| 5 | Uniphore, VP, Product Engineering | Workday job API: title, "India - Bangalore", start date 2026-12-10, `canApply: true`. |
| 6 | Wipro, VP & GM Technology (Gen AI, Agentic AI) | Employer page 200: title, Bengaluru, posting start 12/2/26, "20+ years". |

Every `applicationUrl` is the employer's own listing page (as in the reel's `links.md`), not an aggregator. Run `npm run validate:links` to repeat the HTTP check (`docs/LINK_VALIDATION.md`).

## Limits

- HTTP 200 proves a page loads, not that the vacancy is open. Roles can close at any time. Re-run the check on the day of publishing.
- Experience figures are shown as the employer states them (header field or listing text).
- Role summaries paraphrase each listing. No salary, perk or requirement beyond the listing is stated.
