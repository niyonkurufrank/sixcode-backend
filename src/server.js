const prisma = require("./config/prisma");
const app = require("./app");
const { PORT } = require("./config/env");

async function start() {
  try {
    await prisma.$connect();
    console.log("PostgreSQL connected (Prisma)");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

start();