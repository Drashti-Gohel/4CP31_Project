const mongoose = require("mongoose");

//Complaint Schema
const complaintSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
    },

    labName: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
    },

    resourceId: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Pending",
    },

    date: {
      type: Date,
      required: true,
    },
  },
  {
    _id: false,
  }
);

// Student Schema
const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  complaints: {
    type: [complaintSchema],
    default: [],
  },
});

module.exports = mongoose.model("Student", studentSchema);