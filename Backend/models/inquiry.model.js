const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    budget: Number,
    timeline: String,
    serviceType: String,
    tags: [String],
    attachments: [String],
    status: {
      type: String,
      enum: ["new", "reviewed", "rejected", "converted"],
      default: "new",
    },
    linkedClient: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    linkedProject: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);



