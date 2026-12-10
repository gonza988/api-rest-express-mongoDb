

const mongoose = require("mongoose");

const DEFAULT_MONGODB_URI = "mongodb://127.0.0.1:27017/eventify";

const connectDB = async (uri = process.env.MONGODB_URI || DEFAULT_MONGODB_URI) => {
  await mongoose.connect(uri);
  console.log("Base de datos conectada correctamente");
  return mongoose.connection;
};

module.exports = connectDB;
module.exports.DEFAULT_MONGODB_URI = DEFAULT_MONGODB_URI;