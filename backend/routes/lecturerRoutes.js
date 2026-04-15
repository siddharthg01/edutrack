const express = require('express');
const router = express.Router();
const lecturerController = require('../controllers/lecturerController');

// --- 📅 ATTENDANCE ROUTES ---

// Fetch existing attendance records for a specific date and class
router.get('/attendance', lecturerController.getAttendance);

// Save or update attendance records
router.post('/attendance', lecturerController.saveAttendance);


// --- 📝 CIE MARKS ROUTES ---

// Fetch existing CIE marks for a specific class
router.get('/cie', lecturerController.getCIE);

// Save or update CIE marks
router.post('/cie', lecturerController.saveCIE);

module.exports = router;