import React from 'react'
import { PERSONAL } from '../data/profile'
import {
  WhatsappIcon,
  MailIcon,
  PhoneIcon,
  LinkedinIcon,
  GithubIcon,
  MapPinIcon,
  SendIcon,
} from './Icons'

export default function Contact() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <footer className="footer-cta-section" id="contact">
      <div className="container">
        <div className="section-label">Get in Touch</div>
        <h2 className="footer-heading hero-heading">
          Let's Build <br />
          <span className="gradient-text">Scalable Systems</span>
        </h2>

        <p
          style={{
            color: '#94a3b8',
            maxWidth: '620px',
            margin: '0 auto',
            fontSize: '1.1rem',
            lineHeight: '1.6',
          }}
        >
          I am actively seeking entry-level software engineering roles in Java, full-stack, and backend development. Have an opportunity or project in mind? Let's connect!
        </p>

        {/* Contact links cards */}
        <div className="contact-links">
          <a href={PERSONAL.whatsapp} {...ext} className="contact-link">
            <WhatsappIcon size={18} color="#25D366" />
            <span>WhatsApp</span>
          </a>

          <a href={`mailto:${PERSONAL.email}`} className="contact-link">
            <MailIcon size={18} color="#f43f5e" />
            <span>{PERSONAL.email}</span>
          </a>

          <a href={`tel:+${PERSONAL.phoneClean}`} className="contact-link">
            <PhoneIcon size={18} color="#38bdf8" />
            <span>{PERSONAL.phone}</span>
          </a>

          <a href={PERSONAL.linkedin} {...ext} className="contact-link">
            <LinkedinIcon size={18} color="#0a66c2" />
            <span>LinkedIn</span>
          </a>

          <a href={PERSONAL.github} {...ext} className="contact-link">
            <GithubIcon size={18} color="#e2e8f0" />
            <span>GitHub</span>
          </a>

          <div className="contact-link" style={{ cursor: 'default' }}>
            <MapPinIcon size={18} color="#a855f7" />
            <span>{PERSONAL.location}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="footer-action-buttons">
          <a href={PERSONAL.whatsapp} {...ext} className="btn-contact">
            <WhatsappIcon size={16} />
            Chat on WhatsApp
          </a>

          <a href={`mailto:${PERSONAL.email}`} className="btn-ghost">
            <SendIcon size={16} />
            Send Email
          </a>
        </div>

        <div className="site-bottom-bar">
          <div>© {new Date().getFullYear()} {PERSONAL.fullName}. All rights reserved.</div>
          <div>Built with React & Vite • Modern Dark Editorial Aesthetic</div>
        </div>
      </div>
    </footer>
  )
}
