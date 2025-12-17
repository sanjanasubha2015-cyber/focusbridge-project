const mongoose = require("mongoose");

module.exports = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/focusbridge";
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
};

