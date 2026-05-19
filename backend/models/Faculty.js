const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, 
  encryptedPassword: { type: String, required: true }, 
  department: { type: String, required: true },
  designation: { 
    type: String, 
    enum: ['Assistant Professor', 'Associate Professor', 'Professor'], 
    required: true 
  },
  degree: { 
    type: String, 
    enum: ['BE', 'MTech', 'PhD', 'MSc'], 
    required: true 
  },
  assignedSections: [
    {
      semester: { type: String, required: true },
      section: { type: String, required: true },
      subject: { type: String, required: true } // <-- NEW FIELD ADDED HERE
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);