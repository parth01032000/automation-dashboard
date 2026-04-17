const BASE_URL = "http://localhost:8000";

export async function processAutomation(title, description, data) {
  const res = await fetch(`${BASE_URL}/api/automation/process`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, data }),
  });
  if (!res.ok) throw new Error("Processing failed");
  return res.json();
}

export async function fetchReports() {
  const res = await fetch(`${BASE_URL}/api/reports/list`);
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
}

export async function fetchReportById(id) {
  const res = await fetch(`${BASE_URL}/api/reports/${id}`);
  if (!res.ok) throw new Error("Report not found");
  return res.json();
}
