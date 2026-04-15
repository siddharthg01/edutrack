const express = require('express');

const mongoose = require('mongoose');

const cors = require('cors');

require('dotenv').config();



const studentRoutes = require('./routes/studentRoutes');

const sectionRoutes = require('./routes/sectionRoutes');

const authRoutes = require('./routes/authRoutes');

const facultyRoutes = require('./routes/facultyRoutes');

const subjectRoutes = require('./routes/subjectRoutes');
const Attendance = require('./models/Attendance');
const CIE = require('./models/CIE');
const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/auth', authRoutes);



mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");
    
    // 🧹 TEMPORARY CLEANUP SCRIPT
    try {
      // This forces MongoDB to delete the old subjectId indexes and apply the new ones!
      await Attendance.syncIndexes();
      await CIE.syncIndexes();
      console.log("✅ Database Indexes Synced Successfully!");
    } catch (indexErr) {
      console.log("⚠️ Note: You may need to drop the collections manually in Compass.");
    }
  })
  .catch(err => console.log(err));



// Routes

app.use('/api/students', studentRoutes);

app.use('/api/sections', sectionRoutes);

app.use('/api/auth', authRoutes);

app.use('/api/faculty', facultyRoutes);

app.use('/api/subjects', subjectRoutes);

app.use('/api/lecturer', require('./routes/lecturerRoutes'));

const PORT = process.env.PORT || 5001;

// 🧹 TEMPORARY CLEANUP SCRIPT



app.listen(PORT, () => console.log(`Server running on port ${PORT}`));