import { useState } from 'react'
import './Appointments.css'

export default function Appointments({ appointments, patients, doctors, onBook, onCancel }) {
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm]   = useState({ patientId: '', doctorId: '', date: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD in local tz

  // API returns patientName/doctorName directly (from JOIN); fallback to local lookup for demo mode
  const getPatientName = (id, appt) => appt?.patientName ?? patients.find(p => p.id === id)?.name ?? 'Unknown'
  const getDoctorName  = (id, appt) => appt?.doctorName  ?? doctors.find(d => d.id === id)?.name ?? 'Unknown'
  const getDoctorSpec  = (id, appt) => appt?.specialization ?? doctors.find(d => d.id === id)?.specialization ?? ''

  const filtered = appointments.filter(a => {
    const pName = getPatientName(a.patientId, a).toLowerCase()
    const dName = getDoctorName(a.doctorId, a).toLowerCase()
    const q = search.toLowerCase()
    return pName.includes(q) || dName.includes(q) || (a.date || '').includes(q)
  })

  const validate = () => {
    const e = {}
    if (!form.patientId) e.patientId = 'Select a patient'
    if (!form.doctorId)  e.doctorId  = 'Select a doctor'
    if (!form.date)      e.date      = 'Select appointment date'
    if (form.date && form.date < today) e.date = 'Date cannot be in the past'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    const ok = await onBook({
      patientId: parseInt(form.patientId),
      doctorId:  parseInt(form.doctorId),
      date: form.date,
    })
    setLoading(false)
    if (ok !== false) {
      setForm({ patientId: '', doctorId: '', date: '' })
      setErrors({})
      setShowModal(false)
    }
  }

  const statusBadge = (status) => {
    if (status === 'Confirmed') return 'badge-green'
    if (status === 'Pending')   return 'badge-amber'
    if (status === 'Cancelled') return 'badge-rose'
    return 'badge-purple'
  }

  return (
    <div className="appointments-page">
      {/* Header */}
      <div className="page-header">
        <h1>Appointments</h1>
        <p>Schedule and manage patient-doctor appointments</p>
      </div>

      {/* Actions Bar */}
      <div className="actions-bar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            id="appt-search"
            type="text"
            className="form-input search-input"
            placeholder="Search by patient, doctor, or date..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search appointments"
          />
        </div>
        <button
          id="book-appointment-btn"
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          📅 Book Appointment
        </button>
      </div>

      {/* Count */}
      <p className="record-count">
        Showing <strong>{filtered.length}</strong> of {appointments.length} appointments
      </p>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No appointments found</h3>
            <p>{search ? `No results for "${search}"` : 'Book your first appointment to get started'}</p>
          </div>
        ) : (
          <div className="table-wrapper" style={{ border: 'none' }}>
            <table className="data-table" role="table" aria-label="Appointments table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Appt ID</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a, i) => (
                  <tr key={a.id}>
                    <td><span className="row-index">{i + 1}</span></td>
                    <td><code className="id-badge">#{a.id.toString().slice(-4)}</code></td>
                    <td>
                      <div className="appt-name-cell">
                        <div className="appt-initial">
                          {getPatientName(a.patientId, a)[0]}
                        </div>
                        {getPatientName(a.patientId, a)}
                      </div>
                    </td>
                    <td>{getDoctorName(a.doctorId, a)}</td>
                    <td>
                      <span className="spec-text">{getDoctorSpec(a.doctorId, a)}</span>
                    </td>
                    <td>
                      <div className="date-cell">
                        <span className="date-icon">📅</span>
                        {a.date}
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${statusBadge(a.status)}`}>{a.status}</span>
                    </td>
                    <td>
                      <button
                        id={`cancel-appt-${a.id}`}
                        className="btn btn-danger btn-sm"
                        onClick={() => onCancel(a.id)}
                        aria-label="Cancel appointment"
                      >
                        ✕ Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Book Modal */}
      {showModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="book-appt-title">
          <div className="modal">
            <div className="modal-header">
              <h2 id="book-appt-title" className="modal-title">📅 Book Appointment</h2>
              <button className="modal-close" onClick={() => { setShowModal(false); setErrors({}) }}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label" htmlFor="appt-patient">Select Patient</label>
                  <select
                    id="appt-patient"
                    className={`form-select ${errors.patientId ? 'input-error' : ''}`}
                    value={form.patientId}
                    onChange={e => setForm({ ...form, patientId: e.target.value })}
                  >
                    <option value="">-- Choose Patient --</option>
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>#{p.id} — {p.name} ({p.age}y, {p.gender})</option>
                    ))}
                  </select>
                  {errors.patientId && <span className="field-error">{errors.patientId}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="appt-doctor">Select Doctor</label>
                  <select
                    id="appt-doctor"
                    className={`form-select ${errors.doctorId ? 'input-error' : ''}`}
                    value={form.doctorId}
                    onChange={e => setForm({ ...form, doctorId: e.target.value })}
                  >
                    <option value="">-- Choose Doctor --</option>
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>#{d.id} — {d.name} ({d.specialization})</option>
                    ))}
                  </select>
                  {errors.doctorId && <span className="field-error">{errors.doctorId}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="appt-date">Appointment Date</label>
                  <input
                    id="appt-date"
                    type="date"
                    className={`form-input ${errors.date ? 'input-error' : ''}`}
                    min={today}
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                  />
                  {errors.date && <span className="field-error">{errors.date}</span>}
                </div>

                {/* Preview */}
                {form.patientId && form.doctorId && form.date && (
                  <div className="appt-preview">
                    <p className="preview-label">Appointment Summary</p>
                    <div className="preview-row">
                      <span>🧑 Patient:</span>
                      <strong>{getPatientName(parseInt(form.patientId), null)}</strong>
                    </div>
                    <div className="preview-row">
                      <span>👨‍⚕️ Doctor:</span>
                      <strong>{getDoctorName(parseInt(form.doctorId), null)}</strong>
                    </div>
                    <div className="preview-row">
                      <span>📅 Date:</span>
                      <strong>{form.date}</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => { setShowModal(false); setErrors({}) }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="submit-appt-btn"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? '⏳ Booking...' : '✅ Book Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
