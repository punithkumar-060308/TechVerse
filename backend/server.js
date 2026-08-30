const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Registration = require("./models/Registration");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("TechVerse Backend is Running!");
});

// Registration API
app.post("/api/registrations", async (req, res) => {
  try {
    console.log("Data received from React:", req.body);

    const registration = new Registration(req.body);

    const savedRegistration = await registration.save();

    console.log("Saved to MongoDB:", savedRegistration);

    res.status(201).json({
      message: "Registration successful!",
      data: savedRegistration,
    });
  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 2206;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });