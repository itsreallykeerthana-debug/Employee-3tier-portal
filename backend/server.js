
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL connection

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root123",
    database: process.env.DB_NAME || "employee_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: { rejectUnauthorized: false },
    enableKeepAlive: true
});

// Test backend
app.get("/", (req, res) => {
    res.send("Employee Management Backend is running!");
});

// Get all employees
app.get("/employees", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM employees");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add employee
app.post("/employees", async (req, res) => {
    try {
        const { name, role } = req.body;

        const [result] = await db.query(
            "INSERT INTO employees (name, role) VALUES (?, ?)",
            [name, role]
        );

        res.status(201).json({
            message: "Employee added successfully",
            id: result.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete employee
app.delete("/employees/:id", async (req, res) => {
    try {
        await db.query(
            "DELETE FROM employees WHERE id = ?",
            [req.params.id]
        );

        res.json({ message: "Employee deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
