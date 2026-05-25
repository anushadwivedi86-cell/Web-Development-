const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "SYSTEM",
    database: "college_db"
});

db.connect(err => {
    if (err) {
        console.error("DB Connection Failed: " + err.message);
        return;
    }
    console.log("Connected to MySQL Database!");
});

// Advanced Search Route (Covers Name, City, and Course)
app.get('/api/search', (req, res) => {
    const { query } = req.query;
    const sql = "SELECT * FROM colleges WHERE name LIKE ? OR city LIKE ? OR courses LIKE ?";
    const searchTerm = `%${query}%`;

    db.query(sql, [searchTerm, searchTerm, searchTerm], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));