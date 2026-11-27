const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 5000;

app.use(cors({
    origin: "http://localhost:3000"
}));

app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST || "jalmz-mysql",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "jalmz_db",
    waitForConnections: true,
    connectionLimit: 10
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "JALMZ Node.js API is running!",
        environment: process.env.NODE_ENV || "development"
    });
});

app.get("/api/db-test", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT DATABASE() AS databaseName, NOW() AS serverTime"
        );

        res.json({
            status: "success",
            message: "MySQL connected successfully!",
            database: rows[0].databaseName,
            serverTime: rows[0].serverTime
        });
    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            status: "error",
            message: "MySQL connection failed."
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`JALMZ API running on port ${PORT}`);
});