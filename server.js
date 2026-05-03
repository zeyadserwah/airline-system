const express = require("express");
const cors = require("cors");
const sql = require("mssql/msnodesqlv8");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MS SQL Config
const dbConfig = {
  connectionString: "Driver={ODBC Driver 17 for SQL Server};Server=ZEYAD\\SQLEXPRESS;Database=AirlineSystem;Trusted_Connection=yes;",
  driver: "msnodesqlv8",
};

//Connection Pool
let pool;

async function connectDB() {
  try {
    pool = await sql.connect(dbConfig);
    console.log("✅ Connected to MS SQL database");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}

//Routes 

// GET /api/tables
app.get("/api/tables", async (req, res) => {
  try {
    const result = await pool.request().query(
      "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE' ORDER BY TABLE_NAME"
    );
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/table/:name
app.get("/api/table/:name", async (req, res) => {
  const tableName = req.params.name;
  try {
    const tablesResult = await pool.request().query(
      "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'"
    );
    const validTables = tablesResult.recordset.map((t) => t.TABLE_NAME);
    if (!validTables.includes(tableName))
      return res.status(400).json({ error: "Invalid table name." });
    const result = await pool.request().query(`SELECT * FROM [${tableName}]`);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/query
app.post("/api/query", async (req, res) => {
  const { query, params } = req.body;
  if (!query) return res.status(400).json({ error: "No query provided." });

  try {
    const request = pool.request();
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        request.input(key, value);
      }
    }
    const result = await request.query(query);
    if (result.recordset) {
      res.json({
        columns: result.recordset.length > 0 ? Object.keys(result.recordset[0]) : [],
        rows: result.recordset,
        rowCount: result.recordset.length,
        rowsAffected: null,
      });
    } else {
      res.json({
        columns: [],
        rows: [],
        rowCount: 0,
        rowsAffected: result.rowsAffected?.[0] ?? 0,
      });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Airline Routes ───────────────────────────────────────────────────────────

// GET /api/flights
// Schema: flightID, origin, destination, aircraftName, departureTime, arrivalTime
app.get("/api/flights", async (req, res) => {
  try {
    const result = await pool.request().query(
      "SELECT * FROM flights ORDER BY departureTime"
    );
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/flights/:id/seats — occupied seats for a specific flight
app.get("/api/flights/:id/seats", async (req, res) => {
  try {
    const result = await pool
      .request()
      .input("flightId", sql.Int, req.params.id)
      .query(
        "SELECT seatNumber FROM tickets WHERE flightID = @flightId"
      );
    res.json(result.recordset.map((r) => r.seatNumber));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/passengers
// Schema: passengerID, passengerName, passportNumber, phone, email
app.get("/api/passengers", async (req, res) => {
  try {
    const result = await pool.request().query(
      "SELECT * FROM passengers ORDER BY passengerID"
    );
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/tickets — joined with passenger and flight info
app.get("/api/tickets", async (req, res) => {
  try {
    const result = await pool.request().query(`
      SELECT
        t.ticketID,
        p.passengerName,
        f.origin,
        f.destination,
        f.departureTime,
        t.seatNumber,
        t.class,
        t.price
      FROM tickets t
      JOIN passengers p ON t.passengerID = p.passengerID
      JOIN flights    f ON t.flightID    = f.flightID
      ORDER BY f.departureTime DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// This handles the booking
app.post("/api/book", async (req, res) => {
  const { passengerName, passportNumber, phone, email, flightId, seatNumber, seatClass, price } = req.body;

  if (!passengerName || !passportNumber || !flightId || !seatNumber) {
    return res.status(400).json({ error: "Missing required booking fields." });
  }

  try {
    // We check if the seat isn't taken
    const seatCheck = await pool
      .request()
      .input("flightId", sql.Int, flightId)
      .input("seatNumber", sql.VarChar, seatNumber)
      .query(
        "SELECT COUNT(*) AS cnt FROM tickets WHERE flightID = @flightId AND seatNumber = @seatNumber"
      );

    if (seatCheck.recordset[0].cnt > 0) {
      return res.status(409).json({ error: "This seat was just taken. Please choose another." });
    }

    // We check if this passenger already exists or not
    let passengerId;
    const existing = await pool
      .request()
      .input("passport", sql.VarChar, passportNumber)
      .query("SELECT passengerID FROM passengers WHERE passportNumber = @passport");

    if (existing.recordset.length > 0) {
      passengerId = existing.recordset[0].passengerID;
    } else {
      const inserted = await pool
        .request()
        .input("name",     sql.VarChar, passengerName)
        .input("passport", sql.VarChar, passportNumber)
        .input("phone", sql.Int, phone ? parseInt(phone) : 0)
        .input("email",    sql.VarChar, email || null)
        .query(
          "INSERT INTO passengers (passengerName, passportNumber, phone, email) OUTPUT INSERTED.passengerID VALUES (@name, @passport, @phone, @email)"
        );
      passengerId = inserted.recordset[0].passengerID;
    }

    // Insert ticket
    await pool
      .request()
      .input("passengerId", sql.Int,          passengerId)
      .input("flightId",    sql.Int,          flightId)
      .input("seatNumber",  sql.VarChar,      seatNumber)
      .input("class",       sql.VarChar,      seatClass)
      .input("price",       sql.Decimal(10,2), price)
      .query(
        "INSERT INTO tickets (passengerID, flightID, seatNumber, class, price) VALUES (@passengerId, @flightId, @seatNumber, @class, @price)"
      );

    res.json({ success: true, message: `Seat ${seatNumber} booked successfully!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// This starts everything 🥲
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});