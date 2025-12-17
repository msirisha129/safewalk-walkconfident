import express from "express"
import Route from "../models/Route.js"
import { authenticate } from "../middleware/auth.js"

const router = express.Router()

// Create new route
router.post("/", authenticate, async (req, res) => {
  const { startLocation, endLocation } = req.body

  if (!startLocation || !endLocation) {
    return res.status(400).json({ message: "Start and end locations are required" })
  }

  try {
    const route = new Route({
      userId: req.userId,
      startLocation,
      endLocation,
      safetyScore: 75, // Default safety score
    })

    await route.save()
    res.status(201).json({ message: "Route created successfully", route })
  } catch (err) {
    res.status(500).json({ message: "Failed to create route", error: err.message })
  }
})

// Get user routes
router.get("/", authenticate, async (req, res) => {
  try {
    const routes = await Route.find({ userId: req.userId })
    res.json(routes)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch routes", error: err.message })
  }
})

// Update route status
router.put("/:id", authenticate, async (req, res) => {
  const { status, waypoints } = req.body

  try {
    const route = await Route.findById(req.params.id)
    if (!route || route.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" })
    }

    if (status) route.status = status
    if (waypoints) route.waypoints = waypoints

    await route.save()
    res.json({ message: "Route updated successfully", route })
  } catch (err) {
    res.status(500).json({ message: "Failed to update route", error: err.message })
  }
})

export default router
