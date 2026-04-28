const router = require("express").Router();
const Task = require("../models/Task");
const jwt = require("jsonwebtoken");

const SECRET = "secretkey";

// Middleware
function verify(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.send("Access denied");

  try {
    const verified = jwt.verify(token, SECRET);
    req.user = verified;
    next();
  } catch {
    res.send("Invalid token");
  }
}

// CREATE
router.post("/", verify, async (req, res) => {
  const task = new Task({
    userId: req.user.id,
    title: req.body.title,
    completed: false,
  });
  await task.save();
  res.json(task);
});

// READ
router.get("/", verify, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

// UPDATE
router.put("/:id", verify, async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

// DELETE
router.delete("/:id", verify, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;