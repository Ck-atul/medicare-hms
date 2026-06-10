import './Sidebar.css'

const navItems = [
  { id: 'dashboard',    icon: '🏠', label: 'Dashboard' },
  { id: 'patients',     icon: '🧑‍🤝‍🧑', label: 'Patients' },
  { id: 'doctors',      icon: '👨‍⚕️', label: 'Doctors' },
  { id: 'appointments', icon: '📅', label: 'Appointments' },
]

export default function Sidebar({ activeTab, setActiveTab, isOpen }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">🏥</div>
        <div className="brand-text">
          <span className="brand-name">MediCare</span>
          <span className="brand-sub">HMS</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav" role="navigation" aria-label="Main navigation">
        <ul>
          {navItems.map(item => (
            <li key={item.id}>
              <button
                id={`nav-${item.id}`}
                className={`nav-item ${activeTab === item.id ? 'nav-item-active' : ''}`}
                onClick={() => setActiveTab(item.id)}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {activeTab === item.id && <span className="nav-indicator" />}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">A</div>
          <div className="user-info">
            <span className="user-name">Atul Dubey</span>
            <span className="user-role">Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
