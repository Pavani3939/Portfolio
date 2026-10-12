import React from 'react'
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/profile'

export default function Marquee() {
  return (
    <section className="marquee-wrapper" aria-label="Technical skills marquee">
      <div className="marquee-gradient-left" />
      <div className="marquee-gradient-right" />

      {/* Row 1 - scrolling left */}
      <div className="marquee-row">
        <div className="marquee-track-left">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((tech, idx) => (
            <span key={`r1-${idx}`} className="ticker-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 - scrolling right */}
      <div className="marquee-row">
        <div className="marquee-track-right">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((tech, idx) => (
            <span key={`r2-${idx}`} className="ticker-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
