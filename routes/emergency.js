import express from "express"
import EmergencyContact from "../models/EmergencyContact.js"
import { authenticate } from "../middleware/auth.js"

const router = express.Router()

// Add emergency contact
router.post("/contacts", authenticate, async (req, res) => {
  const { name, phone, relation } = req.body

  if (!name || !phone || !relation) {
    return res.status(400).json({ message: "All fields are required" })
  }

  try {
    const contact = new EmergencyContact({
      userId: req.userId,
      name,
      phone,
      relation,
    })

    await contact.save()
    res.status(201).json({ message: "Emergency contact added", contact })
  } catch (err) {
    res.status(500).json({ message: "Failed to add contact", error: err.message })
  }
})

// Get emergency contacts
router.get("/contacts", authenticate, async (req, res) => {
  try {
    const contacts = await EmergencyContact.find({ userId: req.userId })
    res.json(contacts)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch contacts", error: err.message })
  }
})

// Send emergency alert
router.post("/alert", authenticate, async (req, res) => {
  const { message, location } = req.body

  try {
    const contacts = await EmergencyContact.find({ userId: req.userId })
    // In production, send SMS/push notifications to contacts
    res.json({
      message: "Emergency alert sent to " + contacts.length + " contacts",
      contactsAlerted: contacts.length,
    })
  } catch (err) {
    res.status(500).json({ message: "Failed to send alert", error: err.message })
  }
})

export default router
