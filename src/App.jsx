import React from 'react'
import HeroCanvas from './components/HeroCanvas'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import { PERSONAL, HIGHLIGHTS } from './data/profile'
import {
  WhatsappIcon,
  LinkedinIcon,
  GithubIcon,
  MailIcon,
  DownloadIcon,
  ArrowUpRightIcon,
} from './components/Icons'

export default function App() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <>
      <main>
        {/* HERO SECTION MATCHING EXACT SCREENSHOT */}
        <section id="hero" className="hero-section">
          <HeroCanvas />

          {/* Top navigation */}
          <nav className="hero-top-nav">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          {/* Center content */}
          <div className="hero-center">
            <h1 className="hero-heading hero-title-name">
              <div>{PERSONAL.firstName}</div>
              <div>{PERSONAL.lastName}</div>
            </h1>

            <p className="hero-subheading">
              Java Developer • Full-Stack Engineer • Computer Vision & Spring Boot Specialist
            </p>

            {/* Circular Social Buttons Row */}
            <div className="hero-social-circles">
              <a
                href={PERSONAL.whatsapp}
                {...ext}
                className="social-circle-btn"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <WhatsappIcon size={19} color="#25D366" />
              </a>
              <a
                href={PERSONAL.linkedin}
                {...ext}
                className="social-circle-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={19} color="#0a66c2" />
              </a>
              <a
                href={PERSONAL.github}
                {...ext}
                className="social-circle-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={19} color="#e2e8f0" />
              </a>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="social-circle-btn"
                aria-label="Email"
                title="Email"
              >
                <MailIcon size={19} color="#f43f5e" />
              </a>
            </div>
          </div>

          {/* Bottom row */}
          <div className="hero-bottom-row">
            <div className="hero-bottom-text">
              Building scalable intelligent systems at the intersection of Enterprise Java, Spring Boot, React, MySQL & Computer Vision.
            </div>

            <div className="hero-bottom-actions">
              <a href="#projects" className="btn-contact">
                View Projects
              </a>
              <a
                href={PERSONAL.resume}
                download="Pavani_Resume.pdf"
                className="btn-ghost"
              >
                Download Resume
              </a>
              <a
                href={PERSONAL.whatsapp}
                {...ext}
                className="whatsapp-floating-btn"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <WhatsappIcon size={24} color="#ffffff" />
              </a>
            </div>
          </div>
        </section>

        {/* DOUBLE MARQUEE TICKER */}
        <Marquee />

        {/* SECTION WHITE (Contrasting White Section: About & Services) */}
        <div className="section-white">
          <div className="container">
            {/* About Subsection */}
            <section id="about" className="about-section">
              <div className="section-label">About Me</div>
              <h2 className="section-heading">
                Engineering High-Performance Java & Web Systems
              </h2>

              <div className="about-grid">
                <p className="about-prose">{PERSONAL.about}</p>
              </div>

              <div className="highlights-row">
                {HIGHLIGHTS.map((item, idx) => (
                  <span key={idx} className="highlight-pill">
                    {item}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: '2.5rem' }}>
                <a href="#contact" className="btn-contact">
                  <span>Contact Me</span>
                  <ArrowUpRightIcon size={16} />
                </a>
              </div>
            </section>

            {/* Services Subsection */}
            <Services />
          </div>
        </div>

        {/* SECTION DARK OVERLAY (Projects, Skills, Experience) */}
        <div className="section-dark-overlay">
          <div className="container">
            <Projects />
            <Skills />
            <Experience />
          </div>
        </div>

        {/* FOOTER & CONTACT */}
        <Contact />
      </main>
    </>
  )
}
