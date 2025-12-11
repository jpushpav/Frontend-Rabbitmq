import React, { useState } from "react";
import { updateRecord }  from "../api/api";

export default function UpdateForm({ onDone }) {
    const [id, setId] = useState("");
    const [data, setData] = useState("");
    const [status, setStatus] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setStatus("Submitting...");
        try {
            const text = await updateRecord(Number (id), data);
            setStatus("Submitting. " + text + " _ refresh the list to see changes.");
            setId("");
            setData("");
            if (onDone) onDone();
        } catch (err) {
            setStatus("Error: " + err.message);
        }
    };

    return (
        <div style = {{ border: "1px solid #ccc", padding: 12, marginBottom: 12 }}>
            <h3>Update Record</h3>
            <form onSubmit={submit}>
                <input
                value = {id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Record ID"
                required
                style = {{ width: "20%", marginRight: 8 }}
                />
                <input
                value={data}
                onChange={(e) => setData(e.target.value)}
                placeholder="New data"
                required
                style = {{ width: "45%", marginRight: 8 }}
                />
                <button type="submit">Update</button>
            </form>
            <div style={{ marginTop: 8}}>{status}</div>
            </div>


    );
}