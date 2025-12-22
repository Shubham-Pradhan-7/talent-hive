const mongoose = require("mongoose");

const milestoneSchema = new mongoose.Schema(
  {
    title: String,
    notes: String,
    files: [String],
    status: { type: String, enum: ["pending", "submitted", "approved"], default: "pending" },
    submittedAt: Date,
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    scope: String,
    price: Number,
    status: {
      type: String,
      enum: ["draft", "proposed", "in_progress", "revision", "approved", "completed", "rejected"],
      default: "draft",
    },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    creator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    inquiry: { type: mongoose.Schema.Types.ObjectId, ref: "Inquiry" },
    milestones: [milestoneSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);



