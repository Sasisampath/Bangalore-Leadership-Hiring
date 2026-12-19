import Image from "next/image";
import { JAZZCLUB_URL } from "@/data/site";
import "./site-header.css";

// Sticky header: JazzHQ logo, "Jazz Updates" label, Join JazzClub CTA.
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <Image className="site-header__logo" src="/assets/logo/jazzhq.svg" alt="JazzHQ" width={132} height={21} priority />
          <span className="site-header__label">Jazz Updates</span>
        </div>
        <a className="site-header__cta" href={JAZZCLUB_URL} target="_blank" rel="noopener noreferrer">
          Join JazzClub
        </a>
      </div>
    </header>
  );
}
