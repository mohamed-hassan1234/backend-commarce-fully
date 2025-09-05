import express from "express";
import Clothing from "../models/clothes.model.js";

const router = express.Router();

/**
 * @route GET /api/clothing
 * @desc Get all clothing items
 * @access Public
 */
router.get("/", async (req, res) => {
  try {
    const clothing = await Clothing.find();
    res.json(clothing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route GET /api/clothing/:id
 * @desc Get a single clothing item by ID
 * @access Public
 */
router.get("/:id", async (req, res) => {
  try {
    const item = await Clothing.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route POST /api/clothing
 * @desc Create a new clothing item
 * @access Public (you can add auth if needed)
 */
router.post("/", async (req, res) => {
  try {
    const newItem = new Clothing(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @route PUT /api/clothing/:id
 * @desc Update clothing item by ID
 * @access Public (you can add auth if needed)
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Clothing.findByIdAndUpdate(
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
 * @route DELETE /api/clothing/:id
 * @desc Delete clothing item by ID
 * @access Public (you can add auth if needed)
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Clothing.findByIdAndDelete(req.params.id);
    if (!deletedItem)
      return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route GET /api/clothing/search
 * @desc Search clothing by name
 * @access Public
 */
router.get("/search/name", async (req, res) => {
  try {
    const { name } = req.query;
    if (!name)
      return res.status(400).json({ message: "Name query is required" });

    const results = await Clothing.find({
      name: { $regex: name, $options: "i" }, // case-insensitive
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/search/brand", async (req, res) => {
  try {
    const { brand } = req.query;
    const results = await Clothing.find({ brand: { $regex: brand, $options: "i" } });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/search/size", async (req, res) => {
  try {
    const { size } = req.query;
    const results = await Clothing.find({ size: { $regex: size, $options: "i" } });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/search/color", async (req, res) => {
  try {
    const { color } = req.query;
    const results = await Clothing.find({ color: { $regex: color, $options: "i" } });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;
