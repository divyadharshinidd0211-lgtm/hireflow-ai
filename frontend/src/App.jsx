
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import ResumeUpload from "./pages/ResumeUpload";
import Candidates from "./pages/Candidates";
import Jobs from "./pages/Jobs"; 
import Settings from "./pages/Settings";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      {currentPage === "dashboard" && (
        <Dashboard
          onNewScreening={() => setCurrentPage("upload")}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === "upload" && (
        <ResumeUpload
          onBack={() => setCurrentPage("dashboard")}
        />
      )}

      {currentPage === "candidates" && (
        <Candidates onNavigate={handleNavigate} />
      )}

      {currentPage === "jobs" && (
        <Jobs onNavigate={handleNavigate} />
      )}
      {currentPage === "settings" && (
        <Settings onNavigate={handleNavigate} />
      )}
    </>
  );
}

export default App;
