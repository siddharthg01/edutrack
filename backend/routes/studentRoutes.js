const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.post('/signup', studentController.signup);
router.post('/login', studentController.login);
router.get('/dashboard/:studentId', studentController.getDashboardData);
router.get('/', studentController.getStudents); 
router.put('/:id', studentController.updateStudent); // 👈 NEW ROUTE FOR EDITING

module.exports = router;