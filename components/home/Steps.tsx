export default function Steps() {
  return (
    <section className="section" aria-labelledby="steps-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker">How it works</p>
          <h2 id="steps-title">Getting started takes one visit</h2>
        </div>
        <ol className="steps">
          <li>
            <h3>Tell us about your pool</h3>
            <p>Send the form or call. Size, equipment, and what&apos;s bothering you is plenty to start.</p>
          </li>
          <li>
            <h3>We come take a look</h3>
            <p>A free consultation at your home. You get a clear price before any work begins.</p>
          </li>
          <li>
            <h3>You&apos;re on the route</h3>
            <p>Weekly or bi-weekly visits from then on, and the same team when anything needs fixing.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
