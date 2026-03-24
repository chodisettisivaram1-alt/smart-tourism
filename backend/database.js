const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./tourism.db", (err) => {
  if (err) {
    console.log("Database connection error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

// USERS TABLE
db.run(`
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstname TEXT,
  lastname TEXT,
  email TEXT UNIQUE,
  mobile TEXT,
  password TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// ADMIN TABLE
db.run(`
CREATE TABLE IF NOT EXISTS admin(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT
)
`);

// PACKAGES TABLE
db.run(`
CREATE TABLE IF NOT EXISTS packages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  packageName TEXT,
  fromCity TEXT,
  toCity TEXT,
  price INTEGER,
  duration TEXT,
  hotelType TEXT,
  transportType TEXT,
  slots INTEGER,
  description TEXT,
  image TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// BOOKINGS TABLE
db.run(`
CREATE TABLE IF NOT EXISTS bookings(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstname TEXT,
  lastname TEXT,
  email TEXT,
  mobile TEXT,
  destination TEXT,
  departureCity TEXT,
  travelDate TEXT,
  returnDate TEXT,
  travelers INTEGER,
  hotelType TEXT,
  roomType TEXT,
  transportType TEXT,
  specialRequests TEXT,
  status TEXT DEFAULT 'Confirmed',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// CONTACT MESSAGES TABLE
db.run(`
CREATE TABLE IF NOT EXISTS contact_messages(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fullname TEXT,
  email TEXT,
  phone TEXT,
  subject TEXT,
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// DEFAULT ADMIN
db.get(
  "SELECT * FROM admin WHERE email = ?",
  ["admin@gmail.com"],
  (err, row) => {
    if (err) {
      console.log("Admin check error:", err.message);
      return;
    }

    if (!row) {
      db.run(
        "INSERT INTO admin (email, password) VALUES (?, ?)",
        ["admin@gmail.com", "admin123"],
        (err) => {
          if (err) {
            console.log("Default admin insert error:", err.message);
          } else {
            console.log("Default admin created");
          }
        }
      );
    }
  }
);

// SAMPLE PACKAGES
db.get("SELECT COUNT(*) AS count FROM packages", (err, row) => {
  if (err) {
    console.log("Packages count error:", err.message);
    return;
  }

  if (row && row.count === 0) {
    db.run(
      `
      INSERT INTO packages 
      (packageName, fromCity, toCity, price, duration, hotelType, transportType, slots, description, image)
      VALUES
      ('Araku Valley Tour', 'Vizag', 'Araku', 4500, '2 Days / 1 Night', '3 Star', 'Bus', 15, 'Beautiful hill station tour', ''),
      ('Goa Beach Tour', 'Hyderabad', 'Goa', 8500, '3 Days / 2 Nights', '4 Star', 'Train', 20, 'Beach and nightlife package', ''),
      ('Tirupati Darshan', 'Chennai', 'Tirupati', 3000, '1 Day', 'Standard', 'Bus', 25, 'Temple visit package', ''),
      ('Kerala Nature Tour', 'Bangalore', 'Kerala', 12000, '4 Days / 3 Nights', '5 Star', 'Flight', 10, 'Backwaters and nature trip', '')
    `,
      (insertErr) => {
        if (insertErr) {
          console.log("Sample packages insert error:", insertErr.message);
        } else {
          console.log("Sample packages inserted");
        }
      }
    );
  }
});

module.exports = db;