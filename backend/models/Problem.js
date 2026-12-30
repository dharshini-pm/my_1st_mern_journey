const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
  title: String,
  difficulty: String,
  solved: { type: Boolean, default: false },
   user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("Problem", problemSchema);