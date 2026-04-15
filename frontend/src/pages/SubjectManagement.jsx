import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AssignFacultyModal from '../components/AssignFacultyModal';

export default function SubjectManagement() {
  const navigate = useNavigate();
  
  // 1. Hardcode the department name since we removed it from the URL
  const deptName = 'Computer Science'; 
  
  const semestersList = Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`);

  // 2. Default to Semester 1
  const [semester, setSemester] = useState('Semester 1'); 
  const [subjects, setSubjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, [semester]);

  const fetchSubjects = async () => {
    try {
      // 3. Use the new, simplified route (no deptName in the URL)
      const res = await axios.get(`http://localhost:5001/api/subjects/semester/${semester}`);
      setSubjects(res.data);
    } catch (err) {
      console.error("Failed to fetch subjects:", err);
    }
  };

  const openAssignModal = (subject) => {
    setSelectedSubject(subject);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="text-blue-600 mb-4 font-medium hover:underline flex items-center gap-2">
          &larr; Back to Dashboard
        </button>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Manage Subjects: {deptName}</h1>

        {/* Semester Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {semestersList.map(sem => (
            <button
              key={sem}
              onClick={() => setSemester(sem)}
              className={`px-4 py-2 rounded font-medium text-sm transition-colors ${
                semester === sem ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-gray-700 border hover:bg-gray-100'
              }`}
            >
              {sem}
            </button>
          ))}
        </div>

        {/* Subjects Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-4 text-sm font-semibold text-gray-700 uppercase">SL No.</th>
                <th className="p-4 text-sm font-semibold text-gray-700 uppercase">Subject Code</th>
                <th className="p-4 text-sm font-semibold text-gray-700 uppercase">Subject Name</th>
                <th className="p-4 text-sm font-semibold text-gray-700 uppercase">Faculty Handling</th>
                <th className="p-4 text-sm font-semibold text-gray-700 uppercase text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {subjects.length > 0 ? (
                subjects.map((sub, index) => (
                  <tr key={sub._id} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-gray-600">{index + 1}</td>
                    <td className="p-4 font-mono text-gray-600">{sub.subjectCode}</td>
                    <td className="p-4 font-bold text-gray-900">{sub.subjectName}</td>
                    <td className="p-4">
                      {sub.assignments && sub.assignments.length > 0 ? (
                        <div className="space-y-2">
                          {sub.assignments.map((asg, i) => (
                            <div key={i} className="text-sm border-l-2 border-indigo-200 pl-2">
                              <span className="font-bold text-gray-700">{asg.section}:</span>{' '}
                              {asg.faculty ? (
                                <span className="text-blue-700 font-medium">{asg.faculty.name}</span>
                              ) : (
                                <span className="text-gray-400 italic">Not Assigned</span>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic text-xs">No sections created</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => openAssignModal(sub)}
                        className="px-4 py-2 bg-indigo-600 text-white font-bold rounded shadow hover:bg-indigo-700 transition-colors"
                      >
                        Manage Assignments
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-gray-500 italic">
                    No subjects found for {semester} in {deptName}. 
                    <br />
                    Check if subjects are added for this semester in the database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <AssignFacultyModal 
          subject={selectedSubject} 
          deptName={deptName} 
          closeModal={() => setIsModalOpen(false)} 
          refreshData={fetchSubjects} 
        />
      )}
    </div>
  );
}