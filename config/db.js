const mongoose = require('mongoose');

const ConnectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/studentDB');
    console.log('MongoDB connected');
  } catch (err) {
    console.log("DB Error:", err.message);
  }
};

module.exports = ConnectDB;