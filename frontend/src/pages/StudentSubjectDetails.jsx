import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function StudentSubjectDetails() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [cieRecord, setCieRecord] = useState(null);
  const [subjectInfo, setSubjectInfo] = useState(null);

  useEffect(() => {
    if (user?.id) {
      // 1. Fetch Subject Info from Dashboard Data API
      axios.get(`http://localhost:5001/api/students/dashboard/${user.id}`)
        .then(res => {
          const currentSub = res.data.find(d => d.subjectId === subjectId);
          setSubjectInfo(currentSub);
        });

      // 2. Fetch specific attendance dates
      axios.get(`http://localhost:5001/api/lecturer/attendance?subjectId=${subjectId}`)
        .then(res => {
          // Filter out only this student's records
          const myAtt = res.data.filter(r => r.studentId === user.id);
          // Sort by date descending (newest first)
          myAtt.sort((a, b) => new Date(b.date) - new Date(a.date));
          setAttendanceRecords(myAtt);
        });

      // 3. Fetch specific CIE marks
      axios.get(`http://localhost:5001/api/lecturer/cie?subjectId=${subjectId}`)
        .then(res => {
          const myCie = res.data.find(r => r.studentId === user.id);
          setCieRecord(myCie);
        });
    }
  }, [subjectId, user?.id]);

  if (!subjectInfo) return <div className="p-8 text-center font-bold text-gray-500">Loading details...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/student-dashboard')} className="text-blue-600 mb-6 font-medium hover:underline flex items-center gap-2">
          &larr; Back to Dashboard
        </button>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="flex justify-between items-start border-b pb-4 mb-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">{subjectInfo.subjectName}</h1>
              <p className="text-gray-500 mt-1 font-mono">{subjectInfo.subjectCode} | Prof. {subjectInfo.facultyName}</p>
            </div>
            <div className="text-right">
              <span className="block text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Total Attendance</span>
              <span className={`text-3xl font-extrabold ${subjectInfo.attendance.percentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                {subjectInfo.attendance.percentage}%
              </span>
              <p className="text-xs text-gray-400 mt-1">{subjectInfo.attendance.attendedClasses} / {subjectInfo.attendance.totalClasses} Classes</p>
            </div>
          </div>

          <h3 className="font-bold text-gray-800 mb-4 uppercase tracking-wider text-sm">CIE Performance Breakout</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded border text-center">
              <span className="block text-gray-500 text-xs font-bold uppercase mb-1">CIE 1</span>
              <span className="text-xl font-bold text-gray-800">{cieRecord?.cie1 ?? '--'} / 50</span>
            </div>
            <div className="bg-gray-50 p-4 rounded border text-center">
              <span className="block text-gray-500 text-xs font-bold uppercase mb-1">CIE 2</span>
              <span className="text-xl font-bold text-gray-800">{cieRecord?.cie2 ?? '--'} / 50</span>
            </div>
            <div className="bg-gray-50 p-4 rounded border text-center">
              <span className="block text-gray-500 text-xs font-bold uppercase mb-1">CIE 3</span>
              <span className="text-xl font-bold text-gray-800">{cieRecord?.cie3 ?? '--'} / 50</span>
            </div>
          </div>
        </div>

        <h3 className="font-extrabold text-xl text-gray-900 mb-4">Date-wise Attendance Log</h3>
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-4 text-sm font-semibold text-gray-700">Date</th>
                <th className="p-4 text-sm font-semibold text-gray-700 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.length === 0 ? (
                <tr><td colSpan="2" className="p-6 text-center text-gray-500 italic">No attendance recorded yet.</td></tr>
              ) : (
                attendanceRecords.map((rec) => (
                  <tr key={rec._id} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium text-gray-800">{new Date(rec.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                    <td className="p-4 text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${rec.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}