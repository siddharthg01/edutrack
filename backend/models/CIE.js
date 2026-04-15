const mongoose = require('mongoose');

const cieSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  facultyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', required: true },
  subject: { type: String, required: true }, // MUST BE 'subject', NOT 'subjectId'
  semester: { type: String, required: true },
  section: { type: String, required: true },
  cie1: { type: Number, default: null },
  cie2: { type: Number, default: null },
  cie3: { type: Number, default: null }
}, { timestamps: true });

// Ensure this uses 'subject', NOT 'subjectId'
cieSchema.index({ studentId: 1, subject: 1 }, { unique: true });

module.exports = mongoose.model('CIE', cieSchema);