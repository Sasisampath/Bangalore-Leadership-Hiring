import { JAZZCLUB_URL } from "@/data/site";

export function JazzClub() {
  return (
    <section className="community" aria-labelledby="community-title">
      <div>
        <span className="kicker">THE JAZZHQ COMMUNITY</span>
        <h2 id="community-title">Stay connected. Stay ahead.</h2>
        <p>
          Connect with technology professionals, founders and business leaders. Stay updated with relevant opportunities, industry insights and upcoming events.
        </p>
      </div>
      <a className="btn btn--yellow" href={JAZZCLUB_URL} target="_blank" rel="noopener noreferrer">
        Join JazzClub<span className="sr-only"> (opens in new tab)</span>
      </a>
    </section>
  );
}
