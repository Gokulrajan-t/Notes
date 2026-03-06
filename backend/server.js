const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/notepad")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// routes
const noteRoutes = require("./routes/notes");
app.use("/notes", noteRoutes);

// server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});