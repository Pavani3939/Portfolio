import React from 'react'
import { SERVICES } from '../data/profile'

export default function Services() {
  return (
    <div className="services-container" id="services">
      <div className="section-label">Capabilities & Focus Areas</div>
      <h2 className="section-heading">Services & Technical Expertise</h2>

      <div className="services-list">
        {SERVICES.map((srv) => (
          <div key={srv.number} className="service-item">
            <div className="service-number">{srv.number}</div>
            <div className="service-body">
              <h3 className="service-name">{srv.name}</h3>
              <p className="service-desc">{srv.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
