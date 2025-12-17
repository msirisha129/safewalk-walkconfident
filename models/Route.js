import mongoose from "mongoose"

const RouteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  startLocation: {
    name: String,
    latitude: Number,
    longitude: Number,
  },
  endLocation: {
    name: String,
    latitude: Number,
    longitude: Number,
  },
  safetyScore: {
    type: Number,
    min: 0,
    max: 100,
  },
  waypoints: [
    {
      latitude: Number,
      longitude: Number,
      timestamp: Date,
    },
  ],
  status: {
    type: String,
    enum: ["planning", "active", "completed", "cancelled"],
    default: "planning",
  },
  sharedWith: [mongoose.Schema.Types.ObjectId],
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model("Route", RouteSchema)
