import express from "express";
import Furniture from "../models/Furniture.model.js";

const router = express.Router();

// ✅ Create furniture
router.post("/", async (req, res) => {
  try {
    const furniture = new Furniture(req.body);
    await furniture.save();
    res.status(201).json(furniture);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ Get all furniture
router.get("/", async (req, res) => {
  try {
    const furniture = await Furniture.find();
    res.json(furniture);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Get single furniture by ID
router.get("/:id", async (req, res) => {
  try {
    const furniture = await Furniture.findById(req.params.id);
    if (!furniture) return res.status(404).json({ message: "Furniture not found" });
    res.json(furniture);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Update furniture by ID
router.put("/:id", async (req, res) => {
  try {
    const furniture = await Furniture.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated document
    );
    if (!furniture) return res.status(404).json({ message: "Furniture not found" });
    res.json(furniture);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ✅ Delete furniture by ID
router.delete("/:id", async (req, res) => {
  try {
    const furniture = await Furniture.findByIdAndDelete(req.params.id);
    if (!furniture) return res.status(404).json({ message: "Furniture not found" });
    res.json({ message: "Furniture deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Search furniture by name
router.get("/search/:name", async (req, res) => {
  try {
    const regex = new RegExp(req.params.name, "i"); // case-insensitive
    const furniture = await Furniture.find({ name: regex });
    res.json(furniture);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
