import express from "express";
import Order from "../models/Order.js";
import authenticateToken from "../middleware/authenticateToken.js";

const router = express.Router();

/**
 * CREATE ORDER  (Logged-in users)
 */
router.post("/", authenticateToken, async (req, res) => {
  try {
    const order = new Order({
      ...req.body,
      userId: req.user.id, // link to logged-in user
    });

    const savedOrder = await order.save();
    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: savedOrder,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

/**
 * GET ALL ORDERS (Admin only)
 */
router.get("/", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden: Admins only" });
    }
    const orders = await Order.find().sort({ orderDate: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * GET MY ORDERS (Logged-in user)
 */
router.get("/my-orders", authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({
      orderDate: -1,
    });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * GET SINGLE ORDER BY ID (User can see own, admin can see any)
 */
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (req.user.role !== "admin" && order.userId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden: Not your order" });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * UPDATE ORDER (User can update own order, admin can update any)
 */
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (req.user.role !== "admin" && order.userId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden: Not your order" });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Order updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

/**
 * DELETE ORDER (User can delete own order, admin can delete any)
 */
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    if (req.user.role !== "admin" && order.userId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden: Not your order" });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
