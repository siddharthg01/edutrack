const express = require('express');
const router = express.Router();
const sectionController = require('../controllers/sectionController');

// Route to get sections (GET /api/sections)
router.get('/', sectionController.getSections);

// Route to add a new section (POST /api/sections)
router.post('/', sectionController.createSection);

module.exports = router;