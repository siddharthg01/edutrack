import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function StudentSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', usn: '', email: '', password: '', 
    department: 'CSE', semester: 'Semester 1', section: 'SECTION A'
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/students/signup', formData);
      alert("Registration Successful! Please Login.");
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">Student Registration</h2>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm font-semibold">{error}</div>}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input required type="text" placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} className="border p-3 rounded bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" />
          <input required type="text" placeholder="USN (e.g. 1BM22CS001)" onChange={e => setFormData({...formData, usn: e.target.value})} className="border p-3 rounded bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none uppercase" />
          <input required type="email" placeholder="Email Address" onChange={e => setFormData({...formData, email: e.target.value})} className="border p-3 rounded bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" />
          <input required type="password" placeholder="Secure Password" onChange={e => setFormData({...formData, password: e.target.value})} className="border p-3 rounded bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" />
          
          <div className="grid grid-cols-2 gap-2">
            <select onChange={e => setFormData({...formData, department: e.target.value})} className="border p-3 rounded bg-gray-50 outline-none">
              <option value="CSE">CSE</option><option value="ECE">ECE</option>
            </select>
            <select onChange={e => setFormData({...formData, semester: e.target.value})} className="border p-3 rounded bg-gray-50 outline-none">
              {Array.from({length: 8}, (_, i) => <option key={i} value={`Semester ${i+1}`}>Semester {i+1}</option>)}
            </select>
          </div>
          <select onChange={e => setFormData({...formData, section: e.target.value})} className="border p-3 rounded bg-gray-50 outline-none">
            <option value="SECTION A">SECTION A</option><option value="SECTION B">SECTION B</option><option value="SECTION C">SECTION C</option>
          </select>

          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 transition mt-2">Sign Up</button>
          <div className="text-center text-sm text-gray-500 mt-2">Already registered? <a href="/login" className="text-blue-600 font-bold hover:underline">Login</a></div>
        </form>
      </div>
    </div>
  );
}