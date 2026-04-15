const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const mongoose = require('mongoose');
const Subject = require('../models/Subject'); // ⚠️ ADDED: Required for database queries to work

// 1. GET Subjects by Department and Semester (For Super Admin Subject Management)
// Note: Route has two parameters, so it won't conflict with the '/:id' route
// Find your Super Admin GET route and replace it with this:
// Route: GET /api/subjects/semester/:semester
router.get('/semester/:semester', async (req, res) => {
  try {
    const { semester } = req.params;
    
    // Extract the number (e.g., "Semester 1" becomes "1")
    const semNumber = semester.match(/\d+/) ? semester.match(/\d+/)[0] : semester;

    const subjects = await Subject.find({
      // 🛡️ Match either "Computer Science" OR your old "CSE" data
      department: { $in: ['Computer Science', 'CSE'] }, 
      $or: [
        { semester: semNumber },
        { semester: semester },
        { semester: { $regex: new RegExp(`^semester ${semNumber}$`, "i") } } 
      ]
    }).populate('assignments.faculty', 'name email');

    res.status(200).json(subjects);
  } catch (err) {
    console.error("Fetch Subjects Error:", err);
    res.status(500).json({ message: "Server Error fetching subjects" });
  }
});
// 2. GET a Single Subject by ID (For Lecturer Attendance/CIE Data Filtering)
router.get('/faculty/:facultyId', subjectController.getFacultySubjects);

// ------------------------------------------------------------------
// 2. SUPER ADMIN: Get Subjects by Department and Semester
// Route: GET /api/subjects/:deptName/:semester
// ------------------------------------------------------------------
router.get('/:deptName/:semester', async (req, res) => {
  try {
    const { deptName, semester } = req.params;
    
    // Extract the number (e.g., "Semester 3" becomes "3")
    const semNumber = semester.match(/\d+/) ? semester.match(/\d+/)[0] : semester;

    const subjects = await Subject.find({
      department: deptName,
      $or: [
        { semester: semNumber },
        { semester: semester },
        { semester: { $regex: new RegExp(`^semester ${semNumber}$`, "i") } } 
      ]
    }).populate('assignments.faculty', 'name email');

    res.status(200).json(subjects);
  } catch (err) {
    console.error("Fetch Subjects Error:", err);
    res.status(500).json({ message: "Server Error fetching subjects" });
  }
});

// ------------------------------------------------------------------
// 3. SUPER ADMIN: Assign Faculty to Section
// Route: POST /api/subjects/assign
// ------------------------------------------------------------------
router.post('/assign', subjectController.assignFacultyToSection);

// ------------------------------------------------------------------
// 4. LECTURER MODULE: Get single subject metadata (Attendance/CIE)
// Route: GET /api/subjects/:id
// ⚠️ IMPORTANT: Keep this at the bottom so it doesn't intercept other routes!
// ------------------------------------------------------------------
router.get('/:id', async (req, res) => {
  try {
    // Check if ID is valid format first to prevent Mongoose cast errors
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const subject = await Subject.findById(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    
    // Return ONLY the needed metadata to keep it clean for the Lecturer frontend
    res.json({
      _id: subject._id,
      department: subject.department,
      semester: subject.semester,
      subjectName: subject.subjectName
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;