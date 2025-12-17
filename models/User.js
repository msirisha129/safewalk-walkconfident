import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
  },
  emergencyContacts: [
    {
      name: String,
      phone: String,
      relation: String,
    },
  ],
  trustedLocations: [
    {
      name: String,
      latitude: Number,
      longitude: Number,
    },
  ],
  preferences: {
    alertNotifications: { type: Boolean, default: true },
    shareLocation: { type: Boolean, default: false },
    communityReports: { type: Boolean, default: true },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

// Hash password before saving
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

// Method to compare passwords
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

export default mongoose.model("User", UserSchema)
