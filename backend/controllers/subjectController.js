const Subject = require('../models/Subject');
const Faculty = require('../models/Faculty');

// 1. Fetch Subjects
// Fetch subjects assigned to a specific faculty member
exports.getFacultySubjects = async (req, res) => {
  try {
    const facultyId = req.params.facultyId;

    // Find subjects where the assignments array contains this faculty ID
    const subjects = await Subject.find({
      "assignments.faculty": facultyId
    });

    // Format the response so the frontend knows exactly which sections belong to this lecturer
    const assignedData = subjects.map(sub => {
      // Filter out sections assigned to OTHER teachers, keep only this teacher's sections
      const assignedSections = sub.assignments
        .filter(a => a.faculty && a.faculty.toString() === facultyId)
        .map(a => a.section);

      return {
        _id: sub._id,
        subjectName: sub.subjectName,
        subjectCode: sub.subjectCode,
        semester: sub.semester,
        department: sub.department,
        assignedSections: assignedSections // e.g., ["Section A", "Section B"]
      };
    });

    res.status(200).json(assignedData);
  } catch (error) {
    console.error("Error fetching faculty subjects:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// 2. Assign Faculty
exports.assignFacultyToSection = async (req, res) => {
  try {
    const { subjectId, sectionName, facultyId } = req.body;

    const subject = await Subject.findById(subjectId);
    const faculty = await Faculty.findById(facultyId);

    if (!subject || !faculty) {
      return res.status(404).json({ message: "Subject or Faculty not found" });
    }

    // 1. Update Subject assignments array
    const sectionIndex = subject.assignments.findIndex(a => a.section === sectionName);
    if (sectionIndex > -1) {
      subject.assignments[sectionIndex].faculty = facultyId;
    } else {
      subject.assignments.push({ section: sectionName, faculty: facultyId });
    }
    await subject.save();

    // 2. Data Sync with Faculty assignedSections
    // First, remove any existing assignment for this same subject and section to avoid duplicates
    faculty.assignedSections = faculty.assignedSections.filter(
      s => !(s.subject === subject.subjectName && s.section === sectionName)
    );

    // Add the new assignment
    faculty.assignedSections.push({
      semester: subject.semester,
      section: sectionName,
      subject: subject.subjectName // Saved as String for the new Card UI
    });

    await faculty.save();
    res.status(200).json({ message: "Assignment successful", subject });
  } catch (error) {
    console.error("Assignment Error:", error);
    res.status(500).json({ message: "Assignment error", error: error.message });
  }
};