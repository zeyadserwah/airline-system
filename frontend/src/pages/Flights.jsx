import { useState, useEffect } from "react";
import axios from "axios";

import SeatMap, { getPrice, getSeatClass } from "../components/Seatmap";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Flights() {
  //Flight list stuff
  const [allFlights, setAllFlights] = useState([]);
  const [flights, setFlights]       = useState([]);
  const [columns, setColumns]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [search, setSearch]         = useState("");

  //Booking flow stuff
  const [bookingStep, setBookingStep]       = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [occupiedSeats, setOccupiedSeats]   = useState([]);
  const [seatsLoading, setSeatsLoading]     = useState(false);
  const [selectedSeat, setSelectedSeat]     = useState(null);
  const [bookingError, setBookingError]     = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [form, setForm] = useState({
    passengerName:  "",
    passportNumber: "",
    phone:          "",
    email:          "",
  });

  useEffect(() => {
    axios.get(`${API}/api/flights`)
      .then((res) => {
        const data = res.data;
        setAllFlights(data);
        setFlights(data);
        if (data.length > 0) setColumns(Object.keys(data[0]));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.error || "Could not load flights. Is the backend running?");
        setLoading(false);
      });
  }, []);

  function handleSearch(e) {
    const val = e.target.value;
    setSearch(val)
    if (!val.trim()) {
      setFlights(allFlights);
    } else {
      const lower = val.toLowerCase();
      setFlights(
        allFlights.filter((row) =>
          Object.values(row).some((v) => v !== null && String(v).toLowerCase().includes(lower))
        )
      );
    }
  }

  function handleBook(flight) {
    setSelectedFlight(flight);
    setForm({ passengerName: "", passportNumber: "", phone: "", email: "" });
    setSelectedSeat(null);
    setBookingError(null)
    setSuccessMessage("")
    setBookingStep("details");
  }

  function handleDetailsNext(e) {
    e.preventDefault();
    if (!form.passengerName.trim() || !form.passportNumber.trim()) {
      setBookingError("Please fill in all required fields.");
      return;
    }
    setBookingError(null);
    setSeatsLoading(true);
    setBookingStep("seats");

    axios.get(`${API}/api/flights/${selectedFlight.flightID}/seats`)
      .then((res) => { setOccupiedSeats(res.data); setSeatsLoading(false); })
      .catch(() => { setOccupiedSeats([]); setSeatsLoading(false); });
  }

  async function handleConfirmBooking() {
    if (!selectedSeat) { setBookingError("Please select a seat first."); return; }
    setBookingLoading(true);
    setBookingError(null);

    const row = parseInt(selectedSeat.slice(0, -1));
    const { label: seatClass } = getSeatClass(row);
    const price = getPrice(row);

    try {
      const res = await axios.post(`${API}/api/book`, {
        passengerName:  form.passengerName,
        passportNumber: form.passportNumber,
        phone:          form.phone,
        email:          form.email,
        flightId:       selectedFlight.flightID,
        seatNumber:     selectedSeat,
        seatClass,
        price,
      });
      setSuccessMessage(res.data.message);
      setBookingStep("confirm")
    } catch (err) {
      setBookingError(err.response?.data?.error || "Booking failed. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  }

  function handleCloseBooking() {
    setBookingStep(null);
    setSelectedFlight(null);
    setSelectedSeat(null);
    setBookingError(null);
  }

  const seatRow       = selectedSeat ? parseInt(selectedSeat.slice(0, -1)) : null;
  const seatClassInfo = seatRow ? getSeatClass(seatRow) : null;
  const seatPrice     = seatRow ? getPrice(seatRow) : null

  return (
    <div>
      {/*Flight list*/}
      {bookingStep === null && (
        <>
          <div>
            <h1 className="font-semibold text-4xl mb-2">Flights</h1>
            <p className="mb-5">Select the flight you want to book</p>
          </div>
          <div className="mb-4">
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search by origin, destination, aircraft…"
              className="w-full sm:w-96 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
            />
          </div>

          {loading && <div className="text-center py-20 text-slate-400 text-sm">Loading flights…</div>}
          {error   && <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-5 py-4 text-sm">{error}</div>}
          {!loading && !error && flights.length === 0 && (
            <div className="text-center py-20 text-slate-400 text-sm">No flights found.</div>
          )}
          {!loading && !error && flights.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    {columns.map((col) => (
                      <th key={col} className="px-4 py-3 font-semibold text-slate-500 uppercase text-xs tracking-wide whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                    <th className="px-4 py-3 font-semibold text-slate-500 uppercase text-xs tracking-wide">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {flights.map((flight, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      {columns.map((col) => (
                        <td key={col} className="px-4 py-3 text-slate-700 whitespace-nowrap">
                          {flight[col] === null
                            ? <span className="text-slate-300 italic">NULL</span>
                            : col.toLowerCase().includes("time")
                            ? new Date(flight[col]).toLocaleString('en-GB', {
                                day: '2-digit', month: 'short', year: 'numeric',
                                hour: '2-digit', minute: '2-digit'
                              })
                            : String(flight[col])
                          }
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleBook(flight)}
                          className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors"
                        >
                          Book
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* Booking flow */}
      {bookingStep !== null && (
        <div>
          <div className="flex items-center gap-2 mb-6">
            <button onClick={handleCloseBooking} className="bg-sky-50 border border-sky-200 rounded-xl px-5 py-3 mt-[-30px] hover:text-sky-700 font-semibold">
              Back to Flights
            </button>
          </div>

          {/* Flight summary bar thingy*/}
          {selectedFlight && bookingStep !== "confirm" && (
            <div className="bg-sky-50 border border-sky-200 rounded-xl px-5 py-3 mb-6 flex flex-wrap gap-4 text-sm mt-[-10px]">
              <span className="font-bold text-sky-700">✈ {selectedFlight.origin} → {selectedFlight.destination}</span>
              <span className="text-slate-600">{selectedFlight.aircraftName}</span>
              <span className="text-slate-500">
                {new Date(selectedFlight.departureTime).toLocaleString('en-GB', {
                  day: '2-digit', month: 'short', year: 'numeric',
                  hour: '2-digit', minute: '2-digit'
                })}
              </span>
            </div>
          )}

          {/*Step 1: Passenger details*/}
          {bookingStep === "details" && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm max-w-lg ml-[325px] mt-[-10px]">
              <h3 className="text-lg font-bold text-slate-800 mb-1">Passenger Details</h3>
              <p className="text-slate-500 text-sm mb-6">Enter your information to continue to seat selection.</p>

              <form onSubmit={handleDetailsNext} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.passengerName}
                    onChange={(e) => setForm({ ...form, passengerName: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Passport Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.passportNumber}
                    onChange={(e) => setForm({ ...form, passportNumber: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Phone <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white"
                    required
                  />
                </div>

                {bookingError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
                    {bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm mt-2"
                >
                  Continue to Seat Selection 
                </button>
              </form>
            </div>
          )}

          {/*Step 2: Seat map*/}
          {bookingStep === "seats" && (
            <div>
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div className="bg-sky-50 border border-sky-200 rounded-xl px-5 py-3 mt-[-10px] hover:text-sky-700 font-semibold">
                  <h3 className="text-lg font-bold text-slate-800 mb-1">Choose Your Seat</h3>
                  <p className="text-sky-700 text-sm">Click an available seat to select it.</p>
                </div>
                <div className="fixed bg-white border border-slate-200 rounded-xl p-4 min-w-56 shadow-sm right-[150px]">
                  {selectedSeat ? (
                    <div className="text-sm space-y-1 mb-3">
                      <p className="font-bold text-slate-800 text-base">Seat {selectedSeat}</p>
                      <p className="text-slate-500">{seatClassInfo?.label} Class</p>
                      <p className="text-sky-600 font-semibold">${seatPrice}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400 mb-3">No seat selected yet.</p>
                  )}
                  {bookingError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded px-3 py-2 mb-3">
                      {bookingError}
                    </div>
                  )}
                  <button
                    onClick={handleConfirmBooking}
                    disabled={!selectedSeat || bookingLoading}
                    className="w-full bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    {bookingLoading ? "Booking…" : "Confirm Booking"}
                  </button>
                </div>
              </div>

              {seatsLoading ? (
                <div className="text-center py-16 text-slate-400 text-sm">Loading seat map…</div>
              ) : (
                <SeatMap
                  occupiedSeats={occupiedSeats}
                  selectedSeat={selectedSeat}
                  onSelectSeat={setSelectedSeat}
                />
              )}
            </div>
          )}

          {/*Step 3: LET'S GOOOOO*/}
          {bookingStep === "confirm" && (
            <div className="bg-white border border-emerald-200 rounded-2xl p-10 shadow-sm text-center max-w-md mx-auto">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Booking Confirmed!</h3>
              <p className="text-slate-500 text-sm mb-2">{successMessage}</p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-left my-5 space-y-1">
                <p><span className="font-semibold text-slate-600">Passenger:</span> {form.passengerName}</p>
                <p><span className="font-semibold text-slate-600">Passport:</span> {form.passportNumber}</p>
                <p><span className="font-semibold text-slate-600">Flight:</span> {selectedFlight.origin} → {selectedFlight.destination}</p>
                <p><span className="font-semibold text-slate-600">Aircraft:</span> {selectedFlight.aircraftName}</p>
                <p><span className="font-semibold text-slate-600">Seat:</span> {selectedSeat} ({seatClassInfo?.label} Class)</p>
                <p><span className="font-semibold text-slate-600">Price:</span> ${seatPrice}</p>
              </div>
              <button
                onClick={handleCloseBooking}
                className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors text-sm"
              >
                Back to Flights
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}