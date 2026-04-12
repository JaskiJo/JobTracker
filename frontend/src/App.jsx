import { useState, useEffect } from "react";
import { getApplications } from "./api";
import AddJobForm from "./components/AddJobForm";
import KanbanBoard from "./components/KanbanBoard";

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const data = await getApplications();
      setJobs(data);
    } catch (err) {
      console.error("Could not load jobs:", err);
    }
  };

  const handleJobAdded = (newJob) => {
    setJobs((prev) => [...prev, newJob]);
  };

  const handleStatusChange = (id, newStatus) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: newStatus } : j))
    );
  };

  const handleDelete = (id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Job Application Tracker</h1>
      <AddJobForm onJobAdded={handleJobAdded} />
      <KanbanBoard
        jobs={jobs}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0d0d1a",
    padding: "32px",
    fontFamily: "sans-serif",
  },
  title: {
    color: "white",
    fontSize: "28px",
    marginBottom: "24px",
    textAlign: "center",
  },
};

export default App;
