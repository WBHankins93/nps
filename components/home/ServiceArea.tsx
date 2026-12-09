import { BUSINESS } from "@/lib/business";

// Cities are the confirmed service areas. The neighborhoods are all inside New Orleans
// and come from the existing site copy. Westbank stays out until the owner confirms it.
const NEIGHBORHOODS = ["Uptown", "Garden District", "Lakeview"];

export default function ServiceArea() {
  const places = [...BUSINESS.serviceAreas, ...NEIGHBORHOODS];
  return (
    <section className="section" id="area" aria-labelledby="area-title">
      <div className="wrap area-grid">
        <div className="section-head">
          <p className="kicker">Service area</p>
          <h2 id="area-title">Where we work</h2>
          <p className="lede">
            Pool service for homes across {BUSINESS.regionLabel}: {BUSINESS.serviceAreas.slice(0, -1).join(", ")}, and{" "}
            {BUSINESS.serviceAreas.at(-1)}, from Uptown to the Northshore. Not sure you&apos;re on a route? Call and ask.
          </p>
          <a className="text-link" href={BUSINESS.phone.href}>Call {BUSINESS.phone.display}</a>
        </div>
        {/* Styled after the blue-and-white tile street names set into New Orleans sidewalks. */}
        <ul className="plaques" aria-label="Cities and neighborhoods we serve">
          {places.map((p) => (
            <li className="plaque" key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
