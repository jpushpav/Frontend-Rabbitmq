import React from "react";

export default function RecordList ({ records, OnRefresh }) {
    return (
        <div style = {{ border: "1px solid #ccc", padding: 12 }}>
            <h3>Records</h3>
            <button onClick={OnRefresh} style = {{ marginBottom: 10 }}>
                Refresh
            </button>
            <table style = {{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        <th style={{ padding: 6 }}>ID</th>
                        <th style={{ padding: 6 }}>Data</th>
                    </tr>
                </thead>
                <tbody>
                    {records.length === 0 && (
                        <tr>
                            <td colSpan="2" style={{ padding: 6}}> No records found.</td>
                        </tr>
                    )}
                    {records.map((r) => (
                        <tr key={r.id} style={{ borderBottom: "1px solid #f1f1f1" }}>
                            <td style={{ padding: 6 }}>{r.id}</td>
                            <td style={{ padding: 6 }}>{r.data}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

