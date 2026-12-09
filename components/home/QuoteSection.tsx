import { BUSINESS } from "@/lib/business";
import QuoteForm from "./QuoteForm";

export default function QuoteSection() {
  return (
    <section className="section section--ink" id="quote" aria-labelledby="quote-title">
      <div className="wrap quote-grid">
        <div>
          <p className="kicker">Free quote</p>
          <h2 id="quote-title">Get a free quote</h2>
          <p className="lede">Tell us a little about your pool and we&apos;ll set up a free consultation.</p>
          <dl className="contact-list">
            <div>
              <dt>Call or text</dt>
              <dd><a className="big" href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></dd>
            </div>
            <div>
              <dt>Service hours</dt>
              <dd>{BUSINESS.hours.display}</dd>
            </div>
            <div>
              <dt>Service area</dt>
              <dd>{BUSINESS.serviceAreas.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
