import { useState } from 'react';
import axios from 'axios';

export default function AddFacultyModal({ deptName, closeModal, refreshData }) {
  // Initialize state with empty values. Department is auto-filled from props.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: deptName, 
    designation: 'Assistant Professor', // Default enum value
    degree: 'MTech',                    // Default enum value
    assignedSections: []                // Empty array as sections will be given later
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5001/api/faculty', formData);
      refreshData(); // Refresh the table
      closeModal();  // Close the popup
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add faculty.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md relative">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Faculty</h2>
        
        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Read-Only Department Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Department</label>
            <input 
              type="text" 
              value={deptName} 
              disabled 
              className="w-full border border-gray-300 p-2 rounded bg-gray-100 text-gray-500 cursor-not-allowed" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Full Name</label>
            <input name="name" required value={formData.name} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g., Dr. Alan Turing" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Degree</label>
              <select name="degree" value={formData.degree} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="BE">BE</option>
                <option value="MTech">MTech</option>
                <option value="MSc">MSc</option>
                <option value="PhD">PhD</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Designation</label>
              <select name="designation" value={formData.designation} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Professor">Professor</option>
              </select>
            </div>
          </div>

          {/* Account Credentials */}
          <div className="mt-2 border-t pt-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Portal Credentials</h3>
            <div className="flex flex-col gap-3">
              <input name="email" type="email" required value={formData.email} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Faculty Email ID" />
              <input name="password" type="password" required value={formData.password} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Temporary Password" />
            </div>
          </div>
          
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={closeModal} className="px-5 py-2 bg-gray-200 text-gray-700 font-bold rounded hover:bg-gray-300 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="px-5 py-2 bg-green-600 text-white font-bold rounded hover:bg-green-700 transition-colors disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Faculty'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}