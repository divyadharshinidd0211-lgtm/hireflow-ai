
function Topbar() {
  return (
    <header className="topbar">
      <div>
        <h3>Recruitment Dashboard</h3>
        <p>Manage your hiring workflow</p>
      </div>

      <div className="topbar-right">
        <span className="status-dot"></span>
        <span>AI System Active</span>
        <div className="top-avatar">HR</div>
      </div>
    </header>
  );
}

export default Topbar;
