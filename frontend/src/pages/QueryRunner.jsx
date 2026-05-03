import { useState } from "react";
import axios from "axios";
import DataTable from "../components/DataTable";


const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

const EXAMPLES = [
  // We can add more or change if we want
  "SELECT TOP 10 * FROM Flights",
  "SELECT TOP 10 * FROM Passengers",
  "SELECT TOP 10 * FROM Tickets",
  "SELECT COUNT(*) AS TotalTickets FROM Tickets",
  "SELECT Origin, Destination, COUNT(*) AS Flights FROM Flights GROUP BY Origin, Destination",
  "INSERT INTO Passengers (Name, PassportNumber, Phone) VALUES ('Jane Doe', 'B98765432', '+1 555 0000')",
  "UPDATE Tickets SET Status = 'Cancelled' WHERE TicketID = 1",
];

const QUERY_TYPES = [
  { label: "SELECT", color: "bg-sky-100 text-sky-700" },
  { label: "INSERT", color: "bg-emerald-100 text-emerald-700" },
  { label: "UPDATE", color: "bg-amber-100 text-amber-700" },
  { label: "DELETE", color: "bg-red-100 text-red-700" },
];

function detectQueryType(query) {
  const q = query.trim().toUpperCase();
  if (q.startsWith("SELECT")) return "SELECT";
  if (q.startsWith("INSERT")) return "INSERT";
  if (q.startsWith("UPDATE")) return "UPDATE";
  if (q.startsWith("DELETE")) return "DELETE";
  return null;
}

export default function QueryRunner() {
  const [query, setQuery]             = useState("");
  const [columns, setColumns]         = useState([]);
  const [rows, setRows]               = useState([]);
  const [rowCount, setRowCount]       = useState(null);
  const [rowsAffected, setRowsAffected] = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState(null);

  const detectedType = detectQueryType(query);
  const typeStyle = QUERY_TYPES.find((t) => t.label === detectedType);

  function handleRun() {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setRows([]);
    setColumns([]);
    setRowCount(null);
    setRowsAffected(null);

    axios.post(`${API}/api/query`, { query })
      .then((res) => {
        setColumns(res.data.columns);
        setRows(res.data.rows);
        setRowCount(res.data.rowCount);
        setRowsAffected(res.data.rowsAffected);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.error || "Something went wrong.");
        setLoading(false);
      });
  }


  return (
    <div>
      <h1 className="font-semibold text-4xl mb-2">Quary Runner</h1>
      <p className="mb-5">Run any SQL quary you want!</p>

      {/* Example handler*/}
      <div className="flex flex-wrap gap-2 mb-4">
        {EXAMPLES.map((q) => {
          const type = detectQueryType(q);
          const style = QUERY_TYPES.find((t) => t.label === type);
          return (
            <button
              key={q}
              onClick={() => setQuery(q)}
              className={`text-xs border px-3 py-1.5 rounded-full transition-colors truncate max-w-xs font-medium ${
                style ? style.color + " border-transparent hover:opacity-80" : "bg-white border-slate-300 text-slate-600"
              }`}
              title={q}
            >
              {q}
            </button>
          );
        })}
      </div>

      {/* Editor */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm mb-5">
        <div className="flex items-center justify-between px-5 pt-3 pb-2 border-b border-slate-100">
          <span className="text-xs text-slate-400 font-mono">SQL Editor</span>
          
        </div>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={6}
          spellCheck={false}
          className="w-full px-5 py-4 text-sm text-slate-700 font-mono resize-y focus:outline-none bg-white placeholder-slate-300"
        />
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 bg-slate-50">
          
          <button
            onClick={handleRun}
            disabled={loading || !query.trim()}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            {loading ? "Running…" : "Run Query"}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-5 py-3 text-sm mb-5 font-mono">
          {error}
          <br />
          <br />
          <p>You idiot 😂</p>
        </div>
      )}

      {/* Write query result*/}
      {rowsAffected !== null && !loading && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg px-5 py-3 text-sm mb-5 font-semibold">
          ✓ Query executed successfully — {rowsAffected} row{rowsAffected !== 1 ? "s" : ""} affected.
        </div>
      )}

      {/* SELECT results */}
      {rowCount !== null && !loading && (
        <div>
          <p className="text-sm text-slate-500 mb-3">
            Returned <span className="font-semibold text-sky-600">{rowCount}</span> row{rowCount !== 1 ? "s" : ""}
          </p>
          <DataTable
            columns={columns}
            rows={rows}
            loading={false}
            error={null}
            emptyMessage="Query returned no results."
          />
        </div>
      )}
    </div>
  );
}