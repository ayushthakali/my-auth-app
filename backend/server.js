const express = require("express");
const cors = require("cors");
const db = require("./db");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const authenticateToken = require("./middleware/authenticateToken");

dotenv.config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

db.run(
  `CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  email TEXT UNIQUE,
  password TEXT 
  )`,
  (err) => {
    if (err) {
      console.error("Error creating table.", err.message);
    } else {
      console.log("Users table created or already exists.");
    }
  }
);

app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`;
    db.run(sql, [username, email, hashedPassword], (err) => {
      if (err) {
        if (
          err.message.includes(
            "SQLITE_CONSTRAINT: UNIQUE constraint failed: users.email"
          )
        ) {
          console.error("SQLite error:", err.message);
          res.status(400).json({ error: "Email already exists!!" }); // response ko data ho so access garda res.data.error garna parcha
        } else {
          res.status(400).json({ error: err.message });
        }
      }
      res.json({ message: "User added succesfully!!" });
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = `SELECT * FROM users WHERE email = ?`;
  db.get(sql, [email], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!user) {
      return res.status(400).json({ error: "User not found." });
    }

    bcrypt.compare(password, user.password, (err, result) => {  //result is boolean
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (result) {
        const token = jwt.sign(
          { id: user.id, email: user.email, username: user.username },
          process.env.JWT_SECRET,
          { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        return res.json({ message: "Login successfull", token });
      } else {
        return res.status(400).json({ error: "Invalid password" });
      }
    });
  });
});

app.get("/", authenticateToken, (req, res) => {
  return res.json({ message: `Welcome ${req.user.username}`, user: req.user });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}
    http://localhost:5000/signup`);
});
