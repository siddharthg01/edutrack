import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import FacultyTable from '../components/FacultyTable';
import AddFacultyModal from '../components/AddFacultyModal';
import ViewFacultyModal from '../components/ViewFacultyModal'; 

export default function FacultyManagement() {
  const navigate = useNavigate();
  
  // Hardcoded department since we bypassed the selection screen
  const deptName = 'Computer Science'; 
  
  const [faculty, setFaculty] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false); 
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  useEffect(() => { 
    fetchFaculty(); 
  }, []);

  const fetchFaculty = async () => {
    try {
      // Hit the new /list/all endpoint instead of passing a department string
      const res = await axios.get('http://localhost:5001/api/faculty/list/all');
      setFaculty(res.data);
    } catch (err) { 
      console.error("Failed to fetch faculty:", err); 
    }
  };

  const handleViewDetails = (fac) => {
    setSelectedFaculty(fac);
    setIsViewModalOpen(true);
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

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Manage Faculty: {deptName}</h1>
          <button 
            onClick={() => setIsAddModalOpen(true)} 
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold shadow-sm transition-colors"
          >
            + Add Faculty
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <FacultyTable facultyList={faculty} refreshData={fetchFaculty} onView={handleViewDetails} />
        </div>
      </div>

      {isAddModalOpen && (
        <AddFacultyModal deptName={deptName} closeModal={() => setIsAddModalOpen(false)} refreshData={fetchFaculty} />
      )}

      {isViewModalOpen && (
        <ViewFacultyModal faculty={selectedFaculty} closeModal={() => setIsViewModalOpen(false)} />
      )}
    </div>
  );
}