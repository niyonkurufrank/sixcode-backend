
const express = require("express");
const { getHealth, getDbHealth } = require("../controllers/healthController");

const router = express.Router();

router.get("/db-health", getDbHealth);
router.get("/", getHealth);

module.exports = router;