const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");
try {
  require("dotenv").config();
} catch (e) {}

const app = express();
const mongodb = require("./mongooseConnect");

// Connect to Database
mongodb();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api", require("./Routes/CreateUser"));
app.use("/api", require("./Routes/DisplayData"));
app.use("/api", require("./Routes/CartOrderData"));
app.use("/api", require("./Routes/CustOrderData"));

// Production Static Assets
app.use(express.static(path.join(__dirname, "../client/build")));
app.get("*", (req, res) =>
  res.sendFile(path.join(__dirname, "../client/build/index.html"))
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Food Court Server is running on port ${PORT}`);
});

