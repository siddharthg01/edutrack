import { useState } from 'react';
import axios from 'axios';

export default function EditStudentModal({ student, closeModal, refreshData }) {
  const [formData, setFormData] = useState({
    name: student.name,
    usn: student.usn,
    email: student.email,
    password: student.decryptedPassword || '', // Pre-fill with decrypted password
    department: student.department,
    semester: student.semester,
    section: student.section
  });

  const [showPassword, setShowPassword] = useState(false); // 👁️ Toggle State
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`http://localhost:5001/api/students/${student._id}`, formData);
      alert("✅ Student updated successfully");
      refreshData();
      closeModal();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
          <h2 className="text-xl font-bold">Edit Student Profile</h2>
          <button onClick={closeModal} className="text-blue-100 hover:text-white font-bold text-xl">&times;</button>
        </div>

        <form onSubmit={handleUpdate} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Student Name</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2.5 rounded-lg border focus:ring-2 focus:ring-blue-100 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">USN</label>
              <input type="text" value={formData.usn} onChange={(e) => setFormData({...formData, usn: e.target.value})} className="w-full p-2.5 rounded-lg border font-mono uppercase focus:ring-2 focus:ring-blue-100 outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-2.5 rounded-lg border focus:ring-2 focus:ring-blue-100 outline-none" required />
          </div>

          {/* 👁️ PASSWORD FIELD WITH TOGGLE */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                className="w-full p-2.5 rounded-lg border focus:ring-2 focus:ring-blue-100 outline-none pr-12 font-mono" 
                required 
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 font-bold text-sm"
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1">If you change this, the new password will be encrypted securely.</p>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={closeModal} className="flex-1 px-4 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg disabled:opacity-50 transition-all">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}