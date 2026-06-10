import { useState, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Patients from './components/Patients'
import Doctors from './components/Doctors'
import Appointments from './components/Appointments'
import { patientsAPI, doctorsAPI, appointmentsAPI, healthAPI } from './api'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // ── Data state ──────────────────────────────────────────────
  const [patients,     setPatients]     = useState([])
  const [doctors,      setDoctors]      = useState([])
  const [appointments, setAppointments] = useState([])

  // ── UI state ────────────────────────────────────────────────
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const [dbStatus, setDbStatus] = useState('checking') // 'ok' | 'error' | 'checking'
  const [toast,    setToast]    = useState(null)

  // ── Toast helper ────────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }, [])

  // ── Fetch all data on mount ──────────────────────────────────
  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [pRes, dRes, aRes, hRes] = await Promise.all([
        patientsAPI.getAll(),
        doctorsAPI.getAll(),
        appointmentsAPI.getAll(),
        healthAPI.check().catch(() => null),
      ])
      setPatients(pRes.data)
      setDoctors(dRes.data)
      setAppointments(aRes.data)
      setDbStatus(hRes?.status === 'healthy' ? 'ok' : 'error')
    } catch (err) {
      setDbStatus('error')
      setError(err.message || 'Cannot connect to backend server')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  // ── Patients CRUD ────────────────────────────────────────────
  const addPatient = async (patientData) => {
    try {
      const res = await patientsAPI.create(patientData)
      setPatients(prev => [...prev, res.data])
      showToast(`Patient "${res.data.name}" added successfully!`)
      return true
    } catch (err) {
      showToast(err.message, 'error')
      return false
    }
  }

  const deletePatient = async (id) => {
    try {
      await patientsAPI.delete(id)
      setPatients(prev => prev.filter(p => p.id !== id))
      showToast('Patient removed successfully', 'info')
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  // ── Appointments CRUD ────────────────────────────────────────
  const bookAppointment = async (apptData) => {
    try {
      const res = await appointmentsAPI.create(apptData)
      setAppointments(prev => [res.data, ...prev])
      showToast(`Appointment Booked with ${res.data.doctorName}!`)
      return true
    } catch (err) {
      showToast(err.message, 'error')
      return false
    }
  }

  const cancelAppointment = async (id) => {
    try {
      await appointmentsAPI.delete(id)
      setAppointments(prev => prev.filter(a => a.id !== id))
      showToast('Appointment cancelled', 'info')
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  // ── Stats (derived) ─────────────────────────────────────────
  // Use local date (not UTC) to avoid IST midnight offset issues
  const today = new Date().toLocaleDateString('en-CA') // gives YYYY-MM-DD in local tz
  const stats = {
    totalPatients:      patients.length,
    totalDoctors:       doctors.length,
    totalAppointments:  appointments.length,
    todayAppointments:  appointments.filter(a => a.date === today).length,
  }

  // ── Loading screen ──────────────────────────────────────────
  if (loading) {
    return (
      <div className="app-loader">
        <div className="loader-content">
          <div className="loader-icon">🏥</div>
          <div className="loader-spinner" />
          <p>Connecting to Hospital System…</p>
        </div>
      </div>
    )
  }

  // ── Error screen (backend unreachable) ──────────────────────
  if (error) {
    return (
      <div className="app-loader">
        <div className="loader-content">
          <div className="loader-icon" style={{ fontSize: '3rem' }}>🔌</div>
          <h2 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', marginTop: '8px' }}>
            Backend Unreachable
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '340px', textAlign: 'center', fontSize: '0.9rem' }}>
            Could not connect to the Node.js server at <code style={{ color: 'var(--primary-light)' }}>localhost:5000</code>.<br />
            Make sure the backend is running with <code style={{ color: 'var(--primary-light)' }}>npm run dev</code>.
          </p>
          <p style={{ color: '#fca5a5', fontSize: '0.82rem', maxWidth: '300px', textAlign: 'center' }}>{error}</p>
          <button
            className="btn btn-primary"
            style={{ marginTop: '8px' }}
            onClick={fetchAll}
          >
            🔄 Retry Connection
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-layout">
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => { setActiveTab(tab); setSidebarOpen(false) }}
        isOpen={sidebarOpen}
        dbStatus={dbStatus}
      />

      <div className="main-content">
        <header className="topbar">
          <button
            className="hamburger-btn"
            id="hamburger-btn"
            aria-label="Open sidebar"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <span /><span /><span />
          </button>
          <div className="topbar-title">
            {activeTab === 'dashboard'    && '🏠 Dashboard'}
            {activeTab === 'patients'     && '🧑‍🤝‍🧑 Patients'}
            {activeTab === 'doctors'      && '👨‍⚕️ Doctors'}
            {activeTab === 'appointments' && '📅 Appointments'}
          </div>
          <div className="topbar-right">
            {/* DB status indicator */}
            <div className={`db-status db-status-${dbStatus}`} title={`Database: ${dbStatus}`}>
              <span className="db-dot" />
              <span className="db-label">{dbStatus === 'ok' ? 'DB Online' : dbStatus === 'error' ? 'DB Offline' : 'Connecting…'}</span>
            </div>
            <div className="topbar-avatar" aria-label="Admin user">A</div>
          </div>
        </header>

        <main className="page-content">
          {activeTab === 'dashboard' && (
            <Dashboard
              stats={stats}
              patients={patients}
              doctors={doctors}
              appointments={appointments}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'patients' && (
            <Patients
              patients={patients}
              onAdd={addPatient}
              onDelete={deletePatient}
            />
          )}
          {activeTab === 'doctors' && (
            <Doctors doctors={doctors} />
          )}
          {activeTab === 'appointments' && (
            <Appointments
              appointments={appointments}
              patients={patients}
              doctors={doctors}
              onBook={bookAppointment}
              onCancel={cancelAppointment}
            />
          )}
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`} role="alert" aria-live="polite">
          <span className="toast-icon">
            {toast.type === 'success' && '✅'}
            {toast.type === 'error'   && '❌'}
            {toast.type === 'info'    && 'ℹ️'}
          </span>
          {toast.message}
        </div>
      )}
    </div>
  )
}
