const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, default: "", maxlength: 2000 },
    dueDate: { type: Date, default: null },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
    attachment: {
      filename: { type: String, default: null },
      originalName: { type: String, default: null },
      mimeType: { type: String, default: null },
      size: { type: Number, default: null }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
