import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LecturerAttendancePage() {
  const { subject, semester, section } = useParams();
  const decodedSubject = decodeURIComponent(subject);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch CSE Students strictly for this Sem/Sec
    axios.get(`http://localhost:5001/api/students`, {
      params: { semester, section }
    }).then(res => {
      setStudents(res.data);
      const initial = {};
      res.data.forEach(s => initial[s._id] = 'Present');
      setAttendance(initial);
    }).catch(err => console.error(err));
  }, [semester, section]);

  const handleMarkAll = (status) => {
    const updated = {};
    students.forEach(s => updated[s._id] = status);
    setAttendance(updated);
  };

  const handleSave = async () => {
    const records = students.map(s => ({
      studentId: s._id,
      subject: decodedSubject,
      facultyId: user.id,
      semester,
      section,
      date,
      status: attendance[s._id]
    }));
    
    try {
      await axios.post('http://localhost:5001/api/lecturer/attendance', { records });
      alert("✅ Attendance Saved Successfully");
      navigate('/lecturer-dashboard');
    } catch (err) {
      // This will show the actual error sent by the backend
      const errorMessage = err.response?.data?.message || err.message;
      alert(`❌ Failed to save attendance: ${errorMessage}`);
      console.error("Save Error Details:", err.response?.data || err);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto font-sans">
      <button onClick={() => navigate('/lecturer-dashboard')} className="text-indigo-600 mb-4 font-bold flex items-center gap-2">← Back to Dashboard</button>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 flex flex-col md:flex-row md:justify-between md:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">{decodedSubject}</h2>
          <p className="text-gray-500 font-medium">Attendance for Sem {semester.replace(/\D/g, '')} - {section}</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-4 items-center">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border border-gray-300 p-2.5 rounded-lg outline-none font-medium text-gray-700 focus:ring-2 focus:ring-indigo-100" />
        </div>
      </div>

      <div className="flex gap-3 mb-4 justify-end">
        <button onClick={() => handleMarkAll('Present')} className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold text-sm">Mark All Present</button>
        <button onClick={() => handleMarkAll('Absent')} className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-bold text-sm">Mark All Absent</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-bold text-gray-700">SL No.</th>
              <th className="p-4 font-bold text-gray-700">USN</th>
              <th className="p-4 font-bold text-gray-700">Student Name</th>
              <th className="p-4 font-bold text-gray-700 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, index) => (
              <tr key={s._id} className="border-b hover:bg-gray-50">
                <td className="p-4 text-gray-600">{index + 1}</td>
                <td className="p-4 font-mono font-medium text-gray-800">{s.usn}</td>
                <td className="p-4 font-bold text-gray-900">{s.name}</td>
                <td className="p-4 text-center">
                  <button 
                    onClick={() => setAttendance({...attendance, [s._id]: attendance[s._id] === 'Present' ? 'Absent' : 'Present'})}
                    className={`w-28 py-2 rounded-full text-xs font-bold transition-all ${attendance[s._id] === 'Present' ? 'bg-green-500 text-white shadow-md' : 'bg-red-100 text-red-600 border border-red-200'}`}
                  >
                    {attendance[s._id]}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <button 
  onClick={handleSave} 
  disabled={students.length === 0}
  className="mt-6 w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
>
  {students.length === 0 ? "No Students to Save" : "Save Attendance Records"}
</button>
    </div>
  );
}