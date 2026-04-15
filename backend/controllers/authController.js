const User = require('../models/User');
const Faculty = require('../models/Faculty');
const Student = require('../models/Student');
const bcrypt = require('bcryptjs');

exports.login = async (req, res) => {
  try {
    // We accept a generic 'loginId' which can be an Email OR a USN
    const { loginId, password } = req.body; 

    if (!loginId || !password) {
      return res.status(400).json({ message: "Please provide both ID and password." });
    }

    let user = null;
    let role = null;

    // 🧠 SMART ROUTING: Does the ID contain an '@' symbol?
    const isEmail = loginId.includes('@');

    if (isEmail) {
      // 1. Search Admin Collection
      user = await User.findOne({ email: loginId.toLowerCase() });
      if (user) role = user.role || 'Super Admin';

      // 2. Search Faculty Collection
      if (!user) {
        user = await Faculty.findOne({ email: loginId.toLowerCase() });
        if (user) role = 'Lecturer';
      }
      
      // 3. Search Student Collection (Fallback in case they used email instead of USN)
      if (!user) {
        user = await Student.findOne({ email: loginId.toLowerCase() });
        if (user) role = 'Student';
      }
    } else {
      // If there is no '@', it MUST be a Student USN
      user = await Student.findOne({ usn: loginId.toUpperCase() });
      if (user) role = 'Student';
    }

    // If still no user found
    if (!user) {
      return res.status(404).json({ message: "Account not found. Please check your credentials." });
    }

    // 🔒 SMART PASSWORD VERIFICATION
    let isMatch = false;
    
    // Check if the database password is a secure bcrypt hash ($2a$ or $2b$)
    if (user.password && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$'))) {
        isMatch = await bcrypt.compare(password, user.password);
    } else {
        // Fallback for old plaintext dummy accounts
        isMatch = (password === user.password);
    }

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password." });
    }

    // 📦 PACKAGE THE USER DATA
    const userData = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: role
    };
    
    // Add role-specific data
    if (role === 'Student') {
        userData.usn = user.usn;
        userData.department = user.department;
        userData.semester = user.semester;
        userData.section = user.section;
    } else if (role === 'Lecturer' || role === 'Controller of Academics') {
        userData.department = user.department || null;
    }

    res.status(200).json({
      message: "Login successful",
      user: userData,
      token: "dummy_jwt_token_for_now"
    });

  } catch (error) {
    console.error("Auth Controller Crash:", error);
    res.status(500).json({ message: "Internal Server Error. Please try again." });
  }
};