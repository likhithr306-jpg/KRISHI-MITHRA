const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Journal = require("../models/Journal");
const requireAuth = require("../middleware/auth");
const mongoose = require("mongoose");
const progressStages = new Set(["Setup", "Cultivation", "Harvest", "Sale"]);

router.use(requireAuth);

router.get("/me", async (req, res) => {
  res.json({ success: true, user: req.user });
});

// Update Farm Progress
router.post("/update-progress", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        message: "A farm progress payload is required.",
      });
    }

    const { activeCrop, currentStage, completedTasks } = req.body;
    const validCompletedTasks = completedTasks
      && typeof completedTasks === "object"
      && !Array.isArray(completedTasks)
      && Object.keys(completedTasks).length <= progressStages.size
      && Object.entries(completedTasks).every(([stage, tasks]) => (
        progressStages.has(stage)
        && Array.isArray(tasks)
        && tasks.length <= 20
        && tasks.every((task) => typeof task === "string" && task.trim().length > 0 && task.length <= 100)
      ));

    if (typeof activeCrop !== "string"
      || activeCrop.length > 80
      || typeof currentStage !== "string"
      || !progressStages.has(currentStage)
      || !validCompletedTasks) {
      return res.status(400).json({
        success: false,
        message: "Provide a valid crop, farming stage, and task progress.",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { activeCrop: activeCrop.trim(), currentStage, completedTasks },
      { new: true }
    ).select("-password -otp -otpExpires");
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

router.delete("/journal/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid journal entry ID" });
  }

  try {
    const entry = await Journal.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!entry) {
      return res.status(404).json({ success: false, message: "Journal entry not found" });
    }
    return res.json({ success: true });
  } catch (err) {
    console.error("Journal delete failed:", err.message);
    return res.status(500).json({ success: false, message: "Unable to delete journal entry" });
  }
});

module.exports = router;
