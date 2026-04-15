import { useState } from 'react';
import EditStudentModal from './EditStudentModal';

export default function StudentTable({ students, refreshData }) {
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setModalOpen(true);
  };

  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-3">S.No</th>
            <th className="p-3">USN</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student._id} className="border-b hover:bg-gray-50">
              <td className="p-3">{index + 1}</td>
              <td className="p-3">{student.usn}</td>
              <td className="p-3">{student.name}</td>
              <td className="p-3">{student.email}</td>
              <td className="p-4 text-center">
  <button 
    onClick={() => setEditingStudent(student)}
    className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg font-bold hover:bg-blue-200 transition-colors"
  >
    Edit Profile
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingStudent && (
  <EditStudentModal 
    student={editingStudent} 
    closeModal={() => setEditingStudent(null)} 
    refreshData={refreshData} 
  />
)}
    </div>
  );
}