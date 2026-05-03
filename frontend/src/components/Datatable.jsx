export default function DataTable({ columns, rows, loading, error, emptyMessage = "No records found." }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400 text-sm">
        Loading records…
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-5 py-4 text-sm font-mono">
        {error}
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400 text-sm">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                className="px-4 py-3 font-semibold text-slate-500 uppercase text-xs"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50 transition-colors">
              {columns.map((col) => (
                <td key={col} className="px-4 py-3 text-slate-700">
                  {row[col] === null || row[col] === undefined ? (
                    <span className="text-slate-300 italic">NULL</span>
                  ) : (
                    String(row[col])
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}