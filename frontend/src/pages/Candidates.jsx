
import { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const sampleCandidates = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    role: "Frontend Developer",
    skills: ["React", "JavaScript", "CSS"],
    experience: "2 years",
    score: 92,
    status: "Shortlisted",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    role: "Data Analyst",
    skills: ["Python", "SQL", "Power BI"],
    experience: "1 year",
    score: 88,
    status: "Shortlisted",
  },
  {
    id: 3,
    name: "Rahul Verma",
    email: "rahul@gmail.com",
    role: "Backend Developer",
    skills: ["Python", "FastAPI", "MongoDB"],
    experience: "3 years",
    score: 75,
    status: "Under Review",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    email: "sneha@gmail.com",
    role: "UI/UX Designer",
    skills: ["Figma", "Wireframing", "Prototyping"],
    experience: "2 years",
    score: 68,
    status: "Pending",
  },
  {
    id: 5,
    name: "Karthik Raj",
    email: "karthik@gmail.com",
    role: "AI Engineer",
    skills: ["Python", "Machine Learning", "TensorFlow"],
    experience: "4 years",
    score: 95,
    status: "Shortlisted",
  },
];

function Candidates({ onNavigate }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const filteredCandidates = useMemo(() => {
    return sampleCandidates.filter((candidate) => {
      const matchesSearch = [
        candidate.name,
        candidate.email,
        candidate.role,
        ...candidate.skills,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        filter === "All" || candidate.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [search, filter]);

  return (
    <div className="dashboard-layout">
      <Sidebar
        currentPage="candidates"
        onNavigate={onNavigate}
      />

      <main className="dashboard-main">
        <Topbar />

        <section className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <p className="welcome-text">Talent Management</p>
              <h1>Candidates</h1>
              <p className="dashboard-subtitle">
                Manage and review your recruitment pipeline.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => onNavigate?.("upload")}
            >
              + Add Candidates
            </button>
          </div>

          <div className="candidate-summary">
            <div className="candidate-summary-card">
              <span>Total Candidates</span>
              <h2>{sampleCandidates.length}</h2>
            </div>

            <div className="candidate-summary-card">
              <span>Shortlisted</span>
              <h2>
                {sampleCandidates.filter(
                  (c) => c.status === "Shortlisted"
                ).length}
              </h2>
            </div>

            <div className="candidate-summary-card">
              <span>Under Review</span>
              <h2>
                {sampleCandidates.filter(
                  (c) => c.status === "Under Review"
                ).length}
              </h2>
            </div>
          </div>

          <div className="dashboard-panel candidates-page-panel">
            <div className="candidate-toolbar">
              <input
                type="text"
                placeholder="Search name, email, role or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="candidate-search"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="candidate-filter"
              >
                <option value="All">All Candidates</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Under Review">Under Review</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

            <div className="candidate-table-wrapper">
              <table className="candidate-management-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Position</th>
                    <th>Experience</th>
                    <th>AI Score</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCandidates.map((candidate) => (
                    <tr key={candidate.id}>
                      <td>
                        <div className="candidate-identity">
                          <div className="candidate-avatar">
                            {candidate.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{candidate.name}</strong>
                            <p>{candidate.email}</p>
                          </div>
                        </div>
                      </td>

                      <td>{candidate.role}</td>
                      <td>{candidate.experience}</td>
                      <td>
                        <strong className="candidate-score">
                          {candidate.score}%
                        </strong>
                      </td>

                      <td>
                        <span
                          className={`candidate-status ${
                            candidate.status
                              .toLowerCase()
                              .replaceAll(" ", "-")
                          }`}
                        >
                          {candidate.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="view-candidate-button"
                          onClick={() =>
                            setSelectedCandidate(candidate)
                          }
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredCandidates.length === 0 && (
                <p className="empty-candidates">
                  No candidates found.
                </p>
              )}
            </div>
          </div>

          {selectedCandidate && (
            <div
              className="candidate-modal-overlay"
              onClick={() => setSelectedCandidate(null)}
            >
              <div
                className="candidate-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedCandidate(null)}
                >
                  ×
                </button>

                <h2>{selectedCandidate.name}</h2>
                <p>{selectedCandidate.email}</p>

                <div className="candidate-detail">
                  <strong>Position</strong>
                  <span>{selectedCandidate.role}</span>
                </div>

                <div className="candidate-detail">
                  <strong>Experience</strong>
                  <span>{selectedCandidate.experience}</span>
                </div>

                <div className="candidate-detail">
                  <strong>AI Score</strong>
                  <span>{selectedCandidate.score}%</span>
                </div>

                <div className="candidate-detail">
                  <strong>Status</strong>
                  <span>{selectedCandidate.status}</span>
                </div>

                <h3>Skills</h3>
                <div className="candidate-skills">
                  {selectedCandidate.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Candidates;
