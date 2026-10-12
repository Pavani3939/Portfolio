import React from 'react'
import { EXPERIENCE, EDUCATION, ACHIEVEMENTS } from '../data/profile'
import { Briefcase, GraduationCap, Award } from 'lucide-react'

export default function Experience() {
  return (
    <section className="timeline-section" id="experience">
      <div className="section-label">Trajectory & Milestones</div>
      <h2 className="section-title">Experience & Education</h2>

      <div className="timeline-grid">
        {/* Work Experience */}
        {EXPERIENCE.map((exp, idx) => (
          <div key={idx} className="timeline-card">
            <div className="timeline-card-header">
              <div>
                <h3 className="timeline-title">{exp.role}</h3>
                <p className="timeline-org">{exp.company}</p>
              </div>
              <span className="timeline-badge">{exp.period}</span>
            </div>

            <div className="timeline-bullets">
              {exp.bullets.map((bullet, bIdx) => (
                <div key={bIdx} className="timeline-bullet">
                  {bullet}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Education */}
        {EDUCATION.map((edu, idx) => (
          <div key={idx} className="timeline-card">
            <div className="timeline-card-header">
              <div>
                <h3 className="timeline-title">{edu.degree}</h3>
                <p className="timeline-org">{edu.institution}</p>
              </div>
              <span className="timeline-badge">{edu.period}</span>
            </div>

            <div className="timeline-bullets">
              <div className="timeline-bullet">
                Specialization: <strong>{edu.field}</strong>
              </div>
              <div className="timeline-bullet">
                Cumulative Grade Point Average: <strong>{edu.score}</strong>
              </div>
              <div className="timeline-bullet">
                Location: {edu.location}
              </div>
              <div className="timeline-bullet">
                Coursework: Object-Oriented Programming, Microprocessors, Database Management, Computer Networks, Linear Integrated Circuits.
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements & Certifications */}
      <div className="achievements-section">
        <div className="section-label" style={{ marginTop: '3rem' }}>Recognitions & Credentials</div>
        <h3 className="section-title" style={{ fontSize: '2.4rem', marginBottom: '2rem' }}>
          Certifications & Honors
        </h3>

        <div className="achievements-list">
          {ACHIEVEMENTS.map((item, idx) => (
            <div key={idx} className="achievement-item">
              <span className="achievement-dot" />
              <span className="achievement-text">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
