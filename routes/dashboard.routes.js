import express from "express";
import Book from "../models/book.model.js";
import Clothing from "../models/clothes.model.js";
import Electronics from "../models/electronics.model.js";
import Furniture from "../models/Furniture.model.js";
import Shoes from "../models/Shoes.js";

const router = express.Router();

// 🗂️ Map of categories and models
const categories = {
  books: Book,
  clothing: Clothing,
  electronics: Electronics,
  furniture: Furniture,
  shoes: Shoes,
};

/**
 * @route GET /api/dashboard
 * @desc Get grouped counts, totals, and warnings for all categories
 */
router.get("/", async (req, res) => {
  try {
    const results = {};

    await Promise.all(
      Object.entries(categories).map(async ([key, Model]) => {
        let groupField = "$name"; // Default grouping by name
        
        // For books, group by genre/category instead of individual book titles
        if (key === "books") {
          groupField = "$genre"; // Assuming your Book model has a 'genre' field
        }
        
        // Group by the appropriate field
        const grouped = await Model.aggregate([
          {
            $group: {
              _id: groupField,
              count: { $sum: 1 },
              totalPrice: { $sum: "$price" },
              avgPrice: { $avg: "$price" },
              minPrice: { $min: "$price" },
              maxPrice: { $max: "$price" },
              items: { $push: "$$ROOT" }, // Keep all products in this group
            },
          },
          { $sort: { count: -1 } }, // sort by stock descending
        ]);

        // Add warning if stock < 2
        const groupsWithWarnings = grouped.map((g) => ({
          name: g._id,
          count: g.count,
          totalPrice: g.totalPrice,
          avgPrice: parseFloat(g.avgPrice.toFixed(2)),
          minPrice: g.minPrice,
          maxPrice: g.maxPrice,
          warning:
            g.count < 2
              ? `⚠️ Stock for ${g._id} is low (only ${g.count} left)`
              : null,
        }));

        // Category totals
        const categoryTotals = grouped.reduce(
          (acc, curr) => {
            acc.count += curr.count;
            acc.totalPrice += curr.totalPrice;
            return acc;
          },
          { count: 0, totalPrice: 0 }
        );

        results[key] = {
          groups: groupsWithWarnings,
          totalCount: categoryTotals.count,
          totalPrice: categoryTotals.totalPrice,
        };
      })
    );

    // Overall totals
    const overall = Object.values(results).reduce(
      (acc, curr) => {
        acc.totalItems += curr.totalCount;
        acc.totalPrice += curr.totalPrice;
        return acc;
      },
      { totalItems: 0, totalPrice: 0 }
    );

    res.json({
      categories: results,
      overall,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;