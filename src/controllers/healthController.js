const prisma = require("../config/prisma");

function getHealth(req, res) {
  res.status(200).json({
    success: true,
    message: "API is healthy",
    timestamp: new Date().toISOString()
  });
}

async function getDbHealth(req, res) {
  try {
    await prisma.$connect();

    res.status(200).json({
      success: true,
      message: "Database connected successfully"
    });

  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
}

module.exports = { getHealth, getDbHealth };