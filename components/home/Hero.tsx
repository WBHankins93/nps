import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { ClockIcon, HomeIcon, PhoneIcon, ShieldIcon, StarIcon } from "@/components/site/icons";

/**
 * "Job plate" hero (docs/DESIGN_SYSTEM.md): a full-width real job photo with the
 * headline and actions on an ink plate pinned to its lower left. Calling is the
 * primary action.
 */
export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" id="top">
        <div className="hero-media">
          <Image
            src="/nps-newest-images/hero-background.jpg"
            alt="Sunlit pool water over a light plaster floor, framed by old brick coping and cobalt accent tiles"
            fill
            priority
            sizes="100vw"
            quality={55}
          />
        </div>
        <p className="hero-tag">A pool we look after · {BUSINESS.regionLabel}</p>
        <div className="wrap hero-inner">
          <div className="plate">
            <p className="plate-meta">
              <span>Weekly care · Repair · Renovation</span>
              <span>Licensed and insured</span>
            </p>
            {/* H1 carries the search keyword; the brand line leads the sub-copy. REBUILD_PLAN open question 6. */}
            <h1 id="hero-title">New Orleans pool service you don&apos;t have to think about.</h1>
            <p className="hero-sub">
              Enjoy your pool. Leave the work to us. Weekly and bi-weekly maintenance, equipment repair, and
              renovation guidance for homes across {BUSINESS.regionLabel}.
            </p>
            <div className="hero-ctas">
              <a className="btn btn--water" href={BUSINESS.phone.href}>
                <PhoneIcon />
                Call {BUSINESS.phone.display}
              </a>
              <Link className="btn btn--ghost" href="#quote">
                Get a free quote <span className="arr" aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="hero-note">Free consultation. You get a price before any work starts.</p>
          </div>
        </div>
        <div className="waterline" aria-hidden="true" />
      </section>

      <section className="trust" aria-label="Why you can trust us">
        <ul className="wrap trust-list">
          <li><ShieldIcon /><span><strong>Licensed and insured</strong></span></li>
          <li><HomeIcon /><span><strong>Trusted by {BUSINESS.familiesServed}</strong> NOLA families</span></li>
          <li>
            <StarIcon />
            <span>
              <strong>Rated {BUSINESS.googleReviews.rating} on Google</strong>{" "}
              <a href={BUSINESS.googleReviews.url} target="_blank" rel="noopener noreferrer">See reviews</a>
            </span>
          </li>
          <li><ClockIcon /><span><strong>{BUSINESS.hours.display}</strong></span></li>
        </ul>
      </section>
    </>
  );
}
