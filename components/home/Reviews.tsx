import { BUSINESS } from "@/lib/business";
import { StarIcon } from "@/components/site/icons";

// The four testimonials from the current site, unchanged (SEO_REMEDIATION P1-2).
// [BEN: confirm these are real customer quotes.] If not, replace them with real Google reviews.
export const TESTIMONIALS = [
  { quote: "They've been maintaining our pool for 2 years. Never had an issue, always on time, always professional.", author: "James R.", location: "Uptown New Orleans" },
  { quote: "Fixed our pump in one day when another company said it would take a week. Highly recommend!", author: "Lisa T.", location: "Lakeview" },
  { quote: "NOLA Pool Solutions transformed our green swamp into a crystal-clear oasis. Best decision we ever made!", author: "Sarah M.", location: "Metairie" },
  { quote: "Their renovation guidance was invaluable. Our backyard is now the envy of the neighborhood!", author: "Michael K.", location: "Garden District" },
];

export default function Reviews() {
  return (
    <section className="section section--ink" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">Reviews</p>
          <h2 id="reviews-title">What homeowners say</h2>
        </div>
        <div className="reviews">
          {TESTIMONIALS.map((t, i) => (
            <figure className={i === 0 ? "review review--lead" : "review"} key={t.author}>
              <div className="stars" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => <StarIcon key={i} />)}
              </div>
              <blockquote>{t.quote}</blockquote>
              <figcaption><strong>{t.author}</strong>, {t.location}</figcaption>
            </figure>
          ))}
        </div>
        <div className="reviews-foot">
          <a className="btn btn--ghost" href={BUSINESS.googleReviews.url} target="_blank" rel="noopener noreferrer">
            Read our Google reviews
          </a>
          <a className="text-link" href={BUSINESS.googleReviews.url} target="_blank" rel="noopener noreferrer">
            Leave a review
          </a>
        </div>
      </div>
    </section>
  );
}
