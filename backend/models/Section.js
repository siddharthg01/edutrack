const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "SECTION A"
  department: { type: String, required: true },
  semester: { type: String, required: true }
});

module.exports = mongoose.model('Section', sectionSchema); 