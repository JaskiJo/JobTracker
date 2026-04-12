import { updateStatus, deleteApplication } from "../api";

const STATUSES = ["Applied", "Interviewing", "Offer", "Rejected", "Withdrawn"];

function JobCard({ job, onStatusChange, onDelete }) {
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    await updateStatus(job.id, newStatus);
    onStatusChange(job.id, newStatus);
  };

  const handleDelete = async () => {
    await deleteApplication(job.id);
    onDelete(job.id);
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.company}>{job.companyName}</h3>
      <p style={styles.role}>{job.roleTitle}</p>
      {job.notes && <p style={styles.notes}>{job.notes}</p>}
      <p style={styles.date}>Applied: {job.dateApplied}</p>
      <select
        style={styles.select}
        value={job.status}
        onChange={handleStatusChange}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <button style={styles.deleteBtn} onClick={handleDelete}>Delete</button>
    </div>
  );
}

const styles = {
  card: {
    background: "#1e1e2e",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "12px",
    borderLeft: "4px solid #7c6af7",
  },
  company: {
    margin: "0 0 4px 0",
    color: "white",
    fontSize: "16px",
  },
  role: {
    margin: "0 0 8px 0",
    color: "#aaa",
    fontSize: "14px",
  },
  notes: {
    margin: "0 0 8px 0",
    color: "#888",
    fontSize: "13px",
    fontStyle: "italic",
  },
  date: {
    margin: "0 0 8px 0",
    color: "#666",
    fontSize: "12px",
  },
  select: {
    width: "100%",
    padding: "6px",
    borderRadius: "6px",
    border: "1px solid #444",
    background: "#2a2a3e",
    color: "white",
    marginBottom: "8px",
  },
  deleteBtn: {
    width: "100%",
    padding: "6px",
    borderRadius: "6px",
    background: "#ff4444",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default JobCard;