// routes/shoes.routes.js
import express from "express";
import Shoes from "../models/Shoes.js";

const router = express.Router();

/**
 * @route GET /api/shoes
 * @desc Get all shoes
 * @access Public
 */
router.get("/", async (req, res) => {
  try {
    const shoes = await Shoes.find();
    res.json(shoes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route GET /api/shoes/:id
 * @desc Get a single shoe by ID
 * @access Public
 */
router.get("/:id", async (req, res) => {
  try {
    const shoe = await Shoes.findById(req.params.id);
    if (!shoe) return res.status(404).json({ message: "Shoe not found" });
    res.json(shoe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route POST /api/shoes
 * @desc Create a new shoe
 * @access Public (add auth if needed)
 */
router.post("/", async (req, res) => {
  try {
    const newShoe = new Shoes(req.body);
    const savedShoe = await newShoe.save();
    res.status(201).json(savedShoe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @route PUT /api/shoes/:id
 * @desc Update shoe by ID
 * @access Public (add auth if needed)
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedShoe = await Shoes.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedShoe)
      return res.status(404).json({ message: "Shoe not found" });
    res.json(updatedShoe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @route DELETE /api/shoes/:id
 * @desc Delete shoe by ID
 * @access Public (add auth if needed)
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedShoe = await Shoes.findByIdAndDelete(req.params.id);
    if (!deletedShoe)
      return res.status(404).json({ message: "Shoe not found" });
    res.json({ message: "Shoe deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @route GET /api/shoes/search
 * @desc Search shoes by name
 * @access Public
 */
router.get("/search/name", async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ message: "Name query is required" });

    const results = await Shoes.find({
      name: { $regex: name, $options: "i" }, // case-insensitive search
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
