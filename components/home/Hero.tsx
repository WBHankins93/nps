import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { ClockIcon, HomeIcon, PhoneIcon, ShieldIcon, StarIcon } from "@/components/site/icons";

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{BUSINESS.regionLabel} · Licensed and insured</p>
            {/* H1 carries the search keyword; the brand line leads the sub-copy. REBUILD_PLAN open question 6. */}
            <h1 id="hero-title">New Orleans pool service you don&apos;t have to think about.</h1>
            <p className="hero-sub">
              Enjoy your pool. Leave the work to us. Weekly and bi-weekly maintenance, equipment repair, and
              renovation guidance for homes across {BUSINESS.regionLabel}.
            </p>
            <div className="hero-ctas">
              <Link className="btn btn--water" href="#quote">Get a free quote</Link>
              <a className="btn btn--ghost" href={BUSINESS.phone.href}>
                <PhoneIcon />
                Call {BUSINESS.phone.display}
              </a>
            </div>
            <p className="hero-note">Free consultation. You get a price before any work starts.</p>
          </div>
          <figure className="hero-photo">
            <Image
              src="/nps-newest-images/IMG_3_7004.jpg"
              alt="Freshly cleaned kidney-shaped pool with an attached spa and a dolphin tile mosaic"
              fill
              priority
              sizes="(max-width: 860px) 100vw, 48vw"
              quality={70}
            />
            <figcaption>One of the pools on our weekly route</figcaption>
          </figure>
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
