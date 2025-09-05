import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/admin.model.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, email, password, secretKey } = req.body;
    if (await Admin.findOne({ email })) return res.status(400).json({ message: "Email exists" });

    const admin = new Admin({ username, email, password, secretKey });
    await admin.save();
    res.status(201).json({ message: "Admin registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password, secretKey } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "Admin not found" });
    if (admin.secretKey !== secretKey) return res.status(400).json({ message: "Invalid secret key" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.JWT_SECRET || "secretkey", { expiresIn: "1d" });
    res.json({ token, adminId: admin._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Dashboard (protected)
router.get("/dashboard", adminAuth, async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select("-password -secretKey");
  res.json(admin);
});


// Update profile (email, password)
router.put("/update", adminAuth, async (req, res) => {
  try {
    const { email, password } = req.body;
    const updateData = {};

    if (email) updateData.email = email;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(
      req.admin.id,
      { $set: updateData },
      { new: true }
    ).select("-password -secretKey");

    res.json({ message: "Profile updated", admin: updatedAdmin });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete account
router.delete("/delete", adminAuth, async (req, res) => {
  try {
    await Admin.findByIdAndDelete(req.admin.id);
    res.json({ message: "Admin account deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Logout (frontend will just remove token, but optional endpoint)
router.post("/logout", adminAuth, (req, res) => {
  // In JWT, logout is handled by client (remove token).
  res.json({ message: "Logged out successfully" });
});


// Delete account (requires secret key)
router.delete("/delete", adminAuth, async (req, res) => {
  try {
    const { secretKey } = req.body;
    const admin = await Admin.findById(req.admin.id);

    if (!admin) return res.status(404).json({ message: "Admin not found" });
    if (admin.secretKey !== secretKey) return res.status(400).json({ message: "Invalid secret key" });

    await Admin.findByIdAndDelete(req.admin.id);
    res.json({ message: "Admin account deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// In your admin routes file

// Admin Dashboard (protected) - Return timestamps
router.get("/dashboard", adminAuth, async (req, res) => {
  const admin = await Admin.findById(req.admin.id).select("-password -secretKey");
  res.json({
    ...admin.toObject(),
    createdAt: admin.createdAt,
    updatedAt: admin.updatedAt
  });
});

// Update profile - Return timestamps
router.put("/update", adminAuth, async (req, res) => {
  try {
    const { email, password } = req.body;
    const updateData = {};

    if (email) updateData.email = email;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(
      req.admin.id,
      { $set: updateData },
      { new: true }
    ).select("-password -secretKey");

    res.json({ 
      message: "Profile updated", 
      admin: {
        ...updatedAdmin.toObject(),
        createdAt: updatedAdmin.createdAt,
        updatedAt: updatedAdmin.updatedAt
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;
