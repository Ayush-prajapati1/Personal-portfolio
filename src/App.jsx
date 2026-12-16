import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronDown, Download, Mail, MapPin, Menu, Volume2, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiCodechef, SiCodeforces, SiLeetcode } from 'react-icons/si'
import { profiles, email, projects, skills } from './profile'
import { Sky, Sound } from './Sky'
import { useMusic } from './useMusic'
import Contact from './Contact'
import portrait from './assets/profile.jpeg'
import covers from './assets/projects.webp'
import toolkit from './assets/toolkit.webp'
import './App.css'

const sections = ['Home', 'Projects', 'About', 'Skills', 'Contact']

function Header({ music }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const elements = sections.map(name => document.getElementById(name.toLowerCase()))
    function update() {
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4
      const current = elements.findLast(section => section.getBoundingClientRect().top <= innerHeight * 0.34)
      setActive(atEnd ? 'contact' : current?.id ?? 'home')
      setScrolled(scrollY > 32)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setMenuOpen(false)
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggle.current.focus()
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [menuOpen])

  return (
    <header ref={header} className={scrolled || menuOpen ? 'solid' : ''}>
      <div className="wrap nav-row">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <img src="./avatar.svg" width="44" height="44" alt="" />
          <span>Ayush<span className="gold">.</span></span>
        </a>
        <div className="nav-actions">
          {music.on && active !== 'home' && (
            <button className="mute" onClick={music.toggle} aria-label="Mute background music" title="Mute background music">
              <Volume2 size={19} />
            </button>
          )}
          <a className="resume" download href="./Ayush-Resume.pdf" onClick={() => setMenuOpen(false)}>
            Resume <Download size={17} strokeWidth={2.2} />
          </a>
        </div>
        <button className="menu-button" ref={toggle} aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="navigation"
          onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={menuOpen ? 'open' : ''}>
          {sections.map(label => {
            const id = label.toLowerCase()
            return (
              <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}>{label}</a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

function Hero({ music }) {
  return (
    <section className="hero" id="home" aria-labelledby="intro">
      <Sky />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="availability"><span />Available for work</div>
          <h1 id="intro">Hi, I’m <span className="gold">Ayush.</span></h1>
          <p className="role">Full-Stack Developer<span className="cursor" aria-hidden="true" /></p>
          <p className="bio">I build web apps with React and Node.js. I’ve also solved 500+ coding problems across three platforms.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <ArrowDown size={19} /></a>
            <a className="button secondary" href="#contact">Get in touch <ArrowUpRight size={19} /></a>
          </div>
        </div>
      </div>
      <div className="wrap hero-bottom">
        <div className="socials">
          <a href={profiles.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profiles.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={profiles.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><SiLeetcode /></a>
          <a href={'mailto:' + email} aria-label="Email Ayush"><Mail /></a>
        </div>
        <a href="#projects" aria-label="Scroll to projects" className="scroll-cue">
          <svg viewBox="0 0 20 18" width="22" height="20" fill="currentColor" aria-hidden="true">
            <path id="chevron" d="M1 0h3v2h3v2h6V2h3V0h3v4h-3v2h-3v2H7V6H4V4H1Z" />
            <use href="#chevron" y="9" />
          </svg>
        </a>
        <Sound {...music} />
      </div>
    </section>
  )
}

function SectionTitle({ children }) {
  return <h2><span aria-hidden="true" className="spark" />{children}</h2>
}

function Projects() {
  return (
    <section id="projects" className="wrap chapter">
      <div className="project-heading reveal">
        <SectionTitle>Selected projects</SectionTitle>
        <a className="link" href={profiles.github + '?tab=repositories'} target="_blank" rel="noreferrer">
          All on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="projects">
        {projects.map(({ name, description, tools, repo, demo }, index) => (
          <article key={repo} className="project reveal" style={{ '--delay': (index * 90) + 'ms' }}>
            <a className="cover" href={profiles.github + '/' + repo} target="_blank" rel="noreferrer"
              aria-label={'Open ' + name + ' on GitHub'}>
              <img src={covers} alt="" loading="lazy" style={{ objectPosition: 'center ' + index * 50 + '%' }} />
            </a>
            <h3>{name}</h3>
            <p>{description}</p>
            <ul className="stack">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <div className="project-links">
              <a className="link" href={profiles.github + '/' + repo} target="_blank" rel="noreferrer">
                <FaGithub size={18} /> Source code
              </a>
              {demo && <a className="link gold" href={demo} target="_blank" rel="noreferrer">
                Live demo <ArrowUpRight size={18} />
              </a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const ratings = [
  ['LeetCode', <SiLeetcode />, '1676'],
  ['CodeChef', <SiCodechef />, '1456'],
  ['Codeforces', <SiCodeforces />, '1116'],
]

function About() {
  return (
    <section id="about" className="wrap chapter about">
      <figure className="portrait reveal">
        <img src={portrait} alt="Ayush" width="908" height="894" loading="lazy" />
        <figcaption><MapPin size={16} /> Ghaziabad, India</figcaption>
      </figure>
      <div className="about-copy reveal">
        <SectionTitle>About me</SectionTitle>
        <p>I’m a final-year computer science student at <strong>ABES Engineering College</strong>. I like working on both sides of a web app, from the React components people see to the Express routes that handle their data.</p>
        <p id="achievements">I use C++ for competitive programming, especially for problems involving graphs, trees and dynamic programming. In 2025, I placed <strong>third out of 100+ participants</strong> in my college’s ACPC coding contest.</p>
        <h3 className="small-title">Peak contest ratings</h3>
        <div className="ratings">
          {ratings.map(([label, icon, value]) => (
            <a href={profiles[label.toLowerCase()]} target="_blank" rel="noreferrer" key={label}>
              <span>{icon} {label} <ArrowUpRight size={15} /></span>
              <strong>{value}</strong>
            </a>
          ))}
        </div>
        <details id="education">
          <summary>Education <ChevronDown size={20} /></summary>
          <p><strong>B.Tech in Computer Science and Engineering</strong><br />ABES Engineering College, Ghaziabad · 2023–2027 (expected)</p>
          <p><strong>Class XII (PCM) · 2023 &nbsp; / &nbsp; Class X · 2021</strong><br />CH Charan Singh Memorial Public School, Ghaziabad</p>
        </details>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="wrap chapter skills reveal">
      <div className="toolkit">
        <SectionTitle>My toolkit</SectionTitle>
        <img src={toolkit} alt="" width="584" height="534" loading="lazy" />
      </div>
      <dl>
        {skills.map(([label, ...items]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{items.map(skill => <span key={skill}>{skill}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default function App() {
  const music = useMusic()

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('arrived')
        observer.unobserve(target)
      }
    })
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Header music={music} />
      <main>
        <Hero music={music} />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Ayush</span>
        <a href="#home" className="link">Back to top <ArrowUp size={17} /></a>
      </footer>
    </>
  )
}
