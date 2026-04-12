import { useState } from "react";
import { createApplication } from "../api";

function AddJobForm({ onJobAdded }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!company || !role) return;

    const newApp = { companyName: company, roleTitle: role, notes: notes };
    const created = await createApplication(newApp);
    onJobAdded(created);

    setCompany("");
    setRole("");
    setNotes("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Add New Application</h2>
      <input
        style={styles.input}
        placeholder="Company name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <input
        style={styles.input}
        placeholder="Role title"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <textarea
        style={styles.input}
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <button style={styles.button} type="submit">Add Application</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "20px",
    background: "#1e1e2e",
    borderRadius: "12px",
    marginBottom: "24px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #444",
    background: "#2a2a3e",
    color: "white",
    fontSize: "14px",
  },
  button: {
    padding: "10px",
    borderRadius: "8px",
    background: "#7c6af7",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default AddJobForm;