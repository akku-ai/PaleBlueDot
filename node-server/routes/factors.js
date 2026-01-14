// routes/factors.js
const express = require("express");
const router = express.Router();
const ConversionFactor = require("../models/ConversionFactor");

// GET all conversion factors
router.get("/", async (req, res) => {
  try {
    const factors = await ConversionFactor.find({});
    res.json(factors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Optionally: GET factors filtered by scope
router.get("/scope/:scope", async (req, res) => {
  try {
    const factors = await ConversionFactor.find({ scope: req.params.scope });
    res.json(factors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
