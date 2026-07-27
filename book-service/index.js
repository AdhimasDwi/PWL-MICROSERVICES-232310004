require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bookRoutes = require("./routes/bookRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Book Management Service",
    status: "Running",
  });
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✓ MongoDB Connected"))
  .catch((err) => console.log(err.message));

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});