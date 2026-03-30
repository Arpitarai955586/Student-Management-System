const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const ConnectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log('MongoDB connected');
  } catch (err) {
    console.log("DB Error:", err.message);
  }
};

module.exports = ConnectDB;