import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import userRouter from "./routes/user.route.js";
import adminRouter from "./routes/admin.routes.js";
import electronicsRoutes from "./routes/electronics.routes.js";
import clothingRoutes from "./routes/clothing.routes.js";
import shoesRoutes from "./routes/shoes.routes.js";
import furnitureRoutes from "./routes/furniture.routes.js";
import bookRoutes from "./routes/book.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import sendRoutes from "./routes/send.routes.js";
import orderRoutes from "./routes/orders.js";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3050;

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// Enhanced CORS setup
app.use(
  cors({
    origin: "http://localhost:5176",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Serve admin page
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

// API Routes
app.use("/api/user", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/electronics", electronicsRoutes);
app.use("/api/clothing", clothingRoutes);
app.use("/api/shoes", shoesRoutes);
app.use("/api/furniture", furnitureRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/send", sendRoutes);
app.use("/api/orders", orderRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// 404 handler (fixed for Express v5)
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📊 Admin Dashboard: http://localhost:${PORT}/admin`);
      console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to database", error);
    process.exit(1);
  }
};

startServer();
