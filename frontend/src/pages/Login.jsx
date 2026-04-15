import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 👁️ NEW: Toggle State
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Send the loginId and password to our unified auth endpoint
      const res = await axios.post('http://localhost:5001/api/auth/login', { 
        loginId: loginId.trim(), 
        password 
      });

      const { user } = res.data;
      
      // Save session
      localStorage.setItem('user', JSON.stringify(user));

      // 🚦 The Traffic Director: Route based on Role
      if (user.role === 'Super Admin' || user.role === 'Controller of Academics') {
        navigate('/dashboard');
      } else if (user.role === 'Lecturer') {
        navigate('/lecturer-dashboard');
      } else if (user.role === 'Student') {
        navigate('/student-dashboard');
      } else {
        setError('Unknown user role. Contact IT support.');
      }
      
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to connect to the server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">EduTrack Portal</h2>
          <p className="text-gray-500 font-medium">Sign in to your account</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 text-sm font-bold border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email ID or USN</label>
            <input 
              type="text" 
              placeholder="e.g. admin@edutrack.edu or 1BM22CS001" 
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} // 👁️ Dynamic Type
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                // Added pr-16 (padding-right) so long passwords don't hide behind the button
                className="w-full px-4 py-3 pr-16 rounded-lg bg-gray-50 border border-gray-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600 font-bold text-sm transition-colors"
                tabIndex="-1" // Prevents the tab key from focusing the toggle button, keeping form navigation smooth
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-50 mt-2"
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t text-center text-sm text-gray-600">
          New Student? <a href="/signup" className="text-blue-600 font-bold hover:underline transition-all">Sign Up Here</a>
        </div>
      </div>
    </div>
  );
}