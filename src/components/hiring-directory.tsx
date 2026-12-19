"use client";

import { useMemo, useState } from "react";
import type { Edition, LeadershipCategory } from "@/data/types";
import { formatLongDate } from "@/lib/format";
import { OpportunityCard } from "./opportunity-card";

type CategoryFilter = "all" | LeadershipCategory;
type ExperienceBand = "any" | "upto12" | "13to17" | "18plus";

const CATEGORY_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All roles" },
  { value: "C-Suite", label: "C-Suite" },
  { value: "VP", label: "VP" },
  { value: "Director", label: "Director" },
];

const BANDS: { value: ExperienceBand; label: string; test: (years: number) => boolean }[] = [
  { value: "any", label: "Any experience", test: () => true },
  { value: "upto12", label: "Up to 12 years", test: (y) => y <= 12 },
  { value: "13to17", label: "13–17 years", test: (y) => y >= 13 && y <= 17 },
  { value: "18plus", label: "18+ years", test: (y) => y >= 18 },
];

export function HiringDirectory({ edition }: { edition: Edition }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [band, setBand] = useState<ExperienceBand>("any");

  const total = edition.roles.length;
  const visible = useMemo(() => {
    const test = BANDS.find((b) => b.value === band)?.test ?? (() => true);
    // Keep each card's original number so it always matches the reel's order.
    return edition.roles
      .map((role, index) => ({ role, index }))
      .filter(({ role }) => (category === "all" || role.category === category) && test(role.minYears));
  }, [edition.roles, category, band]);

  const reset = () => { setCategory("all"); setBand("any"); };

  return (
    <section className="directory" id="directory" aria-labelledby="directory-title">
      <div className="directory__head">
        <h2 id="directory-title">Leadership opportunities in {edition.city}</h2>
        <p>Discover senior roles across technology, engineering and business leadership.</p>
      </div>

      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter by role level">
          {CATEGORY_FILTERS.map((f) => (
            <button key={f.value} type="button" aria-pressed={category === f.value} onClick={() => setCategory(f.value)}>
              {f.label}
            </button>
          ))}
        </div>
        <label className="select">
          <span className="sr-only">Filter by experience</span>
          <select value={band} onChange={(e) => setBand(e.target.value as ExperienceBand)}>
            {BANDS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
          </select>
        </label>
        <p className="count" aria-live="polite">Showing {visible.length} of {total} roles</p>
      </div>

      {visible.length > 0 ? (
        <div className="cards">
          {visible.map(({ role, index }) => <OpportunityCard key={role.id} role={role} index={index} />)}
        </div>
      ) : (
        <div className="empty">
          <p>No roles match these filters.</p>
          <button type="button" className="btn btn--outline" onClick={reset}>Show all roles</button>
        </div>
      )}

      <p className="directory__verified">
        Each listing was checked on the employer’s own careers page on {formatLongDate(edition.verifiedOn)}. Availability can change, so confirm on the employer’s page.
      </p>
    </section>
  );
}
