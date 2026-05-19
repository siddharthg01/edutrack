const express = require('express');
const router = express.Router();
const lecturerController = require('../controllers/lecturerController');

router.get('/attendance', lecturerController.getAttendance);

router.post('/attendance', lecturerController.saveAttendance);



router.get('/cie', lecturerController.getCIE);

router.post('/cie', lecturerController.saveCIE);

module.exports = router;