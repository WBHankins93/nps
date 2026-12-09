import Link from "next/link";

// No prices until the owner sends real ones (REBUILD_PLAN open question 7).
// When they arrive, this becomes the plans table and links to /pricing.
export default function Pricing() {
  return (
    <section className="section section--coping" id="pricing" aria-labelledby="pricing-title">
      <div className="wrap pricing-grid">
        <div className="section-head">
          <p className="kicker">Pricing</p>
          <h2 id="pricing-title">How pricing works</h2>
          <p className="lede">
            Every pool is different, so we price after we&apos;ve seen yours. The consultation is free, and you agree to
            the price before the first visit.
          </p>
          <Link className="btn btn--primary" href="#quote">Book a free consultation</Link>
        </div>
        <dl className="price-facts">
          <div>
            <dt>What sets the price</dt>
            <dd>Pool size, your equipment, how many trees drop into it, and how often you want us there.</dd>
          </div>
          <div>
            <dt>Visit schedule</dt>
            <dd>Weekly or bi-weekly maintenance. We&apos;ll recommend one, and you choose.</dd>
          </div>
          <div>
            <dt>Repairs and renovation</dt>
            <dd>Quoted job by job after a look at the equipment or the space. No work starts without your OK.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
