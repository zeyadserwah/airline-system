
const COLUMNS = ["A", "B", "C", "D", "E", "F"];
const ROWS = Array.from({ length: 30 }, (_, i) => i + 1);

function getSeatClass(row) {
  if (row <= 5)  return { label: "First",    color: "zone-first" }
  if (row <= 15) return { label: "Business", color: "zone-business" }
  return             { label: "Economy",  color: "zone-economy" }
}

function getPrice(row) {
  if (row <= 5)  return 900
  if (row <= 15) return 500
  return 250
}

export default function SeatMap({ occupiedSeats = [], selectedSeat, onSelectSeat }) {
  const occupiedSet = new Set(occupiedSeats);

  return (
    <div className="pl-[300px] mt-[-70px]">
      <div className="flex items-center gap-5 mb-5 flex-wrap text-xs font-medium mr-100 pl-[-500px] self-center">
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-emerald-400 inline-block"></span> Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-sky-500 inline-block"></span> Selected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-slate-300 inline-block"></span> Occupied
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-amber-300 inline-block"></span> First Class (1–5)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-violet-300 inline-block"></span> Business (6–15)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-slate-200 inline-block border border-slate-300"></span> Economy (16–30)
        </span>
      </div>
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5  w-[500px] self-center">
       

        {/* This just adds column headers */}
        <div className="flex items-center gap-5.5 mb-2 pl-10">
          {["A", "B", "C"].map(col => (
            <div key={col} className="w-8 text-center text-xs font-bold text-slate-500 ml-1 gap-5">{col}</div>
          ))}
          <div className="w-6"></div> {/* aisle */}
          {["D", "E", "F"].map(col => (
            <div key={col} className="w-8 text-center text-xs font-bold text-slate-500 gap-8 ">{col}</div>
          ))}
        </div>

        {/* This adds seat rows */}
        <div className="flex flex-col gap-1">
          {ROWS.map((row) => {
            const { label, color } = getSeatClass(row);
            const showZoneLabel =
              row === 1 || row === 6 || row === 16;
            const zoneColors = {
              "zone-first":    "text-amber-600 bg-amber-50 border-amber-200",
              "zone-business": "text-violet-600 bg-violet-50 border-violet-200",
              "zone-economy":  "text-slate-500 bg-slate-100 border-slate-200",
            };

            return (
              <div key={row}>
                {showZoneLabel && (
                  <div className={`text-center text-xs font-semibold py-0.5 mb-1 mt-2 rounded border ${zoneColors[color]}`}>
                    {label} Class
                  </div>
                )}
                <div className="flex items-center gap-[21px]">
                  {/* This adds row numbers*/}
                  <div className="w-8 text-right text-xs text-slate-400 pr-1 font-mono">
                    {row}
                  </div>

                  {/* This controls the left seats */}
                  {["A", "B", "C"].map((col) => {
                    const seatId = `${row}${col}`;
                    const isOccupied = occupiedSet.has(seatId);
                    const isSelected = selectedSeat === seatId;

                    let seatStyle =
                      "w-8 h-8 rounded text-xs font-semibold transition-all duration-100 border ";

                    if (isOccupied) {
                      seatStyle += "bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed";
                    } else if (isSelected) {
                      seatStyle += "bg-sky-500 border-sky-600 text-white cursor-pointer scale-110 shadow-md";
                    } else {
                      seatStyle += "bg-emerald-400 border-emerald-500 text-white cursor-pointer hover:bg-emerald-500 hover:scale-105";
                    }

                    return (
                      <button
                        key={col}
                        className={seatStyle}
                        disabled={isOccupied}
                        onClick={() => onSelectSeat(isSelected ? null : seatId)}
                        title={isOccupied ? `${seatId} — Occupied` : `${seatId} — ${label} Class`}
                      >
                        {isSelected ? "✓" : ""}
                      </button>
                    );
                  })}

                  <div className="w-7"></div>

                  {/* This controls the right seat*/}
                  {["D", "E", "F"].map((col) => {
                    const seatId = `${row}${col}`;
                    const isOccupied = occupiedSet.has(seatId);
                    const isSelected = selectedSeat === seatId;

                    let seatStyle =
                      "w-8 h-8 rounded text-xs font-semibold transition-all duration-100 border ";

                    if (isOccupied) {
                      seatStyle += "bg-slate-300 border-slate-400 text-slate-500 cursor-not-allowed";
                    } else if (isSelected) {
                      seatStyle += "bg-sky-500 border-sky-600 text-white cursor-pointer scale-110 shadow-md";
                    } else {
                      seatStyle += "bg-emerald-400 border-emerald-500 text-white cursor-pointer hover:bg-emerald-500 hover:scale-105";
                    }

                    return (
                      <button
                        key={col}
                        className={seatStyle}
                        disabled={isOccupied}
                        onClick={() => onSelectSeat(isSelected ? null : seatId)}
                      >
                        {isSelected ? "✓" : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export { getPrice, getSeatClass };