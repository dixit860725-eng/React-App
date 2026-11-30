import { useState } from 'react'

export default function Reserve({ courses }) {
  const [form, setForm] = useState({ name: '', email: '', course: courses[0].id })
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Replace with a real API call.
    setSent(true)
  }

  const chosen = courses.find((c) => c.id === form.course)

  return (
    <section className="section reserve" id="reserve">
      <h2>Reserve a spot</h2>
      {sent ? (
        <p className="confirmation" role="status">
          Thanks, {form.name}. We&rsquo;ll email {form.email} within a day to
          confirm your place on {chosen.name}, starting {chosen.next}.
        </p>
      ) : (
        <form onSubmit={submit}>
          <label>
            Your name
            <input name="name" value={form.name} onChange={update} required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" />
          </label>
          <label>
            Course
            <select name="course" value={form.course} onChange={update}>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.length}, {c.price})
                </option>
              ))}
            </select>
          </label>
          <p className="hint">Starts {chosen.next}. Pay on the dock, not online.</p>
          <button className="button" type="submit">Request my place</button>
        </form>
      )}
    </section>
  )
}
