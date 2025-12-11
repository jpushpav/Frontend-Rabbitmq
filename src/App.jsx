/*import React, { useEffect, useState } from 'react';
import CreateForm from './components/CreateForm';
import UpdateForm from './components/UpdateForm';
import RecordList from './components/RecordList';
import { fetchRecords } from './api/api';

function App() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);

    const load = async () => {
        setLoading(true);
        try {
            const data = await fetchRecords();
            setRecords(data);
        } catch (e) {
            console.error(e);
            alert("Failed to load records: " + e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect (() => {
        load();
    }, []);
    return (
        <div style={{ maxWidth: 900, margin: "24px auto", fontFamily: "Arial" }}>
            <h1>Producer-Consumer Demo (Manual refresh)</h1>
            <p>After create/update, click <b>Refresh</b> to see processed changes.</p>
            <CreateForm onDone= {() => {}} />
            <UpdateForm onDone= {() => {}} />
            <div style={{ marginTop: 12 }}>
                {loading ? <div> Loading...</div>  :
                    <RecordList records={records} OnRefresh={load} />}
            </div>
        </div>
    );

}
export default App;*/