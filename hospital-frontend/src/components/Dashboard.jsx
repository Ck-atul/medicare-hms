import './Dashboard.css'

const specializations = {
  'Cardiology':    { icon: '❤️',  badge: 'badge-rose' },
  'Neurology':     { icon: '🧠',  badge: 'badge-purple' },
  'Orthopedics':   { icon: '🦴',  badge: 'badge-amber' },
  'Pediatrics':    { icon: '👶',  badge: 'badge-cyan' },
  'Dermatology':   { icon: '🔬',  badge: 'badge-green' },
}

function StatCard({ icon, label, value, trend, color }) {
  return (
    <div className={`stat-card stat-${color}`}>
      <div className="stat-icon-wrap">{icon}</div>
      <div className="stat-body">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
        {trend && <p className="stat-trend">↑ {trend}</p>}
      </div>
    </div>
  )
}

export default function Dashboard({ stats, patients, doctors, appointments, setActiveTab }) {
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })

  const recentAppointments = appointments.slice(-3).reverse()

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="page-header">
        <div className="dash-welcome">
          <div>
            <h1>Welcome back, Admin! 👋</h1>
            <p>{today}</p>
          </div>
          <div className="dash-pulse">
            <span className="pulse-dot" />
            System Online
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <StatCard icon="🧑‍🤝‍🧑" label="Total Patients"      value={stats.totalPatients}      trend="2 this week"   color="purple" />
        <StatCard icon="👨‍⚕️"  label="Total Doctors"        value={stats.totalDoctors}        color="cyan"   />
        <StatCard icon="📅"  label="Total Appointments"  value={stats.totalAppointments}  trend="3 this week"   color="green"  />
        <StatCard icon="🗓️"  label="Today's Appointments" value={stats.todayAppointments}  color="amber"  />
      </div>

      {/* Main Grid */}
      <div className="dash-grid">
        {/* Recent Appointments */}
        <div className="card dash-appointments">
          <div className="dash-section-header">
            <h2>Recent Appointments</h2>
            <button id="view-all-appt-btn" className="btn btn-secondary btn-sm" onClick={() => setActiveTab('appointments')}>
              View All
            </button>
          </div>
          {recentAppointments.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <p>No appointments yet</p>
            </div>
          ) : (
            <div className="appt-list">
              {recentAppointments.map(appt => {
                const pName = appt.patientName ?? patients.find(p => p.id === appt.patientId)?.name ?? 'Unknown'
                const dName = appt.doctorName  ?? doctors.find(d => d.id === appt.doctorId)?.name ?? 'Unknown'
                return (
                  <div className="appt-item" key={appt.id}>
                    <div className="appt-avatar">
                      {pName[0] ?? '?'}
                    </div>
                    <div className="appt-details">
                      <p className="appt-patient">{pName}</p>
                      <p className="appt-doctor">with {dName}</p>
                    </div>
                    <div className="appt-right">
                      <p className="appt-date">{appt.date || appt.appointment_date}</p>
                      <span className={`badge ${appt.status === 'Confirmed' ? 'badge-green' : 'badge-amber'}`}>
                        {appt.status}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Doctors Overview */}
        <div className="card dash-doctors">
          <div className="dash-section-header">
            <h2>Our Specialists</h2>
            <button id="view-all-docs-btn" className="btn btn-secondary btn-sm" onClick={() => setActiveTab('doctors')}>
              View All
            </button>
          </div>
          <div className="doctor-list">
            {doctors.slice(0, 4).map(doc => {
              const spec = specializations[doc.specialization] ?? { icon: '🩺', badge: 'badge-purple' }
              return (
                <div className="doctor-row" key={doc.id}>
                  <div className="doctor-avatar">
                    <span>{spec.icon}</span>
                  </div>
                  <div className="doctor-info">
                    <p className="doctor-name">{doc.name}</p>
                    <span className={`badge ${spec.badge}`}>{doc.specialization}</span>
                  </div>
                  <div className="doctor-status">
                    <span className="dot-available" />
                    Available
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="quick-grid">
          <button id="qa-add-patient"  className="quick-card" onClick={() => setActiveTab('patients')}>
            <span className="quick-icon">➕</span>
            <span>Add Patient</span>
          </button>
          <button id="qa-book-appt"    className="quick-card" onClick={() => setActiveTab('appointments')}>
            <span className="quick-icon">📅</span>
            <span>Book Appointment</span>
          </button>
          <button id="qa-view-doctors" className="quick-card" onClick={() => setActiveTab('doctors')}>
            <span className="quick-icon">👨‍⚕️</span>
            <span>View Doctors</span>
          </button>
          <button id="qa-view-patients" className="quick-card" onClick={() => setActiveTab('patients')}>
            <span className="quick-icon">📋</span>
            <span>View Patients</span>
          </button>
        </div>
      </div>
    </div>
  )
}
