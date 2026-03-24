const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

// SIGNUP API
app.post("/signup", (req, res) => {
  const { firstname, lastname, email, mobile, password } = req.body;

  const checkSql = `SELECT * FROM users WHERE email = ?`;

  db.get(checkSql, [email], (checkErr, existingUser) => {
    if (checkErr) {
      console.log("Signup check error:", checkErr.message);
      return res.status(500).json({ message: "Error creating account" });
    }

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const sql = `
      INSERT INTO users (firstname, lastname, email, mobile, password)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(sql, [firstname, lastname, email, mobile, password], function (err) {
      if (err) {
        console.log("Signup error:", err.message);
        return res.status(500).json({ message: "Error creating account" });
      }

      res.json({ message: "Account created successfully" });
    });
  });
});

// COMMON LOGIN API (ADMIN + USER)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const adminSql = `
    SELECT id, email
    FROM admin
    WHERE email = ? AND password = ?
  `;

  db.get(adminSql, [email, password], (adminErr, adminRow) => {
    if (adminErr) {
      console.log("Admin login check error:", adminErr.message);
      return res.status(500).json({ message: "Error" });
    }

    if (adminRow) {
      return res.json({
        message: "Admin login successful",
        role: "admin",
        admin: adminRow,
      });
    }

    const userSql = `
      SELECT id, firstname, lastname, email, mobile
      FROM users
      WHERE email = ? AND password = ?
    `;

    db.get(userSql, [email, password], (userErr, userRow) => {
      if (userErr) {
        console.log("User login error:", userErr.message);
        return res.status(500).json({ message: "Error" });
      }

      if (userRow) {
        return res.json({
          message: "Login successful",
          role: "user",
          user: userRow,
        });
      }

      return res.status(401).json({ message: "Invalid login credentials" });
    });
  });
});

// OPTIONAL ADMIN LOGIN API
app.post("/admin-login", (req, res) => {
  const { email, password } = req.body;

  const sql = `
    SELECT id, email
    FROM admin
    WHERE email = ? AND password = ?
  `;

  db.get(sql, [email, password], (err, row) => {
    if (err) {
      console.log("Admin login error:", err.message);
      return res.status(500).json({ message: "Error" });
    }

    if (row) {
      res.json({
        message: "Admin login successful",
        admin: row,
      });
    } else {
      res.status(401).json({ message: "Invalid admin login" });
    }
  });
});

// GET USERS
app.get("/users", (req, res) => {
  const sql = `
    SELECT id, firstname, lastname, email, mobile
    FROM users
    ORDER BY id DESC
  `;

  db.all(sql, [], (err, rows) => {
    if (err) {
      console.log("Fetch users error:", err.message);
      return res.status(500).json({ message: "Error" });
    }

    res.json(rows);
  });
});

// DELETE USER
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM users WHERE id = ?`;

  db.run(sql, [id], function (err) {
    if (err) {
      console.log("Delete user error:", err.message);
      return res.status(500).json({ message: "Failed to delete user" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  });
});

// DELETE BOOKING
app.delete("/bookings/:id", (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM bookings WHERE id = ?`;

  db.run(sql, [id], function (err) {
    if (err) {
      console.log("Delete booking error:", err.message);
      return res.status(500).json({ message: "Failed to delete booking" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ message: "Booking deleted successfully" });
  });
});

// BOOKING API
app.post("/booking", (req, res) => {
  console.log("Booking data received:", req.body);

  const {
    firstname,
    lastname,
    email,
    mobile,
    destination,
    departureCity,
    travelDate,
    returnDate,
    travelers,
    hotelType,
    roomType,
    transportType,
    specialRequests,
  } = req.body;

  const sql = `
    INSERT INTO bookings
    (
      firstname,
      lastname,
      email,
      mobile,
      destination,
      departureCity,
      travelDate,
      returnDate,
      travelers,
      hotelType,
      roomType,
      transportType,
      specialRequests
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      firstname,
      lastname,
      email,
      mobile,
      destination,
      departureCity,
      travelDate,
      returnDate,
      travelers,
      hotelType,
      roomType,
      transportType,
      specialRequests,
    ],
    function (err) {
      if (err) {
        console.log("Booking insert error:", err.message);
        return res.status(500).json({ message: err.message });
      }

      res.json({
        message: "Booking successful",
        bookingId: this.lastID,
      });
    }
  );
});

// GET BOOKINGS
app.get("/bookings", (req, res) => {
  const sql = `SELECT * FROM bookings ORDER BY id DESC`;

  db.all(sql, [], (err, rows) => {
    if (err) {
      console.log("Fetch bookings error:", err.message);
      return res.status(500).json({ message: "Error" });
    }

    res.json(rows);
  });
});

// SAVE CONTACT MESSAGE
app.post("/contact", (req, res) => {
  const { fullname, email, phone, subject, message } = req.body;

  const sql = `
    INSERT INTO contact_messages (fullname, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [fullname, email, phone, subject, message], function (err) {
    if (err) {
      console.log("Contact message insert error:", err.message);
      return res.status(500).json({ message: "Failed to send message" });
    }

    res.json({
      message: "Your message has been submitted successfully",
      id: this.lastID,
    });
  });
});

// GET CONTACT MESSAGES
app.get("/contact-messages", (req, res) => {
  const sql = `SELECT * FROM contact_messages ORDER BY id DESC`;

  db.all(sql, [], (err, rows) => {
    if (err) {
      console.log("Fetch contact messages error:", err.message);
      return res.status(500).json({ message: "Error fetching messages" });
    }

    res.json(rows);
  });
});

// DELETE CONTACT MESSAGE
app.delete("/contact-messages/:id", (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM contact_messages WHERE id = ?`;

  db.run(sql, [id], function (err) {
    if (err) {
      console.log("Delete contact message error:", err.message);
      return res.status(500).json({ message: "Failed to delete message" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.json({ message: "Message deleted successfully" });
  });
});

// GET ALL PACKAGES
app.get("/packages", (req, res) => {
  db.all("SELECT * FROM packages", [], (err, rows) => {
    if (err) {
      console.log("Fetch packages error:", err.message);
      return res.status(500).json({ message: "Error fetching packages" });
    }

    res.json(rows);
  });
});

// SEARCH PACKAGES
app.post("/search", (req, res) => {
  const { fromCity, toCity } = req.body;

  const sql = `
    SELECT * FROM packages
    WHERE fromCity LIKE ? AND toCity LIKE ?
  `;

  db.all(sql, [`%${fromCity}%`, `%${toCity}%`], (err, rows) => {
    if (err) {
      console.log("Search packages error:", err.message);
      return res.status(500).json({ message: "Error searching packages" });
    }

    res.json(rows);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});