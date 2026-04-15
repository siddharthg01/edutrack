const Attendance = require('../models/Attendance');
const CIE = require('../models/CIE');
const mongoose = require('mongoose'); // ⚠️ REQUIRED FOR EXPLICIT CASTING

// --- 📅 ATTENDANCE ENDPOINTS ---

exports.saveAttendance = async (req, res) => {
  try {
    const { records } = req.body;
    
    // 1. Prevent "Empty Batch" Server Crash
    if (!records || records.length === 0) {
      return res.status(400).json({ message: "No students found in this section to save." });
    }

    const ops = records.map(rec => ({
      updateOne: {
        filter: { 
          // 2. Explicitly cast to ObjectId to prevent Mongoose matching errors
          studentId: new mongoose.Types.ObjectId(rec.studentId), 
          subject: rec.subject, 
          date: rec.date 
        },
        update: { 
          $set: {
            ...rec,
            studentId: new mongoose.Types.ObjectId(rec.studentId),
            facultyId: new mongoose.Types.ObjectId(rec.facultyId)
          } 
        },
        upsert: true
      }
    }));

    await Attendance.bulkWrite(ops);
    res.status(200).json({ message: "Attendance saved successfully" });
  } catch (error) {
    console.error("Save Attendance Error:", error);
    res.status(500).json({ message: "Failed to save attendance", error: error.message });
  }
};

exports.getAttendance = async (req, res) => {
  try {
    const { subject, semester, section, date } = req.query;
    const records = await Attendance.find({ subject, semester, section, date });
    res.status(200).json(records);
  } catch (error) { 
    res.status(500).json({ message: "Failed to fetch attendance", error: error.message }); 
  }
};

// --- 📝 CIE MARKS ENDPOINTS ---

exports.saveCIE = async (req, res) => {
  try {
    const { records } = req.body;
    
    // 1. Prevent "Empty Batch" Server Crash
    if (!records || records.length === 0) {
      return res.status(400).json({ message: "No students found in this section to save." });
    }

    const ops = records.map(rec => {
      // 3. Prevent CastError: Convert empty strings ('') to null so the Number schema doesn't crash
      const cie1 = rec.cie1 === '' ? null : Number(rec.cie1);
      const cie2 = rec.cie2 === '' ? null : Number(rec.cie2);
      const cie3 = rec.cie3 === '' ? null : Number(rec.cie3);

      return {
        updateOne: {
          filter: { 
            studentId: new mongoose.Types.ObjectId(rec.studentId), 
            subject: rec.subject 
          },
          update: { 
            $set: {
              ...rec,
              cie1, cie2, cie3, // Use the cleaned number values
              studentId: new mongoose.Types.ObjectId(rec.studentId),
              facultyId: new mongoose.Types.ObjectId(rec.facultyId)
            } 
          },
          upsert: true
        }
      };
    });

    await CIE.bulkWrite(ops);
    res.status(200).json({ message: "CIE Marks saved successfully" });
  } catch (error) {
    console.error("Save CIE Error:", error);
    res.status(500).json({ message: "Failed to save CIE marks", error: error.message });
  }
};

exports.getCIE = async (req, res) => {
  try {
    const { subject, semester, section } = req.query;
    const records = await CIE.find({ subject, semester, section });
    res.status(200).json(records);
  } catch (error) { 
    res.status(500).json({ message: "Failed to fetch CIE marks", error: error.message }); 
  }
};