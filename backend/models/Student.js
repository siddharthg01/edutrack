const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  usn: { type: String, required: true, unique: true, uppercase: true }, 
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Stores bcrypt hash for login
  encryptedPassword: { type: String }, // NEW: Stores AES string for Super Admin recovery
  department: { type: String, required: true },
  semester: { type: String, required: true },
  section: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);