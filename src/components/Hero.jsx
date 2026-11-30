// A sine-like wave made of alternating quadratic curves (period = 120px).
const wave =
  'M0 24' +
  Array.from({ length: 40 }, (_, i) => ` q 30 ${i % 2 ? 24 : -24} 60 0`).join('')

export default function Hero() {
  return (
    <section className="hero" id="top">
      <h1>Learn to sail in a weekend.</h1>
      <p className="lead">
        Small crews, a patient instructor in every boat, and a harbor that
        stays sheltered when the wind picks up.
      </p>
      <div className="hero-actions">
        <a className="button" href="#reserve">Reserve a spot</a>
        <a className="text-link" href="#courses">See courses</a>
      </div>
      <div className="wave" aria-hidden="true">
        <svg width="2400" height="48" viewBox="0 0 2400 48">
          <path d={wave} fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      </div>
    </section>
  )
}
