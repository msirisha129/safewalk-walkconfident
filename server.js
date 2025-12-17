import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import { createServer } from "http"
import { Server as SocketIOServer } from "socket.io"
import "express-async-errors"

dotenv.config()

// Import routes
import authRoutes from "./routes/auth.js"
import zonesRoutes from "./routes/zones.js"
import routesRoutes from "./routes/routes.js"
import emergencyRoutes from "./routes/emergency.js"
import communityRoutes from "./routes/community.js"

const app = express()
const httpServer = createServer(app)
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
})

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/safewalk")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err))

// Socket.io connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  // Live location tracking
  socket.on("share-location", (data) => {
    socket.broadcast.emit("user-location-update", {
      userId: data.userId,
      latitude: data.latitude,
      longitude: data.longitude,
      timestamp: new Date(),
    })
  })

  // Real-time alerts
  socket.on("report-incident", (data) => {
    io.emit("incident-alert", {
      location: data.location,
      severity: data.severity,
      description: data.description,
      timestamp: new Date(),
    })
  })

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id)
  })
})

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/zones", zonesRoutes)
app.use("/api/routes", routesRoutes)
app.use("/api/emergency", emergencyRoutes)
app.use("/api/community", communityRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "SafeWalk API is running" })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
    status: err.status || 500,
  })
})

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => {
  console.log(`SafeWalk backend running on port ${PORT}`)
})

export { io }
