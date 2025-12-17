import mongoose from "mongoose"

const SafeZoneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  radius: {
    type: Number,
    default: 500, // meters
  },
  status: {
    type: String,
    enum: ["safe", "caution", "unsafe"],
    default: "safe",
  },
  incidentCount: {
    type: Number,
    default: 0,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
  reports: [
    {
      userId: mongoose.Schema.Types.ObjectId,
      description: String,
      severity: String,
      timestamp: Date,
    },
  ],
})

export default mongoose.model("SafeZone", SafeZoneSchema)
