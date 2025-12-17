import mongoose from "mongoose"

const CommunityReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  location: {
    latitude: Number,
    longitude: Number,
    address: String,
  },
  category: {
    type: String,
    enum: ["incident", "safety-tip", "resource", "awareness"],
    required: true,
  },
  severity: {
    type: String,
    enum: ["low", "medium", "high", "critical"],
    default: "medium",
  },
  upvotes: {
    type: Number,
    default: 0,
  },
  comments: [
    {
      userId: mongoose.Schema.Types.ObjectId,
      text: String,
      timestamp: Date,
    },
  ],
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model("CommunityReport", CommunityReportSchema)
