
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import CandidateTable from "../components/CandidateTable";

function Dashboard({ onNewScreening, onNavigate }) {
  const stats = [
    {
      title: "Total Candidates",
      value: "1,284",
      change: "+12.5%",
      icon: "👥",
    },
    {
      title: "Resumes Screened",
      value: "856",
      change: "+18.2%",
      icon: "📄",
    },
    {
      title: "Shortlisted",
      value: "248",
      change: "+8.4%",
      icon: "⭐",
    },
    {
      title: "Pending Review",
      value: "36",
      change: "Needs attention",
      icon: "⏳",
    },
  ];

  const chartData = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 65 },
    { day: "Wed", value: 52 },
    { day: "Thu", value: 85 },
    { day: "Fri", value: 70 },
    { day: "Sat", value: 92 },
    { day: "Sun", value: 60 },
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar
        currentPage="dashboard"
        onNavigate={onNavigate}
        />

      <main className="dashboard-main">
        <Topbar />

        <section className="dashboard-content">

          <div className="dashboard-heading">
            <div>
              <p className="welcome-text">Welcome back!</p>
              <h1>Recruitment Overview</h1>
              <p className="dashboard-subtitle">
                Track your hiring performance and candidate activity.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={onNewScreening}
            >
              + New Screening
            </button>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                icon={stat.icon}
              />
            ))}
          </div>

          <div className="dashboard-grid">

            <section className="dashboard-panel analytics-panel">
              <div className="panel-heading">
                <div>
                  <h2>Screening Activity</h2>
                  <p>Weekly resume screening overview</p>
                </div>
                <span className="panel-label">This week</span>
              </div>

              <div className="chart-container">
                {chartData.map((item) => (
                  <div className="chart-column" key={item.day}>
                    <div className="chart-value">
                      {item.value}
                    </div>

                    <div className="chart-bar-wrapper">
                      <div
                        className="chart-bar"
                        style={{ height: `${item.value}%` }}
                      />
                    </div>

                    <span>{item.day}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="dashboard-panel assistant-panel">
              <div className="assistant-icon">✦</div>

              <h2>HireFlow AI Assistant</h2>

              <p>
                Let AI help you analyze resumes, identify suitable
                candidates and simplify your recruitment workflow.
              </p>

              <button
                className="assistant-button"
                onClick={onNewScreening}
              >
                Start AI Screening →
              </button>
            </section>

          </div>

          <section className="dashboard-panel candidates-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Candidates</h2>
                <p>Latest candidates added to your workspace</p>
              </div>

              <button className="text-button">
                View all →
              </button>
            </div>

            <CandidateTable />
          </section>

        </section>
      </main>
    </div>
  );
}

export default Dashboard;
