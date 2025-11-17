import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Hobbies from './components/Hobbies'
import Skills from './components/Skills'

export default function App() {
  return (
    <div className="container">
      <Header fullName="Mohamed Shanid P" tagline="Aspiring Full-Stack Developer" />
      <main>
        <About />
        <Hobbies />
        <Skills />
      </main>
      <footer className="footer">
        <p>Made with ❤️ — Customize this portfolio and deploy on Vercel or Netlify.</p>
      </footer>
    </div>
  )
}
