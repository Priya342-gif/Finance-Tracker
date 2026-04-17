const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(express.json()); // json data read karega
app.use(cors()); // frontend connect allow

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/expense", require("./routes/expense"));

// database connect
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});