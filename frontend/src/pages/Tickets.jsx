import { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "../components/DataTable";


const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Tickets() {
  const [allRows, setAllRows]         = useState([]);
  const [rows, setRows]               = useState([]);
  const [columns, setColumns]         = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [search, setSearch]           = useState("");
  const [classFilter, setClassFilter] = useState("All");

  useEffect(() => {
    axios.get(`${API}/api/tickets`)
      .then((res) => {
        const data = res.data;
        setAllRows(data);
        setRows(data);
        if (data.length > 0) setColumns(Object.keys(data[0]));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.error || "Could not load tickets. Is the backend running?");
        setLoading(false);
      });
  }, []);

  function applyFilters(searchVal, cls, data) {
    let filtered = data;
    if (cls !== "All") filtered = filtered.filter((r) => r.class === cls);
    if (searchVal.trim()) {
      const lower = searchVal.toLowerCase();
      filtered = filtered.filter((row) =>
        Object.values(row).some((v) =>
          v !== null && String(v).toLowerCase().includes(lower)
        )
      );
    }
    setRows(filtered);
  }

  function handleSearch(e) {
    setSearch(e.target.value);
    applyFilters(e.target.value, classFilter, allRows);
  }

  function handleClass(e) {
    setClassFilter(e.target.value);
    applyFilters(search, e.target.value, allRows);
  }

  return (
    <div>
     <h1 className="font-semibold text-4xl mb-2">Tickets</h1>
      <p className="mb-5">All the tickets released with passenger and flight details</p>

      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search by passenger, seat, route…"
          className="w-full sm:w-72 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent bg-white"
        />
        <select
          value={classFilter}
          onChange={handleClass}
          className="border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-violet-400"
        >
          <option value="All">All Classes</option>
          <option value="Economy">Economy</option>
          <option value="Business">Business</option>
          <option value="First">First Class</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        loading={loading}
        error={error}
        emptyMessage="No tickets match your filters."
      />
    </div>
  );
}