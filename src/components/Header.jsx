import React from 'react'

export default function Header({ fullName, tagline }) {
  return (
    <header className="header">
      <h1>{fullName}</h1>
      <p>{tagline}</p>
    </header>
  )
}
