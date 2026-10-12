import React from 'react'
import { SKILL_CATEGORIES } from '../data/profile'

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-label">Technical Stack</div>
      <h2 className="section-title">Skills & Competencies</h2>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((cat) => (
          <div key={cat.category} className="skill-card">
            <h3>{cat.category}</h3>
            <div className="skill-tags">
              {cat.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
