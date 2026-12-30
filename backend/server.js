
require("dotenv").config();
const mongoose = require("mongoose");
const express = require('express');
const problemRoutes = require("./routes/problemRoutes");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");
const app = express();


app.use(cors());
app.use(express.json());
app.use("/api/problems", problemRoutes);
app.use("/api/auth", authRoutes);

mongoose
   .connect(process.env.MONGO_URI)
   .then(()=>{console.log("db connected successfully!")})
   .catch((err) => console.log("db error:", err.message))
;
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
});

