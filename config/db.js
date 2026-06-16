const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect("mongodb://localhost:27017/assignment8");
  console.log("MongoDB Connected");
};

module.exports = connectDB;