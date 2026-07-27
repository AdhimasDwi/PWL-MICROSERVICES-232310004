require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes");
const rabbitmq = require("./config/rabbitmq");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);

// MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✓ MongoDB Connected");
  })
  .catch((err) => {
    console.error("✗ MongoDB Connection Failed");
    console.error(err.message);
    process.exit(1);
  });

// Route utama
app.get("/", (req, res) => {
  res.json({
    message: "User Management Service",
    status: "Running",
  });
});

// Listen event book.created dari RabbitMQ
rabbitmq.consumeQueue("book_created", (data) => {
  console.log("📩 Event diterima:", data);
});

// Menjalankan server
const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});