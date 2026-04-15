import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function LecturerDashboard() {
  const [assignedSections, setAssignedSections] = useState([]);
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchFacultyData = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/faculty/${user.id}`);
        const { department, assignedSections } = res.data;

        // 🔒 STRICT CSE CHECK
        if (department !== 'Computer Science' && department !== 'CSE') {
          setIsAuthorized(false);
          return;
        }

        setAssignedSections(assignedSections);
      } catch (err) {
        console.error("Error loading faculty data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFacultyData();
  }, [user.id]);

  if (loading) return <div className="p-8 text-center">Loading Dashboard...</div>;

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <h1 className="text-4xl text-red-600 mb-4">⛔ Access Denied</h1>
        <p className="text-gray-600">This module is currently restricted to the CSE Department only.</p>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }} className="mt-6 text-blue-600 underline">Return to Login</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      
      <main className="p-8 max-w-7xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">Lecturer Console</h2>
          <p className="text-gray-500 mt-1">
            Department: <span className="font-bold text-indigo-600">Computer Science & Engineering</span>
          </p>
        </div>

        {assignedSections.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-200 text-center text-gray-500">
            You currently have no assigned classes. Contact the Controller of Academics.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignedSections.map((assignment, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden flex flex-col">
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                  <h3 className="text-xl font-bold mb-1 truncate" title={assignment.subject}>
                    {assignment.subject}
                  </h3>
                  <div className="flex justify-between items-center text-sm font-medium bg-white/20 px-3 py-1.5 rounded-lg inline-flex mt-2">
                    <span>Sem {assignment.semester.replace(/\D/g, '')}</span>
                    <span className="mx-2">•</span>
                    <span>{assignment.section}</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 flex flex-col gap-3 flex-grow justify-end">
                  <button 
                    onClick={() => navigate(`/lecturer/attendance/${encodeURIComponent(assignment.subject)}/${assignment.semester}/${assignment.section}`)}
                    className="w-full bg-indigo-50 text-indigo-700 py-3 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-colors border border-indigo-100 shadow-sm"
                  >
                    📅 Take Attendance
                  </button>

                  <button 
                    onClick={() => navigate(`/lecturer/cie/${encodeURIComponent(assignment.subject)}/${assignment.semester}/${assignment.section}`)}
                    className="w-full bg-emerald-50 text-emerald-700 py-3 rounded-xl font-bold hover:bg-emerald-600 hover:text-white transition-colors border border-emerald-100 shadow-sm"
                  >
                    📝 Enter CIE Marks
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}