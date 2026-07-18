const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { createWorkerProfile } = require("../controllers/worker.controller");

// Create Worker Profile
router.post("/profile", authMiddleware, createWorkerProfile);

module.exports = router;