const User = require('../models/User');
const Faculty = require('../models/Faculty');
const Student = require('../models/Student');
const bcrypt = require('bcryptjs');

exports.login = async (req, res) => {
  try {
    const { loginId, password } = req.body; 

    if (!loginId || !password) {
      return res.status(400).json({ message: "Please provide both ID and password." });
    }

    let user = null;
    let role = null;

    const isEmail = loginId.includes('@');

    if (isEmail) {
      user = await User.findOne({ email: loginId.toLowerCase() });
      if (user) role = user.role || 'Super Admin';

      if (!user) {
        user = await Faculty.findOne({ email: loginId.toLowerCase() });
        if (user) role = 'Lecturer';
      }
      
      if (!user) {
        user = await Student.findOne({ email: loginId.toLowerCase() });
        if (user) role = 'Student';
      }
    } else {
      user = await Student.findOne({ usn: loginId.toUpperCase() });
      if (user) role = 'Student';
    }

    if (!user) {
      return res.status(404).json({ message: "Account not found. Please check your credentials." });
    }

    let isMatch = false;
    
    if (user.password && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$'))) {
        isMatch = await bcrypt.compare(password, user.password);
    } else {
        isMatch = (password === user.password);
    }

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password." });
    }

    const userData = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: role
    };
    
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