const express = require("express");
const router = express.Router();

const {
  createProblem,
  getProblems,
  updateProblem,
  deleteProblem,
} = require("../controllers/problemController");
const { protect } = require("../middleware/authMiddleware");
router.use(protect);
router.get("/", getProblems);
router.post("/", createProblem);
router.put("/:id", updateProblem);
router.delete("/:id", deleteProblem);

module.exports = router;