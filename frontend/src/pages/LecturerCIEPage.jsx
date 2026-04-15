import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LecturerCIEPage() {
  const { subject, semester, section } = useParams();
  const decodedSubject = decodeURIComponent(subject);
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClassData = async () => {
      try {
        // 1. Fetch Students
        const studentRes = await axios.get(`http://localhost:5001/api/students`, {
          params: { semester, section }
        });
        const studentsList = studentRes.data;
        setStudents(studentsList);

        // 2. Fetch Existing CIE Marks for this class
        const cieRes = await axios.get(`http://localhost:5001/api/lecturer/cie`, {
          params: { subject: decodedSubject, semester, section }
        });
        const existingMarks = cieRes.data;

        // 3. Map existing marks to the students, or leave blank if none exist
        const initial = {};
        studentsList.forEach(s => {
          // Look for this student's record in the database response
          const record = existingMarks.find(m => m.studentId === s._id);
          
          initial[s._id] = {
            cie1: record?.cie1 !== null && record?.cie1 !== undefined ? record.cie1 : '',
            cie2: record?.cie2 !== null && record?.cie2 !== undefined ? record.cie2 : '',
            cie3: record?.cie3 !== null && record?.cie3 !== undefined ? record.cie3 : ''
          };
        });
        
        setMarks(initial);
      } catch (err) {
        console.error("Failed to load class data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClassData();
  }, [semester, section, decodedSubject]);

  const handleSave = async () => {
    const records = students.map(s => ({
      studentId: s._id,
      subject: decodedSubject,
      facultyId: user.id,
      semester,
      section,
      ...marks[s._id]
    }));
    
    try {
      await axios.post('http://localhost:5001/api/lecturer/cie', { records });
      alert("✅ CIE Marks Saved Successfully");
      navigate('/lecturer-dashboard');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      alert(`❌ Failed to save CIE marks: ${errorMessage}`);
    }
  };

  if (isLoading) return <div className="p-8 text-center">Loading Class Data...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto font-sans">
      <button onClick={() => navigate('/lecturer-dashboard')} className="text-emerald-600 mb-4 font-bold flex items-center gap-2">← Back to Dashboard</button>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
        <h2 className="text-2xl font-extrabold text-gray-900">{decodedSubject}</h2>
        <p className="text-gray-500 font-medium">CIE Marks Entry for Sem {semester.replace(/\D/g, '')} - {section}</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-bold text-gray-700">SL No.</th>
              <th className="p-4 font-bold text-gray-700">USN</th>
              <th className="p-4 font-bold text-gray-700">Student Name</th>
              <th className="p-4 font-bold text-gray-700 text-center">CIE 1 (Max 50)</th>
              <th className="p-4 font-bold text-gray-700 text-center">CIE 2 (Max 50)</th>
              <th className="p-4 font-bold text-gray-700 text-center">CIE 3 (Max 50)</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, index) => (
              <tr key={s._id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-4 text-gray-600">{index + 1}</td>
                <td className="p-4 font-mono font-medium text-gray-800">{s.usn}</td>
                <td className="p-4 font-bold text-gray-900 truncate max-w-[200px]">{s.name}</td>
                {['cie1', 'cie2', 'cie3'].map(c => (
                  <td key={c} className="p-4 text-center">
                    <input 
                      type="number" 
                      max="50" min="0"
                      value={marks[s._id][c]} 
                      onChange={(e) => setMarks({...marks, [s._id]: {...marks[s._id], [c]: e.target.value}})}
                      className="w-20 border border-gray-300 rounded-lg p-2 text-center focus:ring-2 focus:ring-emerald-200 outline-none font-bold text-gray-800 transition-all bg-gray-50 focus:bg-white"
                      placeholder="-"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <button 
        onClick={handleSave} 
        disabled={students.length === 0}
        className="mt-6 w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {students.length === 0 ? "No Students to Save" : "Save All CIE Marks"}
      </button>
    </div>
  );
}