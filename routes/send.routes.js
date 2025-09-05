// routes/sendRoutes.js
import express from "express";
import Send from "../models/send.model.js"; // adjust path if needed

const router = express.Router();

// ✅ POST - create new form submission
router.post("/", async (req, res) => {
  try {
    const { productName, quantity, email, whatsappNumber, anyAdvice } = req.body;

    const newSend = new Send({
      productName,
      quantity,
      email,
      whatsappNumber,
      anyAdvice,
    });

    const savedData = await newSend.save();
    res.status(201).json(savedData);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ GET - fetch all submissions
router.get("/", async (req, res) => {
  try {
    const allSends = await Send.find().sort({ createdAt: -1 }); // latest first
    res.json(allSends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ GET - fetch single submission by ID
router.get("/:id", async (req, res) => {
  try {
    const singleSend = await Send.findById(req.params.id);
    if (!singleSend) {
      return res.status(404).json({ message: "Submission not found" });
    }
    res.json(singleSend);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE submission by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Send.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Submission not found" });
    res.json({ message: "Submission deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
