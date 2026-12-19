import Image from "next/image";
import { SOCIAL_LINKS } from "@/data/site";
import { WORDMARK_SHAPES, WORDMARK_VIEWBOX, type WordmarkShape } from "./footer-wordmark-shapes";
import "./site-footer.css";

function Shape({ shape }: { shape: WordmarkShape }) {
  const isRing = shape.kind === "ring";
  const paint = isRing
    ? shape.paint === "stroke"
      ? { fill: "none", stroke: shape.color, strokeWidth: 2, strokeMiterlimit: 10 }
      : { fill: shape.color }
    : { className: "site-wordmark__letter" };
  if (shape.tag === "path") return <path d={shape.d} {...paint} />;
  if (shape.tag === "polygon") return <polygon points={shape.points} {...paint} />;
  return <circle cx={shape.cx} cy={shape.cy} r={shape.r} {...paint} />;
}

// JazzHQ footer: dark, logo + social, copyright, closing wordmark. Only approved destinations (social profiles).
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__main">
          <div>
            <Image className="site-footer__logo" src="/assets/logo/jazzhq-white.svg" alt="JazzHQ" width={160} height={26} />
            <p className="site-footer__follow">Follow us on</p>
            <ul className="site-footer__social" role="list">
              {SOCIAL_LINKS.map(({ href, icon, label }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in new tab)`}>
                    <Image src={icon} alt="" width={22} height={22} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <address className="site-footer__address">8 The Green Dover, Delaware 19901, United States</address>
        </div>

        <div className="site-footer__bottom">
          <p>Copyright © JazzHQ Inc. {new Date().getFullYear()}</p>
        </div>

        <div className="site-footer__wordmark-wrap" aria-hidden="true">
          <svg className="site-footer__wordmark" viewBox={WORDMARK_VIEWBOX} focusable="false">
            {WORDMARK_SHAPES.map((shape, i) => <Shape key={i} shape={shape} />)}
          </svg>
        </div>
      </div>
    </footer>
  );
}
