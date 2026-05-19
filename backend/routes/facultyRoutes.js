const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');

router.get('/list/all', facultyController.getAllFaculty); 
router.get('/:id', facultyController.getFacultyDetails); 
router.post('/', facultyController.addFaculty);
router.put('/:id', facultyController.updateFaculty);

module.exports = router;