const express = require("express");
const cors = require("cors");
const connectDB = require("./config");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/", require("./routes/auth.route"));
app.use("/", require("./routes/blog.route"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});