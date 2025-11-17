import React from 'react'

const hobbies = [
  { title: "Coding", desc: "Building web apps, learning new libraries and solving problems." },
  { title: "Reading", desc: "Fiction & tech blogs to stay inspired and up-to-date." },
  { title: "Photography", desc: "Capturing everyday moments and landscapes." },
]

export default function Hobbies() {
  return (
    <section className="card" id="hobbies">
      <h2>Hobbies & Interests</h2>
      <div className="grid">
        {hobbies.map((h) => (
          <div key={h.title}>
            <h3>{h.title}</h3>
            <p>{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
