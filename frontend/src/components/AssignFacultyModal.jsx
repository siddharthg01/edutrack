import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AssignFacultyModal({ subject, closeModal, refreshData }) {
  const [facultyList, setFacultyList] = useState([]);
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedSection, setSelectedSection] = useState('SECTION A');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      // 🚀 Use the unified endpoint that fetches both 'CSE' and 'Computer Science'
      const res = await axios.get('http://localhost:5001/api/faculty/list/all');
      setFacultyList(res.data);
    } catch (err) {
      console.error("Error fetching faculty for assignment:", err);
    }
  };

  const handleAssign = async () => {
    if (!selectedFaculty) return alert("Please select a faculty member");
    
    setLoading(true);
    try {
      await axios.post('http://localhost:5001/api/subjects/assign', {
        subjectId: subject._id,
        sectionName: selectedSection,
        facultyId: selectedFaculty
      });
      alert("✅ Faculty assigned successfully");
      refreshData();
      closeModal();
    } catch (err) {
      console.error("Assignment failed:", err);
      alert("❌ Failed to assign faculty");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white">
          <h2 className="text-xl font-bold">Assign Faculty</h2>
          <p className="text-indigo-100 text-sm mt-1">{subject.subjectName} ({subject.subjectCode})</p>
        </div>

        <div className="p-6 space-y-5">
          {/* Section Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Select Section</label>
            <select 
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-100 outline-none"
            >
              {['SECTION A', 'SECTION B', 'SECTION C'].map(sec => (
                <option key={sec} value={sec}>{sec}</option>
              ))}
            </select>
          </div>

          {/* Faculty Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Select Faculty Member</label>
            <select 
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
              className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-100 outline-none"
            >
              <option value="">-- Choose Faculty --</option>
              {facultyList.map(fac => (
                <option key={fac._id} value={fac._id}>
                  {fac.name} ({fac.designation})
                </option>
              ))}
            </select>
            {facultyList.length === 0 && (
              <p className="text-xs text-red-500 mt-2 font-medium italic">
                No faculty found. Check the Faculty module.
              </p>
            )}
          </div>
        </div>

        <div className="p-6 bg-gray-50 flex gap-3">
          <button 
            onClick={closeModal}
            className="flex-1 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleAssign}
            disabled={loading || !selectedFaculty}
            className="flex-1 bg-indigo-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg disabled:opacity-50 transition-all"
          >
            {loading ? 'Assigning...' : 'Confirm Assignment'}
          </button>
        </div>
      </div>
    </div>
  );
}