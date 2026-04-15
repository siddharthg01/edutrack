const Section = require('../models/Section');

// Fetch sections based on department, year, and semester
exports.getSections = async (req, res) => {
  try {
    const { department, year, semester } = req.query;
    const sections = await Section.find({ department, year, semester });
    res.status(200).json(sections);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Create a new section dynamically
exports.createSection = async (req, res) => {
  try {
    const { name, department, year, semester } = req.body;
    const newSection = new Section({ name, department, year, semester });
    await newSection.save();
    res.status(201).json(newSection);
  } catch (error) {
    res.status(500).json({ message: "Error creating section", error });
  }
};