const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// Connect to MongoDB
mongoose
  .connect(
    "mongodb+srv://hasnathtamim333_db_user:NQ2gJ38rgmE8RDL3@cluster0.8285cxl.mongodb.net/"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:5173/",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);
// Middleware
app.use(cookieParser());
app.use(express.json());

// Routes
app.listen(PORT, () => {
  console.log(`Hasnath Server is running on port ${PORT}`);
});
