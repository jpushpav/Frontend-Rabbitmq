import React, { useState } from "react";
import { createRecord }  from "../api/api";

export default function CreateForm({ onDone }) {
    const [data, setData] = useState("");
    const [status, setStatus] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setStatus("Submitting...");
        try {
            const text = await createRecord(data);
            setStatus("Submitting. " + text + " _ refresh the list to see changes.");
            setData("");
            if (onDone) onDone();
        } catch (err) {
            setStatus("Error: " + err.message);
        }
    };

    return (
        <div style = {{ border: "1px solid #ccc", padding: 12, marginBottom: 12 }}>
            <h3>Create Record</h3>
            <form onSubmit={submit}>
                <input
                value = {data}
                onChange={(e) => setData(e.target.value)}
                placeholder="Enter data"
                required
                style = {{ width: "70%", marginRight: 8 }}
                />
                <button type="submit">Create</button>
            </form>
            <div style={{ marginTop: 8}}>{status}</div>
            </div>


    );
}