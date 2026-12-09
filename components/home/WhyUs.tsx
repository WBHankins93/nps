import { BUSINESS } from "@/lib/business";
import { HomeIcon, MapPinIcon, PortalIcon, ReceiptIcon, ShieldIcon, WrenchIcon } from "@/components/site/icons";

// Every point is a confirmed fact (lib/business.ts) or existing site copy. No new claims.
const POINTS = [
  { icon: ShieldIcon, title: "Licensed and insured", body: "Fully licensed and insured, so the work at your home is covered." },
  { icon: HomeIcon, title: `Trusted by ${BUSINESS.familiesServed} NOLA families`, body: "Homeowners across the metro already leave their pools to us." },
  { icon: WrenchIcon, title: "One team for everything", body: "Weekly care, equipment repair, and renovation advice come from the people who already know your pool." },
  { icon: ReceiptIcon, title: "A price before any work", body: "Every job starts with a free consultation. You know the cost before we start." },
  { icon: PortalIcon, title: "Your account online", body: "Manage your service through our Skimmer customer portal." },
  { icon: MapPinIcon, title: "Local to the metro", body: `Routes across ${BUSINESS.serviceAreas.slice(0, -1).join(", ")}, and ${BUSINESS.serviceAreas.at(-1)}.` },
];

export default function WhyUs() {
  return (
    <section className="section section--coping" aria-labelledby="why-title">
      <div className="wrap why-grid">
        <div className="section-head">
          <p className="kicker">Why us</p>
          <h2 id="why-title">Why homeowners pick NOLA Pool Solutions</h2>
          <p className="lede">
            New Orleans heat, pollen, and summer storms are hard on a pool. Steady care from a team you can reach keeps
            it swimmable all year.
          </p>
        </div>
        <ul className="why-list">
          {POINTS.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
