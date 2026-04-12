import JobCard from "./JobCard";

const COLUMNS = ["Applied", "Interviewing", "Offer", "Rejected", "Withdrawn"];

const COLORS = {
  Applied: "#7c6af7",
  Interviewing: "#f7a26a",
  Offer: "#6af7a2",
  Rejected: "#f76a6a",
  Withdrawn: "#aaaaaa",
};

function KanbanBoard({ jobs, onStatusChange, onDelete }) {
  return (
    <div style={styles.board}>
      {COLUMNS.map((col) => (
        <div key={col} style={styles.column}>
          <h2 style={{ ...styles.colHeader, borderBottom: `3px solid ${COLORS[col]}` }}>
            {col}
            <span style={styles.count}>
              {jobs.filter((j) => j.status === col).length}
            </span>
          </h2>
          {jobs
            .filter((j) => j.status === col)
            .map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onStatusChange={onStatusChange}
                onDelete={onDelete}
              />
            ))}
          {jobs.filter((j) => j.status === col).length === 0 && (
            <p style={styles.empty}>No applications</p>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  board: {
    display: "flex",
    gap: "16px",
    overflowX: "auto",
    paddingBottom: "16px",
  },
  column: {
    minWidth: "220px",
    flex: 1,
    background: "#13131f",
    borderRadius: "12px",
    padding: "16px",
  },
  colHeader: {
    color: "white",
    fontSize: "16px",
    marginBottom: "16px",
    paddingBottom: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    background: "#2a2a3e",
    borderRadius: "50%",
    width: "24px",
    height: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    color: "#aaa",
  },
  empty: {
    color: "#444",
    fontSize: "13px",
    textAlign: "center",
    marginTop: "20px",
  },
};

export default KanbanBoard;