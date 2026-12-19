
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function Settings({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: "Recruiter",
    email: "recruiter@example.com",
    company: "HireFlow Technologies",
    role: "HR Administrator",
  });

  const [notifications, setNotifications] = useState({
    newCandidates: true,
    screeningComplete: true,
    weeklyReports: false,
    productUpdates: false,
  });

  const [saved, setSaved] = useState(false);

  const updateProfile = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  const updateNotification = (name) => {
    setNotifications((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
        currentPage="settings"
        onNavigate={onNavigate}
      />

      <main className="dashboard-main">
        <Topbar />

        <section className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <p className="welcome-text">Preferences</p>
              <h1>Settings</h1>
              <p className="dashboard-subtitle">
                Manage your account and application preferences.
              </p>
            </div>
          </div>

          <div className="settings-layout">

            <div className="settings-tabs">
              <button
                className={activeTab === "profile" ? "selected" : ""}
                onClick={() => setActiveTab("profile")}
              >
                👤 Profile
              </button>

              <button
                className={activeTab === "notifications" ? "selected" : ""}
                onClick={() => setActiveTab("notifications")}
              >
                🔔 Notifications
              </button>

              <button
                className={activeTab === "company" ? "selected" : ""}
                onClick={() => setActiveTab("company")}
              >
                🏢 Company
              </button>

              <button
                className={activeTab === "preferences" ? "selected" : ""}
                onClick={() => setActiveTab("preferences")}
              >
                ⚙ Preferences
              </button>
            </div>

            <div className="settings-content">

              {activeTab === "profile" && (
                <div className="settings-panel">
                  <h2>Personal Information</h2>
                  <p>Update your recruiter account details.</p>

                  <div className="settings-avatar">
                    <div>HR</div>
                    <span>Recruiter Profile</span>
                  </div>

                  <label>Full Name</label>
                  <input
                    name="name"
                    value={profile.name}
                    onChange={updateProfile}
                  />

                  <label>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={updateProfile}
                  />

                  <label>Role</label>
                  <input
                    name="role"
                    value={profile.role}
                    onChange={updateProfile}
                  />

                  <button
                    className="primary-button settings-save"
                    onClick={handleSave}
                  >
                    Save Changes
                  </button>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="settings-panel">
                  <h2>Notification Preferences</h2>
                  <p>Choose which notifications you want to receive.</p>

                  {[
                    {
                      name: "newCandidates",
                      title: "New Candidates",
                      description: "When new resumes are uploaded.",
                    },
                    {
                      name: "screeningComplete",
                      title: "Screening Completed",
                      description: "When AI resume screening finishes.",
                    },
                    {
                      name: "weeklyReports",
                      title: "Weekly Reports",
                      description: "Receive weekly recruitment summaries.",
                    },
                    {
                      name: "productUpdates",
                      title: "Product Updates",
                      description: "Receive information about new features.",
                    },
                  ].map((item) => (
                    <div className="notification-row" key={item.name}>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                      </div>

                      <input
                        type="checkbox"
                        checked={notifications[item.name]}
                        onChange={() =>
                          updateNotification(item.name)
                        }
                      />
                    </div>
                  ))}

                  <button
                    className="primary-button settings-save"
                    onClick={handleSave}
                  >
                    Save Preferences
                  </button>
                </div>
              )}

              {activeTab === "company" && (
                <div className="settings-panel">
                  <h2>Company Information</h2>
                  <p>Manage your organization details.</p>

                  <label>Company Name</label>
                  <input
                    value={profile.company}
                    onChange={(e) => {
                      setProfile((previous) => ({
                        ...previous,
                        company: e.target.value,
                      }));
                      setSaved(false);
                    }}
                  />

                  <label>Organization Type</label>
                  <select defaultValue="Technology">
                    <option>Technology</option>
                    <option>Education</option>
                    <option>Healthcare</option>
                    <option>Finance</option>
                    <option>Other</option>
                  </select>

                  <button
                    className="primary-button settings-save"
                    onClick={handleSave}
                  >
                    Save Company Details
                  </button>
                </div>
              )}

              {activeTab === "preferences" && (
                <div className="settings-panel">
                  <h2>Application Preferences</h2>
                  <p>Customize your HireFlow AI experience.</p>

                  <label>Language</label>
                  <select defaultValue="English">
                    <option>English</option>
                    <option>Tamil</option>
                  </select>

                  <label>Dashboard Theme</label>
                  <select defaultValue="Light">
                    <option>Light</option>
                    <option>Dark</option>
                  </select>

                  <label>Default Candidate View</label>
                  <select defaultValue="Table">
                    <option>Table</option>
                    <option>Cards</option>
                  </select>

                  <button
                    className="primary-button settings-save"
                    onClick={handleSave}
                  >
                    Save Preferences
                  </button>
                </div>
              )}

              {saved && (
                <p className="settings-success">
                  Changes saved in this session.
                </p>
              )}

            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Settings;
