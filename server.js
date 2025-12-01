// backend-page/server.js
const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// 🔹 MUST be before routes
app.use(express.json());
app.use(cookieParser());

// 🔹 CORS with credentials (cookies)
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3004"], // your React port in here
    credentials: true
  })
);

// Health check
app.get("/", (req, res) => {
  res.send("Pasovit Clothing E-commerce API running");
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Full server running at http://localhost:${PORT}`);
});
