import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/NavbarStudent';

export default function StudentDashboard() {
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/students/dashboard/${user.id}`);
        setAnalytics(res.data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, navigate]);

  if (loading) return <div className="p-8 text-center text-gray-500 font-bold">Loading Academic Data...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      
      <main className="p-8 max-w-7xl mx-auto">
        {/* Student Profile Header */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-indigo-100 w-24 h-24 rounded-full flex items-center justify-center text-indigo-600 text-4xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-gray-900">{user.name}</h1>
            <p className="text-gray-500 text-lg font-mono mt-1">{user.usn}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-3">
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-bold border border-blue-100">
                {user.department}
              </span>
              <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold border border-emerald-100">
                Sem {user.semester.replace(/\D/g, '')}
              </span>
              <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-bold border border-purple-100">
                {user.section}
              </span>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Academic Performance</h2>

        {/* Academic Subject Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analytics.map((sub, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden flex flex-col">
              
              {/* Subject Header */}
              <div className="bg-gray-50 p-5 border-b border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 truncate pr-4" title={sub.subjectName}>
                    {sub.subjectName}
                  </h3>
                  <span className="text-xs font-mono font-bold bg-white px-2 py-1 rounded border text-gray-500">
                    {sub.subjectCode}
                  </span>
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  👨‍🏫 {sub.facultyName}
                </p>
              </div>

              {/* Stats Body */}
              <div className="p-5 flex-grow grid grid-cols-2 gap-4">
                
                {/* Attendance Stat */}
                <div className="flex flex-col justify-center items-center p-3 bg-gray-50 rounded-xl">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Attendance</span>
                  <span className={`text-2xl font-black ${
                    sub.attendance.percentage >= 85 ? 'text-green-600' : 
                    sub.attendance.percentage >= 75 ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {sub.attendance.percentage}%
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    {sub.attendance.attendedClasses} / {sub.attendance.totalClasses} Classes
                  </span>
                </div>

                {/* CIE Average Stat */}
                <div className="flex flex-col justify-center items-center p-3 bg-gray-50 rounded-xl">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">CIE Avg</span>
                  <span className={`text-2xl font-black ${
                    sub.cie.avgCie >= 40 ? 'text-indigo-600' : 'text-green-400',
                    sub.cie.avgCie >= 25 ? 'text-blue-500' : 'text-red-500'
                  }`}>
                    {sub.cie.avgCie} <span className="text-sm text-gray-400">/ 50</span>
                  </span>
                  <span className={`text-xs font-bold mt-1 ${
                    sub.cie.status === 'Excellent' ? 'text-green-600' :
                    sub.cie.status === 'Good' ? 'text-indigo-600' :
                    sub.cie.status === 'Average' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    Status: {sub.cie.status}
                  </span>
                </div>
              </div>

              {/* CIE Marks Breakdown */}
              <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex justify-between text-sm">
                <div className="text-center w-1/3 border-r border-gray-200">
                  <span className="block text-xs text-gray-400">CIE 1</span>
                  <span className="font-bold text-gray-700">{sub.cie.cie1}</span>
                </div>
                <div className="text-center w-1/3 border-r border-gray-200">
                  <span className="block text-xs text-gray-400">CIE 2</span>
                  <span className="font-bold text-gray-700">{sub.cie.cie2}</span>
                </div>
                <div className="text-center w-1/3">
                  <span className="block text-xs text-gray-400">CIE 3</span>
                  <span className="font-bold text-gray-700">{sub.cie.cie3}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {analytics.length === 0 && (
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-200 text-center text-gray-500">
            No subjects found for your current semester and section.
          </div>
        )}
      </main>
    </div>
  );
}