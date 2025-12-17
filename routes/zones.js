import express from "express"
import SafeZone from "../models/SafeZone.js"
import { authenticate } from "../middleware/auth.js"

const router = express.Router()

// Get all zones
router.get("/", async (req, res) => {
  try {
    const zones = await SafeZone.find().limit(100)
    res.json(zones)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch zones", error: err.message })
  }
})

// Get zones near location
router.post("/nearby", async (req, res) => {
  const { latitude, longitude, radius } = req.body

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Latitude and longitude are required" })
  }

  try {
    const zones = await SafeZone.find({
      $where: `Math.sqrt(Math.pow(${latitude} - this.latitude, 2) + Math.pow(${longitude} - this.longitude, 2)) * 111000 < ${radius || 5000}`,
    })
    res.json(zones)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch nearby zones", error: err.message })
  }
})

// Report incident
router.post("/report", authenticate, async (req, res) => {
  const { latitude, longitude, description, severity } = req.body

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Location coordinates are required" })
  }

  try {
    let zone = await SafeZone.findOne({
      $where: `Math.sqrt(Math.pow(${latitude} - this.latitude, 2) + Math.pow(${longitude} - this.longitude, 2)) * 111000 < 1000`,
    })

    if (!zone) {
      zone = new SafeZone({
        name: `Zone at ${latitude}, ${longitude}`,
        latitude,
        longitude,
      })
    }

    zone.reports.push({
      userId: req.userId,
      description,
      severity: severity || "medium",
      timestamp: new Date(),
    })

    zone.incidentCount = (zone.incidentCount || 0) + 1
    zone.status = zone.incidentCount > 2 ? "unsafe" : zone.incidentCount > 0 ? "caution" : "safe"
    zone.lastUpdated = new Date()

    await zone.save()
    res.json({ message: "Incident reported successfully", zone })
  } catch (err) {
    res.status(500).json({ message: "Failed to report incident", error: err.message })
  }
})

export default router
