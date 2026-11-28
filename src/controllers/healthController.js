
const pool = require("../config/db");
function getHealth(req, res) {
res.status(200).json({
success: true,
message: "API is healthy",
timestamp: new Date().toISOString()
});
}

module.exports = { getHealth };

async function getDbHealth(req, res) {
    try {
        const result = await pool.query("SELECT NOW()")
        res.status.json(200).json({
            success: true,
            message:"DB is health",
            dbTime:result.rows[0].now
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message:"DB connection failed",
            error: err.message
        })
    }
}

module.exports.getDbHealth = getDbHealth;