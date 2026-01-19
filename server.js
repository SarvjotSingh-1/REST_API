require("dotenv").config({ quiet: true });
const express = require("express");
const app = express();
const port = process.env.PORT || 5000;
app.use(express.json());
const bodyParser = require("body-parser");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

// Connect to Database
connectDB;
app.use(express.json());
app.use(bodyParser.json()); //req.body

//middleware to log requests

const logRequestDeatails = (req, res, next) => {
  console.log(
    `Request Method is ->  ${req.method} and request Made to  ${req.url} at ${new Date().toISOString()}`,
  );
  next();
};

// app.use(logRequestDeatails);//to print log request details
// Routes
app.use("/api/auth", userRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${process.env.PORT}`);
});
