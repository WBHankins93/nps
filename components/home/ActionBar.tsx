'use client';

import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/business";
import { PhoneIcon } from "@/components/site/icons";

/**
 * Phone-only bar with Call and Free quote. It appears once the hero's own buttons
 * scroll away and hides again over the quote section, where it would be redundant.
 */
export default function ActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const quote = document.getElementById("quote");
    if (!hero || !quote) return;
    const seen = { hero: true, quote: false };
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) seen.hero = e.isIntersecting;
        if (e.target === quote) seen.quote = e.isIntersecting;
      }
      setShow(!seen.hero && !seen.quote);
    });
    observer.observe(hero);
    observer.observe(quote);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`nps action-bar${show ? " show" : ""}`} aria-hidden={!show}>
      <a className="btn btn--primary" href={BUSINESS.phone.href} tabIndex={show ? 0 : -1}>
        <PhoneIcon />
        Call
      </a>
      <a className="btn btn--ghost-dark" href="#quote" tabIndex={show ? 0 : -1}>Free quote</a>
    </div>
  );
}
