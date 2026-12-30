const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Journal = require("../models/Journal");
const requireAuth = require("../middleware/auth");

router.use(requireAuth);

router.get("/me", async (req, res) => {
  res.json({ success: true, user: req.user });
});

// Update Farm Progress
router.post("/update-progress", async (req, res) => {
  try {
    const { activeCrop, currentStage, completedTasks } = req.body;
    if (typeof activeCrop !== "string"
      || typeof currentStage !== "string"
      || !completedTasks
      || typeof completedTasks !== "object"
      || Array.isArray(completedTasks)) {
      return res.status(400).json({
        success: false,
        message: "activeCrop, currentStage, and completedTasks are required",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { activeCrop, currentStage, completedTasks },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (err) {
    console.error("Farm progress update failed:", err.message);
    res.status(500).json({ success: false, message: "Unable to save farm progress" });
  }
});

// Add Journal Entry
router.post("/journal", async (req, res) => {
  try {
    const { activity, category, amount, notes } = req.body;
    if (typeof activity !== "string" || !activity.trim()) {
      return res.status(400).json({ success: false, message: "Activity is required" });
    }
    if (category && !["Expense", "Task", "Note", "Income"].includes(category)) {
      return res.status(400).json({ success: false, message: "Invalid journal category" });
    }
    if (amount !== undefined && (!Number.isFinite(Number(amount)) || Number(amount) < 0)) {
      return res.status(400).json({ success: false, message: "Amount must be zero or a positive number" });
    }

    const entry = await Journal.create({
      userId: req.userId,
      activity: activity.trim(),
      category: category || "Task",
      amount: amount === undefined ? 0 : Number(amount),
      notes: typeof notes === "string" ? notes.trim().slice(0, 500) : "",
    });
    res.json({ success: true, entry });
  } catch (err) {
    console.error("Journal save failed:", err.message);
    res.status(500).json({ success: false, message: "Unable to save journal entry" });
  }
});

// Get Journal Entries
router.get("/journal", async (req, res) => {
  try {
    const entries = await Journal.find({ userId: req.userId }).sort({ date: -1 });
    res.json({ success: true, data: entries });
  } catch (err) {
    console.error("Journal load failed:", err.message);
    res.status(500).json({ success: false, message: "Unable to load journal entries" });
  }
});

module.exports = router;
