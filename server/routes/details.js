import express from "express";
import Details from "../models/Details.js";

const router = express.Router();

// POST /api/details - save extra user details
router.post("/", async (req, res) => {
  try {
    const { userId, name, age, address, gender, otherDetails } = req.body;

    if (!userId || !name || !age || !address || !gender) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const details = await Details.create({
      userId,
      name,
      age,
      address,
      gender,
      otherDetails,
    });

    res.status(201).json({ message: "Details saved successfully", details });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
