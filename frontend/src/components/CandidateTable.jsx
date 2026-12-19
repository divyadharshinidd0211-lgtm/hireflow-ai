
const candidates = [
  {
    name: "Arun Kumar",
    role: "Python Developer",
    skills: "Python, SQL, FastAPI",
    score: 94,
    status: "Shortlisted"
  },
  {
    name: "Priya Sharma",
    role: "Data Analyst",
    skills: "Python, Power BI, SQL",
    score: 88,
    status: "Reviewed"
  },
  {
    name: "Rahul Verma",
    role: "ML Engineer",
    skills: "Python, ML, TensorFlow",
    score: 76,
    status: "Pending"
  },
  {
    name: "Sneha Patel",
    role: "Frontend Developer",
    skills: "React, JavaScript, CSS",
    score: 65,
    status: "Reviewed"
  }
];

function CandidateTable() {
  return (
    <div className="table-card">
      <div className="section-heading">
        <div>
          <h3>Recent Candidates</h3>
          <p>Latest candidate screening activity</p>
        </div>
        <button className="text-button">View All →</button>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Skills</th>
              <th>Match Score</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {candidates.map((candidate, index) => (
              <tr key={index}>
                <td>
                  <strong>{candidate.name}</strong>
                  <small>{candidate.role}</small>
                </td>

                <td>{candidate.skills}</td>

                <td>
                  <span className="score">
                    {candidate.score}%
                  </span>
                </td>

                <td>
                  <span className={`status ${candidate.status.toLowerCase()}`}>
                    {candidate.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CandidateTable;
