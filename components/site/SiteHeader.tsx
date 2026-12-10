import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/business";
import { PhoneIcon } from "./icons";
import MobileNav from "./MobileNav";

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Our work" },
  { href: "/#area", label: "Service area" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="nps site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="wrap">
        <Link className="brand" href="/" aria-label={`${BUSINESS.name} home`}>
          <Image src="/logo.png" alt="" width={48} height={48} priority />
          <span>{BUSINESS.name}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a>
          <Link className="btn btn--primary" href="/#quote">Get a free quote</Link>
          <a className="icon-call" href={BUSINESS.phone.href} aria-label={`Call ${BUSINESS.phone.display}`}>
            <PhoneIcon />
          </a>
          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
