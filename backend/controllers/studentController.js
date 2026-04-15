const Student = require('../models/Student');
const Subject = require('../models/Subject');
const Attendance = require('../models/Attendance');
const CIE = require('../models/CIE');
const bcrypt = require('bcryptjs');
const { encrypt, decrypt } = require('../utils/encryption'); // 👈 MAKE SURE THIS IS AT THE TOP
// --- AUTHENTICATION ---
exports.signup = async (req, res) => {
  try {
    const { name, usn, email, password, department, semester, section } = req.body;
    
    // Check if USN or Email already exists
    const existingStudent = await Student.findOne({ $or: [{ usn }, { email }] });
    if (existingStudent) return res.status(400).json({ message: "USN or Email already exists" });

    // 1. Hash Password for Secure Student Login (bcrypt)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 2. Encrypt Password for Super Admin Viewing/Recovery (AES)
    const encryptedPass = encrypt(password);

    const newStudent = new Student({
      name, 
      usn: usn.toUpperCase(), 
      email, 
      password: hashedPassword,           // Save the bcrypt hash
      encryptedPassword: encryptedPass,   // NEW: Save the AES string
      department, 
      semester, 
      section
    });

    await newStudent.save();
    res.status(201).json({ message: "Student registered successfully!" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { usn, password } = req.body;
    
    // 🕵️ DETECTIVE LOG 1: What is coming from the frontend?
    console.log("=========================================");
    console.log(`LOGIN ATTEMPT -> USN: "${usn}" | Password Typed: "${password}"`);

    const student = await Student.findOne({ usn: usn.toUpperCase() });
    
    if (!student) {
      console.log("❌ RESULT: USN not found in database.");
      console.log("=========================================");
      return res.status(404).json({ message: "Student not found" });
    }

    // 🕵️ DETECTIVE LOG 2: What is saved in the database?
    console.log(`✅ USN FOUND! Name: ${student.name}`);
    console.log(`💾 Password saved in DB is: "${student.password}"`);

    let isMatch = false;

    if (student.password && (student.password.startsWith('$2a$') || student.password.startsWith('$2b$'))) {
        console.log("🔒 Checking with bcrypt (Hashed Password)...");
        isMatch = await bcrypt.compare(password, student.password);
    } else {
        console.log("🔓 Checking as Plain Text (Old Dummy Data)...");
        isMatch = (password === student.password);
    }

    // 🕵️ DETECTIVE LOG 3: The final verdict
    console.log(`⚖️ DO THEY MATCH? ${isMatch}`);
    console.log("=========================================");

    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: student._id, name: student.name, usn: student.usn, 
        role: 'Student', department: student.department, 
        semester: student.semester, section: student.section
      }
    });
  } catch (error) {
    console.error("SERVER CRASH:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

// --- ANALYTICS & DASHBOARD DATA ---
exports.getDashboardData = async (req, res) => {
  try {
    const { studentId } = req.params;
    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    // Fetch subjects, attendance, and CIE
    const subjects = await Subject.find({ department: student.department, semester: student.semester })
      .populate('assignments.faculty', 'name');
    const attendanceRecords = await Attendance.find({ studentId });
    const cieRecords = await CIE.find({ studentId });

    const analytics = subjects.map(sub => {
      const assignment = sub.assignments.find(a => a.section === student.section);
      const facultyName = assignment && assignment.faculty ? assignment.faculty.name : "Not Assigned";

      // 1. Attendance Calculation
      const subAtt = attendanceRecords.filter(a => a.subject === sub.subjectName);
      const totalClasses = subAtt.length;
      const attendedClasses = subAtt.filter(a => a.status === 'Present').length;
      const attPercentage = totalClasses === 0 ? 0 : Math.round((attendedClasses / totalClasses) * 100);

      // 2. CIE Calculation
      const subCie = cieRecords.find(c => c.subject === sub.subjectName) || {};
      
      // Convert to strict numbers, ignoring empty strings or undefined
      const cie1 = subCie.cie1 !== undefined && subCie.cie1 !== null ? Number(subCie.cie1) : null;
      const cie2 = subCie.cie2 !== undefined && subCie.cie2 !== null ? Number(subCie.cie2) : null;
      const cie3 = subCie.cie3 !== undefined && subCie.cie3 !== null ? Number(subCie.cie3) : null;
      
      let examsTaken = 0;
      let totalCieMarks = 0;
      
      // Calculate active average only on exams that have been graded
      if (cie1 !== null) { examsTaken++; totalCieMarks += cie1; }
      if (cie2 !== null) { examsTaken++; totalCieMarks += cie2; }
      if (cie3 !== null) { examsTaken++; totalCieMarks += cie3; }
      
      const avgCie = examsTaken === 0 ? 0 : Math.round(totalCieMarks / examsTaken);

      // 3. INDEPENDENT CIE Status Logic (Ignores Attendance!)
      let status = "Not Started";
      if (examsTaken > 0) {
        if (avgCie >= 40) status = "Excellent";
        else if (avgCie >= 25) status = "Average";
        else status = "Poor";
      }

      return {
        subjectId: sub._id,
        subjectCode: sub.subjectCode,
        subjectName: sub.subjectName,
        facultyName,
        attendance: { totalClasses, attendedClasses, percentage: attPercentage },
        cie: { 
          cie1: cie1 !== null ? cie1 : '-', 
          cie2: cie2 !== null ? cie2 : '-', 
          cie3: cie3 !== null ? cie3 : '-', 
          avgCie, 
          maxMarks: 50, 
          status 
        }
      };
    });

    res.status(200).json(analytics);
  } catch (error) {
    console.error("Dashboard Fetch Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};


exports.getStudents = async (req, res) => {
  try {
    const { semester, section } = req.query;

    if (!semester || !section) {
      return res.status(400).json({ message: "Semester and Section are required filters." });
    }

    const query = {
      department: { $in: ['Computer Science', 'CSE'] },
      semester: semester.trim(),
      section: section.trim()
    };

    const students = await Student.find(query).sort({ usn: 1 });
    
    // 🔓 Decrypt passwords for the Admin view
    const decryptedStudents = students.map(student => {
      const studentObj = student.toObject();
      if (student.encryptedPassword) {
        studentObj.decryptedPassword = decrypt(student.encryptedPassword);
      } else {
        studentObj.decryptedPassword = "Old Account (No Password Saved)"; // Fallback for old db data
      }
      return studentObj;
    });

    res.status(200).json(decryptedStudents);
  } catch (error) {
    res.status(500).json({ message: "Server Error fetching students", error: error.message });
  }
};
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, usn, email, password, department, semester, section } = req.body;
    
    let updateData = { name, usn: usn.toUpperCase(), email, department, semester, section };

    // 🔒 If the admin typed a new password, encrypt it!
    if (password && password.trim() !== "" && password !== "Old Account (No Password Saved)") {
        const salt = await bcrypt.genSalt(10);
        updateData.password = await bcrypt.hash(password, salt); // For login
        updateData.encryptedPassword = encrypt(password); // For admin recovery
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updateData, { new: true });
    res.status(200).json(updatedStudent);
  } catch (error) {
    console.error("Error updating student:", error);
    res.status(500).json({ message: "Failed to update student", error: error.message });
  }
};