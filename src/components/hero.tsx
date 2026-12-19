import type { Edition } from "@/data/types";
import { JAZZCLUB_URL } from "@/data/site";
import { BriefcaseIcon, CalendarIcon, PinIcon } from "./icons";

export function Hero({ edition }: { edition: Edition }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="eyebrow"><i className="dot" aria-hidden="true" />JAZZ UPDATES / LEADERSHIP HIRING</div>
      <h1 id="hero-title">
        Your next <span>leadership opportunity</span> starts here.
      </h1>
      <p className="hero__lead">
        Explore curated senior leadership opportunities across AI, enterprise software and technology companies in {edition.city}.
      </p>
      <ul className="stats" role="list">
        <li><PinIcon size={16} />{edition.city}</li>
        <li><CalendarIcon size={16} />{edition.monthLabel}</li>
        <li><BriefcaseIcon size={16} />{edition.experienceRange}</li>
      </ul>
      <a className="btn btn--primary hero__explore" href="#directory">Explore opportunities</a>
      <div className="hero-community">
        <p>Want to stay updated with leadership opportunities and tech events?</p>
        <a className="btn btn--outline" href={JAZZCLUB_URL} target="_blank" rel="noopener noreferrer">
          Join JazzClub<span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
    </section>
  );
}
