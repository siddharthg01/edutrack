import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import StudentTable from '../components/StudentTable';

export default function SectionManagement() {
  const navigate = useNavigate();

  // Hardcoded department name for the UI header
  const deptName = 'Computer Science';

  const [semester, setSemester] = useState('Semester 1');
  const [sections, setSections] = useState(['SECTION A', 'SECTION B', 'SECTION C']); 
  const [activeSection, setActiveSection] = useState('SECTION A');
  const [students, setStudents] = useState([]);

  const semestersList = Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`);

  useEffect(() => {
    fetchStudents();
  }, [semester, activeSection]);

  const fetchStudents = async () => {
    try {
      // 🚀 Clean API call hitting the updated backend
      const res = await axios.get(`http://localhost:5001/api/students`, {
        params: { semester, section: activeSection }
      });
      setStudents(res.data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  const handleAddSection = () => {
    const nextChar = String.fromCharCode(65 + sections.length);
    const newSection = `SECTION ${nextChar}`;
    setSections([...sections, newSection]);
    setActiveSection(newSection);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate('/dashboard')} 
          className="text-blue-600 mb-4 font-medium hover:underline flex items-center gap-2"
        >
          &larr; Back to Dashboard
        </button>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Manage Students: {deptName}</h1>

        {/* Step 1: Semester Selection */}
        <div className="mb-8">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">1. Select Semester</h3>
          <div className="flex flex-wrap gap-2">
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
        </div>

        {/* Step 2: Section Management */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">{semester}</h2>
            
            <div className="flex gap-2">
              {sections.map(sec => (
                <button
                  key={sec}
                  onClick={() => setActiveSection(sec)}
                  className={`px-4 py-2 rounded font-bold text-sm transition-colors ${
                    activeSection === sec ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {sec}
                </button>
              ))}
              <button onClick={handleAddSection} className="px-4 py-2 rounded font-bold text-sm bg-green-100 text-green-700 hover:bg-green-200 border border-green-300">
                + Add Section
              </button>
            </div>
          </div>

          <StudentTable students={students} refreshData={fetchStudents} />
        </div>
      </div>
    </div>
  );
}