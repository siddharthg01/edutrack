const Subject = require('../models/Subject');
const Faculty = require('../models/Faculty');

exports.getFacultySubjects = async (req, res) => {
  try {
    const facultyId = req.params.facultyId;

    const subjects = await Subject.find({
      "assignments.faculty": facultyId
    });

    const assignedData = subjects.map(sub => {
      const assignedSections = sub.assignments
        .filter(a => a.faculty && a.faculty.toString() === facultyId)
        .map(a => a.section);

      return {
        _id: sub._id,
        subjectName: sub.subjectName,
        subjectCode: sub.subjectCode,
        semester: sub.semester,
        department: sub.department,
        assignedSections: assignedSections 
      };
    });

    res.status(200).json(assignedData);
  } catch (error) {
    console.error("Error fetching faculty subjects:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.assignFacultyToSection = async (req, res) => {
  try {
    const { subjectId, sectionName, facultyId } = req.body;

    const subject = await Subject.findById(subjectId);
    const faculty = await Faculty.findById(facultyId);

    if (!subject || !faculty) {
      return res.status(404).json({ message: "Subject or Faculty not found" });
    }

    const sectionIndex = subject.assignments.findIndex(a => a.section === sectionName);
    if (sectionIndex > -1) {
      subject.assignments[sectionIndex].faculty = facultyId;
    } else {
      subject.assignments.push({ section: sectionName, faculty: facultyId });
    }
    await subject.save();

    faculty.assignedSections = faculty.assignedSections.filter(
      s => !(s.subject === subject.subjectName && s.section === sectionName)
    );

    faculty.assignedSections.push({
      semester: subject.semester,
      section: sectionName,
      subject: subject.subjectName 
    });

    await faculty.save();
    res.status(200).json({ message: "Assignment successful", subject });
  } catch (error) {
    console.error("Assignment Error:", error);
    res.status(500).json({ message: "Assignment error", error: error.message });
  }
};