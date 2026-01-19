const mongoose = require("mongoose");
const mongoURI = process.env.Mongoos_URI;
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });

const connectDB  = mongoose.connection;
module.exports = connectDB ;
