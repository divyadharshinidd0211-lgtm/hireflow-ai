
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function Jobs({ onNavigate }) {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      department: "Engineering",
      location: "Chennai",
      type: "Full-time",
      applicants: 24,
      status: "Active",
      description: "Build responsive web applications using React.",
    },
    {
      id: 2,
      title: "Data Analyst",
      department: "Analytics",
      location: "Remote",
      type: "Full-time",
      applicants: 18,
      status: "Active",
      description: "Analyze data and create business dashboards.",
    },
    {
      id: 3,
      title: "AI/ML Engineer",
      department: "Artificial Intelligence",
      location: "Bangalore",
      type: "Internship",
      applicants: 12,
      status: "Closed",
      description: "Develop and evaluate machine learning solutions.",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    department: "",
    location: "",
    type: "Full-time",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newJob = {
      id: Date.now(),
      ...formData,
      applicants: 0,
      status: "Active",
    };

    setJobs((previous) => [newJob, ...previous]);

    setFormData({
      title: "",
      department: "",
      location: "",
      type: "Full-time",
      description: "",
    });

    setShowForm(false);
  };

  const toggleJobStatus = (jobId) => {
    setJobs((previous) =>
      previous.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status:
                job.status === "Active" ? "Closed" : "Active",
            }
          : job
      )
    );
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
        currentPage="jobs"
        onNavigate={onNavigate}
      />

      <main className="dashboard-main">
        <Topbar />

        <section className="dashboard-content">

          <div className="dashboard-heading">
            <div>
              <p className="welcome-text">Recruitment Workspace</p>
              <h1>Jobs Management</h1>
              <p className="dashboard-subtitle">
                Create and manage your organization's job openings.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setShowForm(true)}
            >
              + Create Job
            </button>
          </div>

          <div className="candidate-summary">
            <div className="candidate-summary-card">
              <span>Total Jobs</span>
              <h2>{jobs.length}</h2>
            </div>

            <div className="candidate-summary-card">
              <span>Active Jobs</span>
              <h2>
                {jobs.filter((job) => job.status === "Active").length}
              </h2>
            </div>

            <div className="candidate-summary-card">
              <span>Total Applicants</span>
              <h2>
                {jobs.reduce(
                  (total, job) => total + job.applicants,
                  0
                )}
              </h2>
            </div>
          </div>

          <div className="jobs-section-heading">
            <h2>Available Positions</h2>
            <p>Manage your current job openings.</p>
          </div>

          <div className="jobs-grid">
            {jobs.map((job) => (
              <div className="job-card" key={job.id}>

                <div className="job-card-top">
                  <div className="job-icon">▣</div>

                  <span
                    className={`job-status ${
                      job.status.toLowerCase()
                    }`}
                  >
                    {job.status}
                  </span>
                </div>

                <h3>{job.title}</h3>

                <p className="job-department">
                  {job.department}
                </p>

                <div className="job-information">
                  <span>📍 {job.location}</span>
                  <span>💼 {job.type}</span>
                </div>

                <div className="job-applicants">
                  <strong>{job.applicants}</strong>
                  <span>Applicants</span>
                </div>

                <div className="job-card-actions">
                  <button
                    className="job-view-button"
                    onClick={() => setSelectedJob(job)}
                  >
                    View Details
                  </button>

                  <button
                    className="job-toggle-button"
                    onClick={() => toggleJobStatus(job.id)}
                  >
                    {job.status === "Active" ? "Close" : "Reopen"}
                  </button>
                </div>

              </div>
            ))}
          </div>

          {jobs.length === 0 && (
            <div className="empty-jobs">
              No jobs created yet. Create your first job opening.
            </div>
          )}

          {showForm && (
            <div
              className="candidate-modal-overlay"
              onClick={() => setShowForm(false)}
            >
              <div
                className="job-form-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>

                <h2>Create New Job</h2>
                <p>Add the details of your new job opening.</p>

                <form onSubmit={handleSubmit}>
                  <label>Job Title</label>
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. React Developer"
                    required
                  />

                  <label>Department</label>
                  <input
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="e.g. Engineering"
                    required
                  />

                  <label>Location</label>
                  <input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Chennai / Remote"
                    required
                  />

                  <label>Employment Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                  </select>

                  <label>Job Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the role and responsibilities..."
                    rows="4"
                    required
                  />

                  <button
                    type="submit"
                    className="primary-button job-submit-button"
                  >
                    Create Job
                  </button>
                </form>
              </div>
            </div>
          )}

          {selectedJob && (
            <div
              className="candidate-modal-overlay"
              onClick={() => setSelectedJob(null)}
            >
              <div
                className="candidate-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedJob(null)}
                >
                  ×
                </button>

                <h2>{selectedJob.title}</h2>

                <p>{selectedJob.department}</p>

                <div className="candidate-detail">
                  <strong>Location</strong>
                  <span>{selectedJob.location}</span>
                </div>

                <div className="candidate-detail">
                  <strong>Employment</strong>
                  <span>{selectedJob.type}</span>
                </div>

                <div className="candidate-detail">
                  <strong>Applicants</strong>
                  <span>{selectedJob.applicants}</span>
                </div>

                <h3>Job Description</h3>
                <p>{selectedJob.description}</p>
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  );
}

export default Jobs;
