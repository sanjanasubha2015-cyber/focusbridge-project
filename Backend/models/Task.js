const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  notes: { 
    type: String, 
    default: "",
    trim: true
  },
  mode: { 
    type: String, 
    enum: ["Support", "Manage"], 
    required: true 
  },
  completed: { 
    type: Boolean, 
    default: false 
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

module.exports = mongoose.model("Task", taskSchema);

