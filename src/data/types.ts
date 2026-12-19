// Data model for one Jazz Updates leadership hiring edition.
// Add a new edition by adding a JSON file in src/data/editions/ and registering it in editions/index.ts.

export type LeadershipCategory = "C-Suite" | "VP" | "Director";
export type VacancyStatus = "open" | "closed" | "needs-review";
export type EmployerType = "employer" | "recruiter";

export interface LeadershipRole {
  id: string;
  company: string;
  /** "recruiter" marks a listing posted by a recruiter, not the hiring employer. */
  employerType: EmployerType;
  /** Required when employerType is "recruiter"; the card says "Posted by a recruiter". */
  recruiterNote?: string;
  designation: string;
  /** Exactly as the employer states it, e.g. "10–13 years". */
  experience: string;
  /** Lower bound in years; drives the experience filter only. */
  minYears: number;
  location: string;
  workMode: string | null;
  category: LeadershipCategory;
  function: string;
  description: string;
  /** The employer listing the "View opportunity" button opens. */
  applicationUrl: string;
  /** The page the vacancy was verified against. */
  sourceUrl: string;
  postedOn: string | null;
  verifiedOn: string;
  status: VacancyStatus;
}

export interface Edition {
  slug: string;
  edition: string;
  city: string;
  monthLabel: string;
  experienceRange: string;
  verifiedOn: string;
  sourceDataset: string;
  roles: LeadershipRole[];
}
