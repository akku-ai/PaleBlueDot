const express = require("express");
const router = express.Router();
const MaterialityFactor = require("../models/MaterialityFactor");

//get all materiality metrics
router.get("/", async (req,res) => {
    try {
        const factors = await MaterialityFactor.find({});
        res.json(factors);
    }catch (error) {
        res.status(500).json({message:error.message});
    }
});

// Optional: filter by ESG category
router.get("/category/:category", async (req, res) => {
  try {
    const factors = await MaterialityFactor.find({ esgCategory: req.params.category });
    res.json(factors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;