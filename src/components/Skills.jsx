import React from 'react'

const skills = ["JavaScript", "React", "CSS / Responsive design"]

export default function Skills() {
  return (
    <section className="card" id="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  )
}
