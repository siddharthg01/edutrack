const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const mongoose = require('mongoose');
const Subject = require('../models/Subject'); 
router.get('/semester/:semester', async (req, res) => {
  try {
    const { semester } = req.params;
    
    const semNumber = semester.match(/\d+/) ? semester.match(/\d+/)[0] : semester;

    const subjects = await Subject.find({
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
router.get('/faculty/:facultyId', subjectController.getFacultySubjects);

router.get('/:deptName/:semester', async (req, res) => {
  try {
    const { deptName, semester } = req.params;
    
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

router.post('/assign', subjectController.assignFacultyToSection);
router.get('/:id', async (req, res) => {
  try {
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const subject = await Subject.findById(req.params.id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });
    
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