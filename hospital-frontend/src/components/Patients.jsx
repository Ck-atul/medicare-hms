import { useState } from 'react'
import './Patients.css'

export default function Patients({ patients, onAdd, onDelete }) {
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ name: '', age: '', gender: 'Male' })
  const [errors, setErrors] = useState({})

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.gender.toLowerCase().includes(search.toLowerCase())
  )

  const validate = () => {
    const e = {}
    if (!form.name.trim())       e.name = 'Name is required'
    if (!form.age || form.age < 1 || form.age > 130) e.age = 'Enter valid age (1-130)'
    if (!form.gender)            e.gender = 'Select a gender'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    onAdd({ ...form, age: parseInt(form.age) })
    setForm({ name: '', age: '', gender: 'Male' })
    setErrors({})
    setShowModal(false)
  }

  const genderBadge = (g) => {
    if (g === 'Male')   return 'badge-cyan'
    if (g === 'Female') return 'badge-pink'
    return 'badge-amber'
  }

  return (
    <div className="patients-page">
      {/* Header */}
      <div className="page-header">
        <h1>Patients</h1>
        <p>Manage all registered patients in the hospital</p>
      </div>

      {/* Actions Bar */}
      <div className="actions-bar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            id="patient-search"
            type="text"
            className="form-input search-input"
            placeholder="Search patients..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search patients"
          />
        </div>
        <button
          id="add-patient-btn"
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          ➕ Add Patient
        </button>
      </div>

      {/* Count */}
      <p className="record-count">
        Showing <strong>{filtered.length}</strong> of {patients.length} patients
      </p>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No patients found</h3>
            <p>{search ? `No results for "${search}"` : 'Add your first patient to get started'}</p>
          </div>
        ) : (
          <div className="table-wrapper" style={{ border: 'none' }}>
            <table className="data-table" role="table" aria-label="Patients table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p.id}>
                    <td><span className="row-index">{i + 1}</span></td>
                    <td><code className="id-badge">#{p.id}</code></td>
                    <td>
                      <div className="patient-name-cell">
                        <div className="patient-initials">
                          {p.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}
                        </div>
                        <span>{p.name}</span>
                      </div>
                    </td>
                    <td>{p.age} yrs</td>
                    <td>
                      <span className={`badge ${genderBadge(p.gender)}`}>{p.gender}</span>
                    </td>
                    <td>
                      <button
                        id={`delete-patient-${p.id}`}
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(p.id)}
                        aria-label={`Delete ${p.name}`}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Patient Modal */}
      {showModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="add-patient-title">
          <div className="modal">
            <div className="modal-header">
              <h2 id="add-patient-title" className="modal-title">➕ Add New Patient</h2>
              <button className="modal-close" onClick={() => { setShowModal(false); setErrors({}) }}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label" htmlFor="patient-name">Patient Name</label>
                  <input
                    id="patient-name"
                    type="text"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="e.g. Ramesh Kumar"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="patient-age">Age</label>
                    <input
                      id="patient-age"
                      type="number"
                      className={`form-input ${errors.age ? 'input-error' : ''}`}
                      placeholder="e.g. 35"
                      min="1" max="130"
                      value={form.age}
                      onChange={e => setForm({ ...form, age: e.target.value })}
                    />
                    {errors.age && <span className="field-error">{errors.age}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="patient-gender">Gender</label>
                    <select
                      id="patient-gender"
                      className="form-select"
                      value={form.gender}
                      onChange={e => setForm({ ...form, gender: e.target.value })}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); setErrors({}) }}>
                  Cancel
                </button>
                <button type="submit" id="submit-patient-btn" className="btn btn-primary">
                  ✅ Add Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
