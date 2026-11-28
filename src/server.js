const { result } = require("pg");
const pool = require("../src/config/db");
const app = require("./app");
const { PORT } = require("./config/env");
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

pool.query("SELECT NOW()").then((result) => {
    console.log("DB connected, rows:", result.rows);
}).catch((err) => {
    console.error("DB connection failed:", err.message);
})