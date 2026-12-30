const Problem = require("../models/Problem");

const createProblem = async (req, res) => {
  try {
    const { title, difficulty } = req.body;
    const newProblem = await Problem.create({ title, difficulty, user: req.userId });
    res.status(201).json(newProblem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProblems = async (req, res) => {
  try {
    const problems = await Problem.find({ user: req.userId });
    res.json(problems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProblem = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Problem.findOneAndUpdate(
  { _id: id, user: req.userId },
  req.body,
  { new: true }
);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProblem = async (req, res) => {
  try {
    const { id } = req.params;
   await Problem.findOneAndDelete({ _id: id, user: req.userId });
    res.json({ message: "problem deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createProblem, getProblems, updateProblem, deleteProblem };