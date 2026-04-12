const BASE_URL = "http://localhost:8080/api";
const USER_ID = 1;

export const getApplications = async () => {
  const res = await fetch(`${BASE_URL}/applications?userId=${USER_ID}`);
  return res.json();
};

export const createApplication = async (app) => {
  const res = await fetch(`${BASE_URL}/applications?userId=${USER_ID}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(app),
  });
  return res.json();
};

export const updateStatus = async (id, status) => {
  const res = await fetch(`${BASE_URL}/applications/${id}/status?status=${status}`, {
    method: "PUT",
  });
  return res.json();
};

export const deleteApplication = async (id) => {
  await fetch(`${BASE_URL}/applications/${id}`, { method: "DELETE" });
};