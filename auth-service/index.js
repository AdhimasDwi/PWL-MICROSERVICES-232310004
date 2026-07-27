require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
require("./config/passport");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Connect Database
connectDB();

// Middleware Utama
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Session & Passport Initialization
app.use(
  session({
    secret: process.env.SESSION_SECRET || "t1_ibik_b3st",
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Root Endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Auth Service Running Successfully",
  });
});

// Auth Routes
app.use("/auth", authRoutes);

// Jalankan Server
const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`✓ Auth Service running on http://localhost:${PORT}`);
});