import express from "express";
import Electronics from "../models/electronics.model.js";

const router = express.Router();

/**
 * @route GET /api/electronics
 * @desc Get all electronics
 * @access Public
 */
router.get("/", async (req, res) => {
  try {
    const electronics = await Electronics.find();
    res.json(electronics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route GET /api/electronics/:id
 * @desc Get a single electronic item
 * @access Public
 */
router.get("/:id", async (req, res) => {
  try {
    const item = await Electronics.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route POST /api/electronics
 * @desc Create a new electronic item
 * @access Public
 */
router.post("/", async (req, res) => {
  try {
    const newItem = new Electronics(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @route PUT /api/electronics/:id
 * @desc Update an electronic item
 * @access Public
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Electronics.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedItem)
      return res.status(404).json({ message: "Item not found" });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @route DELETE /api/electronics/:id
 * @desc Delete an electronic item
 * @access Public
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Electronics.findByIdAndDelete(req.params.id);
    if (!deletedItem)
      return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route GET /api/electronics/search
 * @desc Search electronics by name
 * @access Public
 */
router.get("/search/name", async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ message: "Name query is required" });

    const results = await Electronics.find({
      name: { $regex: name, $options: "i" }
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



export default router;
