import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/site/icons";

// Inclusions are the existing /services copy, so nothing here is a new claim.
const SIDE = [
  {
    title: "Pool equipment repair",
    body: "Fast diagnostics and repairs for pumps, filters, heaters, salt systems, automation, and lighting.",
    checks: ["Pump and filter repair", "Automation and LED lighting", "Salt system maintenance", "Emergency repair service"],
    img: { src: "/equipment-repair.jpg", alt: "Pool pump, sand filter, and new plumbing installed beside a house" },
    cta: "See repair services",
  },
  {
    title: "Pool renovation guidance",
    body: "Straight advice on resurfacing, tile and coping, decks, water features, and energy-efficient upgrades.",
    checks: ["Resurfacing consultation", "Tile and coping replacement", "Energy-efficient upgrades"],
    img: { src: "/nps-images/IMG_1_2988.jpg", alt: "Raised spa with blue glass tile spilling into a pool behind a brick house" },
    cta: "See renovation guidance",
  },
];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Services</p>
          <h2 id="services-title">Pool services in Greater New Orleans</h2>
          <p className="lede">
            Most clients start with weekly maintenance. When something breaks, or the pool is due for an update, the
            same team handles it.
          </p>
        </div>
        <div className="services">
          <article className="svc svc--lead">
            <div className="svc-photo">
              <Image
                src="/nps-newest-images/IMG_3_6630.jpg"
                alt="Technician brushing a pool wall with a telescoping pole beside a checkered patio"
                fill
                sizes="(max-width: 860px) 100vw, 56vw"
                quality={70}
              />
            </div>
            <div className="svc-body">
              <h3>Weekly and bi-weekly pool maintenance</h3>
              <p>
                We keep the water balanced, the surfaces clean, and an eye on your equipment, so small problems get
                caught before they turn into green water or a dead pump.
              </p>
              <ul className="checks">
                {[
                  "Complete water chemistry testing",
                  "Skimming, brushing, and vacuuming",
                  "Filter cleaning and backwashing",
                  "Equipment inspection every visit",
                  "Detailed service reports",
                  "Seasonal openings and closings",
                ].map((c) => (
                  <li key={c}><CheckIcon />{c}</li>
                ))}
              </ul>
              <Link className="text-link" href="/services">See maintenance plans</Link>
            </div>
          </article>
          <div className="svc-stack">
            {SIDE.map((s) => (
              <article className="svc svc--side" key={s.title}>
                <div className="svc-photo">
                  <Image src={s.img.src} alt={s.img.alt} fill sizes="(max-width: 640px) 96px, 160px" quality={70} />
                </div>
                <div className="svc-body">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul className="checks">
                    {s.checks.map((c) => (
                      <li key={c}><CheckIcon />{c}</li>
                    ))}
                  </ul>
                  <Link className="text-link" href="/services">{s.cta}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
