import React, { useEffect, useState } from "react";
import { fetchReports } from "../services/api";

function StatusBadge({ status }) {
  const color = status === "completed" ? "#16a34a" : status === "in_progress" ? "#d97706" : "#6b7280";
  return (
    <span style={{ background: color, color: "#fff", padding: "2px 10px", borderRadius: "12px", fontSize: "12px" }}>
      {status}
    </span>
  );
}

export default function ReportDashboard({ latestReport }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports().then(setReports).catch(console.error);
  }, []);

  return (
    <div>
      {latestReport && (
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "8px", padding: "24px", marginBottom: "32px" }}>
          <h2 style={{ marginTop: 0 }}>Latest Result: {latestReport.title}</h2>
          <p><strong>Status:</strong> <StatusBadge status={latestReport.status} /></p>
          <p><strong>Items Processed:</strong> {latestReport.metrics.items_processed}</p>
          <p><strong>Success Rate:</strong> {latestReport.metrics.success_rate}%</p>
          <p><strong>Sheets Sync:</strong> {latestReport.sheets_sync}</p>
          <details>
            <summary style={{ cursor: "pointer", color: "#0070f3" }}>View full JSON</summary>
            <pre style={{ background: "#1e1e1e", color: "#d4d4d4", padding: "16px", borderRadius: "6px", overflow: "auto", fontSize: "13px" }}>
              {JSON.stringify(latestReport, null, 2)}
            </pre>
          </details>
        </div>
      )}

      <h2>Past Reports</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #e5e7eb", textAlign: "left" }}>
            <th style={{ padding: "8px" }}>Title</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}>Items</th>
            <th style={{ padding: "8px" }}>Success Rate</th>
            <th style={{ padding: "8px" }}>Created</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r) => (
            <tr key={r.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={{ padding: "8px" }}>{r.title}</td>
              <td style={{ padding: "8px" }}><StatusBadge status={r.status} /></td>
              <td style={{ padding: "8px" }}>{r.metrics.items_processed}</td>
              <td style={{ padding: "8px" }}>{r.metrics.success_rate}%</td>
              <td style={{ padding: "8px" }}>{r.created}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
