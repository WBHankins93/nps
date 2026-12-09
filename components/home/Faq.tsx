import { BUSINESS } from "@/lib/business";

const areas = `${BUSINESS.serviceAreas.slice(0, -1).join(", ")}, and ${BUSINESS.serviceAreas.at(-1)}`;

// Answers use only confirmed facts and existing site copy (SEO_REMEDIATION P2-1).
export const FAQS = [
  {
    q: "What areas do you serve?",
    a: `We service pools across ${BUSINESS.regionLabel}, including ${areas}. If you're not sure you're on a route, call ${BUSINESS.phone.display} and ask.`,
  },
  {
    q: "How often should my pool be serviced?",
    a: "We offer weekly and bi-weekly maintenance. After the free consultation we'll recommend a schedule for your pool, and you choose.",
  },
  {
    q: "What's included in a maintenance visit?",
    a: "Water chemistry testing and balancing, skimming, brushing, and vacuuming, filter cleaning and backwashing, an equipment inspection, and a service report.",
  },
  {
    q: "Do you repair pumps, filters, and heaters?",
    a: "Yes. We diagnose and repair pumps, filters, heaters, salt systems, automation, and lighting, including emergency repairs.",
  },
  {
    q: "Are you licensed and insured?",
    a: `Yes. ${BUSINESS.name} is fully licensed and insured.`,
  },
  {
    q: "How much does pool service cost?",
    a: "It depends on your pool's size, equipment, and how often you want service. The consultation is free, and you agree to a price before any work starts.",
  },
  {
    q: "How do I get a quote?",
    a: `Send the form on this page, call ${BUSINESS.phone.display}, or email ${BUSINESS.email}. Consultations are free.`,
  },
  {
    q: "What are your hours?",
    a: `${BUSINESS.hours.display}.`,
  },
];

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="section section--coping" id="faq" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap faq-grid">
        <div className="section-head">
          <p className="kicker">FAQ</p>
          <h2 id="faq-title">Questions we hear a lot</h2>
          <p className="lede">
            Anything else, call <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a> or send the form below.
          </p>
        </div>
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
