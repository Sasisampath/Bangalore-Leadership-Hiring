import type { LeadershipRole } from "@/data/types";
import { formatShortDate } from "@/lib/format";
import { ArrowUpRightIcon, BriefcaseIcon, LayersIcon, PinIcon } from "./icons";

export function OpportunityCard({ role, index }: { role: LeadershipRole; index: number }) {
  const place = [role.location, role.workMode].filter(Boolean).join(" · ");
  const isRecruiter = role.employerType === "recruiter";

  return (
    <article className="card">
      <div className="card__top">
        <span className="card__number">ROLE {String(index + 1).padStart(2, "0")}</span>
        <span className="card__category">{role.category}</span>
      </div>

      <p className="card__company">{role.company}{isRecruiter ? <span className="card__recruiter"> · Recruiter listing</span> : null}</p>
      <h3 className="card__title">{role.designation}</h3>
      {isRecruiter && role.recruiterNote ? <p className="card__note">{role.recruiterNote}</p> : null}
      {role.status !== "open" ? (
        <p className="card__flag" role="status">{role.status === "closed" ? "Listing closed" : "Needs review: could not be verified"}</p>
      ) : null}
      <p className="card__summary">{role.description}</p>

      <dl className="card__details">
        <div><BriefcaseIcon /><dt>Experience</dt><dd>{role.experience}</dd></div>
        <div><PinIcon /><dt>Location</dt><dd>{place}</dd></div>
        <div><LayersIcon /><dt>Function</dt><dd>{role.function}</dd></div>
      </dl>

      <div className="card__bottom">
        {role.postedOn ? <p className="card__meta">Posted {formatShortDate(role.postedOn)}</p> : null}
        <a
          className="btn btn--primary btn--block"
          href={role.applicationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View opportunity: ${role.designation} at ${role.company} (opens in new tab)`}
        >
          <span>View opportunity</span>
          <ArrowUpRightIcon size={18} />
        </a>
      </div>
    </article>
  );
}
