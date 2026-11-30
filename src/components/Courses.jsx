export default function Courses({ courses }) {
  return (
    <section className="section" id="courses">
      <h2>Courses</h2>
      <ul className="course-list">
        {courses.map((c) => (
          <li key={c.id} className="course">
            <div className="course-main">
              <h3>{c.name}</h3>
              <p>{c.blurb}</p>
            </div>
            <dl className="course-meta">
              <div><dt>Length</dt><dd>{c.length}</dd></div>
              <div><dt>Price</dt><dd>{c.price}</dd></div>
              <div><dt>Next start</dt><dd>{c.next}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  )
}
