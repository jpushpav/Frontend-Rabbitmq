const BASE = process.env.REACT_APP_API_URL || "http://localhost:8080/api";
export async function createRecord(data) {
    const res = await fetch(`${BASE}/produce/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( { data })
    } );
    return res.text();
}

export async function updateRecord(id, data) {
    const res = await fetch(`${BASE}/produce/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( { id, data })
    } );
    return res.text();
}

export async function fetchRecords() {
    const res = await fetch(`${BASE}/records`);
    if (!res.ok) throw new Error("Failed to fetch records");
    return res.json();
}