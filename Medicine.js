
const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true,
    },

    dosage: {
      type: String,
      required: [true, "Dosage is required"],
      trim: true,
    },

    instructions: {
      type: String,
      default: "",
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    frequency: {
      type: String,
      default: "Daily",
    },

    notes: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Taken", "Missed"],
      default: "Pending",
    },

    user: {
      type: String,
      required: true,
      default: "demo-user",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Medicine", medicineSchema);
