import express from "express"
import CommunityReport from "../models/CommunityReport.js"
import { authenticate } from "../middleware/auth.js"

const router = express.Router()

// Create report
router.post("/reports", authenticate, async (req, res) => {
  const { title, description, location, category, severity } = req.body

  if (!title || !description || !category) {
    return res.status(400).json({ message: "Title, description, and category are required" })
  }

  try {
    const report = new CommunityReport({
      userId: req.userId,
      title,
      description,
      location,
      category,
      severity: severity || "medium",
    })

    await report.save()
    res.status(201).json({ message: "Report created successfully", report })
  } catch (err) {
    res.status(500).json({ message: "Failed to create report", error: err.message })
  }
})

// Get all community reports
router.get("/reports", async (req, res) => {
  try {
    const reports = await CommunityReport.find().populate("userId", "name").sort({ createdAt: -1 }).limit(50)
    res.json(reports)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reports", error: err.message })
  }
})

// Upvote report
router.post("/reports/:id/upvote", async (req, res) => {
  try {
    const report = await CommunityReport.findByIdAndUpdate(req.params.id, { $inc: { upvotes: 1 } }, { new: true })
    res.json(report)
  } catch (err) {
    res.status(500).json({ message: "Failed to upvote", error: err.message })
  }
})

export default router
