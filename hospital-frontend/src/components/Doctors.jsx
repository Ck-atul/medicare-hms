import { useState } from 'react'
import './Doctors.css'

const SPEC_META = {
  'Cardiology':   { icon: '❤️',  color: '#fda4af', bg: 'rgba(244,63,94,0.1)',   badge: 'badge-rose'   },
  'Neurology':    { icon: '🧠',  color: '#a5b4fc', bg: 'rgba(99,102,241,0.1)',  badge: 'badge-purple' },
  'Orthopedics':  { icon: '🦴',  color: '#fcd34d', bg: 'rgba(245,158,11,0.1)',  badge: 'badge-amber'  },
  'Pediatrics':   { icon: '👶',  color: '#67e8f9', bg: 'rgba(6,182,212,0.1)',   badge: 'badge-cyan'   },
  'Dermatology':  { icon: '🔬',  color: '#6ee7b7', bg: 'rgba(16,185,129,0.1)',  badge: 'badge-green'  },
}

export default function Doctors({ doctors }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const specializations = ['All', ...new Set(doctors.map(d => d.specialization))]

  const filtered = doctors.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
                        d.specialization.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || d.specialization === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="doctors-page">
      {/* Header */}
      <div className="page-header">
        <h1>Doctors</h1>
        <p>View all specialists and their departments</p>
      </div>

      {/* Filters */}
      <div className="doctors-toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            id="doctor-search"
            type="text"
            className="form-input search-input"
            placeholder="Search doctors..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search doctors"
          />
        </div>
        <div className="spec-filters" role="group" aria-label="Filter by specialization">
          {specializations.map(s => (
            <button
              key={s}
              id={`filter-${s.replace(/\s+/g, '-')}`}
              className={`spec-filter-btn ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="record-count">
        Showing <strong>{filtered.length}</strong> of {doctors.length} doctors
      </p>

      {/* Doctor Cards Grid */}
      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">👨‍⚕️</div>
            <h3>No doctors found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        </div>
      ) : (
        <div className="doctors-grid">
          {filtered.map(doc => {
            const meta = SPEC_META[doc.specialization] ?? { icon: '🩺', color: '#a5b4fc', bg: 'rgba(99,102,241,0.1)', badge: 'badge-purple' }
            return (
              <div
                className="doctor-card"
                key={doc.id}
                style={{ '--spec-color': meta.color, '--spec-bg': meta.bg }}
              >
                <div className="doctor-card-avatar">
                  <div className="doc-icon-wrap">{meta.icon}</div>
                  <div className="doc-availability">
                    <span className="dot-available" />
                    Available
                  </div>
                </div>

                <div className="doctor-card-body">
                  <p className="doc-id">Doctor #{doc.id}</p>
                  <h3 className="doc-name">{doc.name}</h3>
                  <span className={`badge ${meta.badge}`}>{doc.specialization}</span>
                </div>

                <div className="doctor-card-footer">
                  <div className="doc-stat">
                    <span className="doc-stat-label">Patients</span>
                    <span className="doc-stat-val">{Math.floor(Math.random() * 40 + 10)}</span>
                  </div>
                  <div className="doc-stat">
                    <span className="doc-stat-label">Experience</span>
                    <span className="doc-stat-val">{Math.floor(Math.random() * 15 + 5)}y</span>
                  </div>
                  <div className="doc-stat">
                    <span className="doc-stat-label">Rating</span>
                    <span className="doc-stat-val">⭐ 4.{Math.floor(Math.random() * 5 + 5)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
