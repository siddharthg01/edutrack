import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const modules = [
    { name: 'Faculty', icon: '👨‍🏫', active: true, path: `/manage/faculty` },
    { name: 'Students', icon: '🎓', active: true, path: `/manage/students` },
    { name: 'Subjects', icon: '📚', active: true, path: `/manage/subjects` },
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Controller of Academics</h1>
            <p className="text-gray-500 mt-2 font-bold text-blue-600">Department of Computer Science</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-bold shadow transition-colors flex items-center gap-2"
          >
            🔒 Logout
          </button>
        </header>

        <h2 className="text-xl font-semibold mb-6 text-gray-700">Manage Modules</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modules.map((mod) => (
            <div
              key={mod.name}
              onClick={() => mod.active && navigate(mod.path)}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center justify-center text-center min-h-[180px]"
            >
              <span className="text-4xl mb-4">{mod.icon}</span>
              <h3 className="text-2xl font-bold text-gray-800">{mod.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}