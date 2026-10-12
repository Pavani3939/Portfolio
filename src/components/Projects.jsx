import React from 'react'
import { PROJECTS } from '../data/profile'
import { GithubIcon, ExternalLinkIcon } from './Icons'

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-label">Selected Works</div>
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-stack-container">
        {PROJECTS.map((proj, idx) => (
          <article
            key={proj.number}
            className="project-card"
            style={{ top: `calc(6.5rem + ${idx * 24}px)` }}
          >
            <div className="project-card-header">
              <div className="project-number">{proj.number}</div>
              <div className="project-meta">
                <span className="project-category">{proj.category}</span>
                <h3 className="project-name">{proj.name}</h3>
                <p className="project-subtitle">{proj.subtitle}</p>
              </div>
            </div>

            <p className="project-desc">{proj.description}</p>

            <div className="project-achievements">
              {proj.tags.map((tag, tIdx) => (
                <span key={tIdx} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-card-footer">
              <div className="project-tech-row">
                {proj.tech.map((t, techIdx) => (
                  <span key={techIdx} className="project-tech">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {proj.repo && (
                  <a
                    href={proj.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub Code</span>
                  </a>
                )}
                {proj.demo && (
                  <a
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    <ExternalLinkIcon size={16} />
                    <span>Live Preview</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
