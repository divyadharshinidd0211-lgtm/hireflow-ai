
const menuItems = [
  { name: "Dashboard", icon: "▦", page: "dashboard" },
  { name: "Candidates", icon: "♙", page: "candidates" },
  { name: "Resume Screening", icon: "▤", page: "upload" },
  { name: "Jobs", icon: "▣", page: "jobs" },
];

function Sidebar({ currentPage = "dashboard", onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">H</div>
        <div>
          <h2>HireFlow<span>AI</span></h2>
          <p>Smart Recruitment</p>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.page}
              className={`sidebar-link ${
                currentPage === item.page ? "active" : ""
              }`}
              onClick={() => onNavigate?.(item.page)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button
          className={`sidebar-link ${
            currentPage === "settings" ? "active" : ""
          }`}
          onClick={() => onNavigate?.("settings")}
        >
          <span className="sidebar-icon">⚙</span>
          <span>Settings</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">HR</div>
          <div>
            <h4>Recruiter</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
