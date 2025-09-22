const mongoose = require("mongoose");

const ConnectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.error("MongoDB Connected Successfully:");
  } catch (err) {
    console.error("MongoDB Connection Failed:", err.message);
  }
};

module.exports = ConnectDB;
