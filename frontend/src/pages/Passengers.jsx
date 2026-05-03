import { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "../components/DataTable";


const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Passengers() {
  const [allRows, setAllRows] = useState([]);
  const [rows, setRows]       = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [search, setSearch]   = useState("");

  useEffect(() => {
    axios.get(`${API}/api/passengers`)
      .then((res) => {
        const data = res.data;
        setAllRows(data);
        setRows(data);
        if (data.length > 0) setColumns(Object.keys(data[0]));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.error || "Could not load passengers. Is the backend running?");
        setLoading(false);
      });
  }, []);

  function handleSearch(e) {
    const val = e.target.value;
    setSearch(val);
    if (!val.trim()) {
      setRows(allRows);
    } else {
      const lower = val.toLowerCase();
      setRows(
        allRows.filter((row) =>
          Object.values(row).some((v) =>
            v !== null && String(v).toLowerCase().includes(lower)
          )
        )
      );
    }
  }

  return (
    <div>
      <h1 className="font-semibold text-4xl mb-2">Passengers</h1>
      <p className="mb-5">All the passengers that are registered in the system</p>
      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search by name, passport, email…"
          className="w-full sm:w-96 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white"
        />
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        loading={loading}
        error={error}
        emptyMessage="No passengers match your search."
      />
    </div>
  );
}