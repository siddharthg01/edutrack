import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <span className="text-white font-bold text-xl">ET</span>
        </div>
        <h1 className="text-xl font-bold text-gray-800">Lecturer <span className="text-indigo-600">Portal</span></h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-bold text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500">{user?.role} | {user?.department}</p>
        </div>
        <button 
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition-all border border-red-100"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}