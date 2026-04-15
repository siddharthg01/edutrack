const mongoose = require('mongoose');
require('dotenv').config();

const subjectSchema = new mongoose.Schema({
  subjectCode: String,
  subjectName: String,
  department: String,
  semester: String,
  assignedFaculty: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty', default: null },
  assignedSections: [{ type: String }]
});
const Subject = mongoose.models.Subject || mongoose.model('Subject', subjectSchema);

const seedSubjects = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // 🔥 NEW CODE: Drop the entire collection to destroy old ghost indexes
    try {
      await Subject.collection.drop();
      console.log("Old collection and indexes dropped.");
    } catch (err) {
      // It's perfectly fine if it fails (means the collection didn't exist yet)
    }

    const subjectsData = [
      // Semester 1 & 2 (Manual as requested)
      { code: 'CS101', name: 'Mathematics 1', sem: 'Semester 1' },
      { code: 'CS102', name: 'Physics', sem: 'Semester 1' },
      { code: 'CS103', name: 'Programming in C', sem: 'Semester 1' },
      { code: 'CS104', name: 'Basic Electronics', sem: 'Semester 2' },
      { code: 'CS105', name: 'Engineering Mechanics', sem: 'Semester 2' },
      
      // Semester 3 (From Image 1)
      { code: 'CS301', name: 'Object Oriented Java Programming', sem: 'Semester 3' },
      { code: 'CS302', name: 'Logic Design', sem: 'Semester 3' },
      { code: 'CS303', name: 'Database Management Systems', sem: 'Semester 3' },
      { code: 'CS304', name: 'Data Structures', sem: 'Semester 3' },
      { code: 'CS305', name: 'Statistics and Discrete Mathematics', sem: 'Semester 3' },
      { code: 'CS306', name: 'Unix Shell Programming', sem: 'Semester 3' },
      { code: 'CS307', name: 'Computer Organization and Architecture', sem: 'Semester 3' },
      { code: 'CS308', name: 'Full Stack Web Development', sem: 'Semester 3' },

      // Semester 4 (From Image 2)
      { code: 'CS401', name: 'Operating Systems', sem: 'Semester 4' },
      { code: 'CS402', name: 'Theoretical Foundations of Computations', sem: 'Semester 4' },
      { code: 'CS403', name: 'Software Engineering', sem: 'Semester 4' },
      { code: 'CS404', name: 'Linear Algebra And Optimization', sem: 'Semester 4' },
      { code: 'CS405', name: 'Analysis and Design of Algorithms', sem: 'Semester 4' },
      { code: 'CS406', name: 'Cryptography', sem: 'Semester 4' },
      { code: 'CS407', name: 'Universal Human Values', sem: 'Semester 4' },
      { code: 'CS408', name: 'Mobile Application Development', sem: 'Semester 4' },

      // Semester 5 (From Image 3)
      { code: 'CS501', name: 'Object Oriented Modeling', sem: 'Semester 5' },
      { code: 'CS502', name: 'Data Exploration And Visualization', sem: 'Semester 5' },
      { code: 'CS503', name: 'Artificial Intelligence', sem: 'Semester 5' },
      { code: 'CS504', name: 'Computer Networks', sem: 'Semester 5' },
      { code: 'CS505', name: 'Advanced Algorithms', sem: 'Semester 5' },
      { code: 'CS506', name: 'Bio Inspired Systems', sem: 'Semester 5' },
      { code: 'CS507', name: 'Competitive Coding', sem: 'Semester 5' },

      // Semester 6 (From Image 4)
      { code: 'CS601', name: 'Cloud Computing', sem: 'Semester 6' },
      { code: 'CS602', name: 'Big Data Analytics', sem: 'Semester 6' },
      { code: 'CS603', name: 'Machine Learning', sem: 'Semester 6' },
      { code: 'CS604', name: 'Advanced Data Structures', sem: 'Semester 6' },
      { code: 'CS605', name: 'Solar And Wind Energy Technologies', sem: 'Semester 6' },
      { code: 'CS606', name: 'Research Methodology And Ipr', sem: 'Semester 6' },

      // Semester 7 (From Image 5)
      { code: 'CS701', name: 'Network Programming', sem: 'Semester 7' },
      { code: 'CS702', name: 'Management and Entrepreneurship', sem: 'Semester 7' },
      { code: 'CS703', name: 'Natural Language Processing', sem: 'Semester 7' },
      { code: 'CS704', name: 'Operation Research', sem: 'Semester 7' },
      { code: 'CS705', name: 'Indian Knowledge Systems', sem: 'Semester 7' },

      // Semester 8 (From Prompt)
      { code: 'CS801', name: 'Internship', sem: 'Semester 8' },
      { code: 'CS802', name: 'Virtual and Augmented Reality', sem: 'Semester 8' }
    ];

    const formattedSubjects = subjectsData.map(s => ({
      subjectCode: s.code,
      subjectName: s.name,
      department: 'CSE', // Assuming seeding for CSE initially
      semester: s.sem,
      assignedSections: []
    }));

    await Subject.insertMany(formattedSubjects);
    console.log(`✅ Successfully seeded ${formattedSubjects.length} subjects!`);
    process.exit();
  } catch (err) {
    console.error("Error seeding:", err);
    process.exit(1);
  }
};
seedSubjects();