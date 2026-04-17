import React, { useState } from "react";

export default function DataInput({ onSubmit, loading }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rawData, setRawData] = useState('{"customer": "Acme Corp", "amount": 5000}');
  const [parseError, setParseError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(rawData);
      setParseError(null);
      onSubmit(title, description, parsed);
    } catch {
      setParseError("Invalid JSON in data field");
    }
  };

  return (
    <div style={{ background: "#f9f9f9", padding: "24px", borderRadius: "8px", marginBottom: "32px" }}>
      <h2 style={{ marginTop: 0 }}>New Automation Job</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "16px" }}>
          <label>Title</label><br />
          <input value={title} onChange={(e) => setTitle(e.target.value)}
            required style={{ width: "100%", padding: "8px", marginTop: "4px", boxSizing: "border-box" }} />
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label>Description</label><br />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)}
            required rows={3} style={{ width: "100%", padding: "8px", marginTop: "4px", boxSizing: "border-box" }} />
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label>Data (JSON)</label><br />
          <textarea value={rawData} onChange={(e) => setRawData(e.target.value)}
            rows={4} style={{ width: "100%", padding: "8px", marginTop: "4px", fontFamily: "monospace", boxSizing: "border-box" }} />
          {parseError && <p style={{ color: "red", margin: "4px 0 0" }}>{parseError}</p>}
        </div>
        <button type="submit" disabled={loading}
          style={{ background: "#0070f3", color: "#fff", border: "none", padding: "10px 24px", borderRadius: "6px", cursor: "pointer", fontSize: "16px" }}>
          {loading ? "Processing..." : "Run Automation"}
        </button>
      </form>
    </div>
  );
}
