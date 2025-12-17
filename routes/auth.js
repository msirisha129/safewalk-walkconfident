import express from "express"
import User from "../models/User.js"
import { generateToken, authenticate } from "../middleware/auth.js"
import validator from "validator"

const router = express.Router()

// Register
router.post("/register", async (req, res) => {
  const { name, email, password, confirmPassword } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" })
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ message: "Invalid email" })
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" })
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" })
  }

  try {
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" })
    }

    const user = new User({ name, email, password })
    await user.save()

    const token = generateToken(user._id)
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (err) {
    res.status(500).json({ message: "Registration failed", error: err.message })
  }
})

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" })
  }

  try {
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    const token = generateToken(user._id)
    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message })
  }
})

// Get current user
router.get("/me", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password")
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user", error: err.message })
  }
})

export default router
