const Faculty = require('../models/Faculty');
const bcrypt = require('bcryptjs');
const Student = require('../models/Student');
const { encrypt, decrypt } = require('../utils/encryption');

exports.getAllFaculty = async (req, res) => {
  try {
    const facultyList = await Faculty.find({ 
      department: { $in: ['Computer Science', 'CSE'] } 
    });
    
    const decryptedList = facultyList.map(faculty => {
      const facultyObj = faculty.toObject();
      if (faculty.encryptedPassword) {
        facultyObj.decryptedPassword = decrypt(faculty.encryptedPassword);
      } else {
        facultyObj.decryptedPassword = "No password saved";
      }
      return facultyObj;
    });

    res.status(200).json(decryptedList);
  } catch (error) {
    console.error("Fetch Faculty Error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};

exports.addFaculty = async (req, res) => {
  try {
    const { name, email, password, designation, degree } = req.body;
    const department = 'Computer Science'; 

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const encryptedPass = encrypt(password);

    const newFaculty = new Faculty({
      name, email, department, designation, degree,
      password: hashedPassword, 
      encryptedPassword: encryptedPass,
      assignedSections: []
    });

    await newFaculty.save();
    res.status(201).json(newFaculty);
  } catch (error) {
    res.status(500).json({ message: "Error adding faculty", error });
  }
};

exports.addFaculty = async (req, res) => {
  try {
    const { name, email, password, department, designation, degree } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const encryptedPass = encrypt(password);

    const newFaculty = new Faculty({
      name, email, department, designation, degree,
      password: hashedPassword, 
      encryptedPassword: encryptedPass,
      assignedSections: []
    });

    await newFaculty.save();
    res.status(201).json(newFaculty);
  } catch (error) {
    res.status(500).json({ message: "Error adding faculty", error });
  }
};
exports.updateFaculty = async (req, res) => {
  try {
    const updatedFaculty = await Faculty.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedFaculty);
  } catch (error) {
    res.status(500).json({ message: "Error updating faculty", error });
  }
};

exports.getFacultyDetails = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id)
      .populate('assignedSections.subject', 'subjectName subjectCode _id');
      
    if (!faculty) return res.status(404).json({ message: "Faculty not found" });

    res.status(200).json({
      department: faculty.department,
      assignedSections: faculty.assignedSections
    });
  } catch (error) {
    console.error("Faculty Fetch Error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};