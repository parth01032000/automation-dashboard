import React, { useState } from "react";
import DataInput from "./components/DataInput";
import ReportDashboard from "./components/ReportDashboard";
import { processAutomation } from "./services/api";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [latestReport, setLatestReport] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (title, description, data) => {
    setLoading(true);
    setError(null);
    try {
      const report = await processAutomation(title, description, data);
      setLatestReport(report);
    } catch (err) {
      setError("Failed to process. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ borderBottom: "2px solid #e5e7eb", paddingBottom: "16px" }}>
        Internal Automation & Reporting System
      </h1>
      {error && <p style={{ color: "red", background: "#fef2f2", padding: "12px", borderRadius: "6px" }}>{error}</p>}
      <DataInput onSubmit={handleSubmit} loading={loading} />
      <ReportDashboard latestReport={latestReport} />
    </div>
  );
}
