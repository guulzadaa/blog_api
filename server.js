const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const blogRoutes = require("./routes/blogRoutes");

const app = express();
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

app.use("/blogs", blogRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running: http://localhost:${process.env.PORT}`);
});
