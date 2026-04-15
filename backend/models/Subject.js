const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  subjectCode: { type: String, required: true },
  subjectName: { type: String, required: true },
  department: { type: String, required: true },
  semester: { type: String, required: true },
  // Mapping each section to a specific faculty member
  assignments: [
    {
      section: { type: String, required: true },
      faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', default: null }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Subject', subjectSchema);