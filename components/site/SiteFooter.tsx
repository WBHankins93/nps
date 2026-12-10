import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="nps site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Image src="/logo.png" alt="" width={56} height={56} />
            <p>
              Pool maintenance, equipment repair, and renovation guidance for homes across {BUSINESS.regionLabel}.
              Licensed and insured.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              <li><Link href="/services">Weekly maintenance</Link></li>
              <li><Link href="/services">Equipment repair</Link></li>
              <li><Link href="/services">Renovation guidance</Link></li>
              <li><Link href="/gallery">Our work</Link></li>
            </ul>
          </div>
          <div>
            <h2>Customers</h2>
            <ul>
              <li><a href={BUSINESS.customerPortalUrl} target="_blank" rel="noopener noreferrer">Customer portal (Skimmer)</a></li>
              <li><a href={BUSINESS.googleReviews.url} target="_blank" rel="noopener noreferrer">Leave a Google review</a></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a></li>
              <li><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
              <li>{BUSINESS.hours.display}</li>
              <li>Serving {BUSINESS.regionLabel}</li>
            </ul>
          </div>
        </div>
        <div className="foot-legal">
          <span>© {year} {BUSINESS.name}</span>
          <span>{BUSINESS.serviceAreas.join(" · ")}</span>
        </div>
      </div>
    </footer>
  );
}
