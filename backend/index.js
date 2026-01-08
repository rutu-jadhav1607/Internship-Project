// backend/index.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
  console.log('➡️ Incoming request:', req.method, req.url);
  next();
});

// ✅ Connect to MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Rutu@555',
  database: 'students_leave',
});

db.connect(err => {
  if (err) {
    console.error('❌ MySQL Connection Failed:', err);
  } else {
    console.log('✅ MySQL Connected!');
  }
});

// ✅ Test route
app.get('/', (req, res) => {
  res.send('Backend running');
});

// ✅ Student Login Route (used by your React Login page)
app.post('/student-login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  const query = "SELECT * FROM students WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length > 0) {
      const student = results[0];
      delete student.password; // hide password in response
      res.json({ success: true, student });
    } else {
      res.json({ success: false, message: 'Invalid credentials' });
    }
  });
});

// ✅ Get all students
app.get('/students', (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// ✅ Add a new student
app.post('/students', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  db.query(
    "INSERT INTO students (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId });
    }
  );
});

// ✅ Delete a student
app.delete('/students/:id', (req, res) => {
  db.query("DELETE FROM students WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// ✅ Start server
app.listen(5000, () => {
  console.log('🚀 Server running on port 5000');
});
