import { useNavigate, useParams } from 'react-router-dom';

export default function ModuleSelection() {
  const { deptName } = useParams();
  const navigate = useNavigate();

  // Added 'path' to the active modules so they know exactly where to go
  const modules = [
    { name: 'Faculty', icon: '👨‍🏫', active: true, path: `/manage/${deptName}/faculty` },
    { name: 'Students', icon: '🎓', active: true, path: `/manage/${deptName}/students` },
    { name: 'Subjects', icon: '📚', active: true, path: `/manage/${deptName}/subjects` },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={() => navigate('/dashboard')} 
          className="text-blue-600 mb-6 font-medium hover:underline flex items-center gap-2"
        >
          &larr; Back to Departments
        </button>
        
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">{deptName} - Modules</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modules.map((mod) => (
            <div
              key={mod.name}
              // THIS IS THE FIXED LINE 👇
              onClick={() => mod.active && navigate(mod.path)}
              className={`p-8 rounded-xl shadow-sm border min-h-[180px] flex flex-col items-center justify-center text-center transition-all 
                ${mod.active 
                  ? 'bg-white cursor-pointer hover:shadow-lg hover:border-blue-300 border-gray-200' 
                  : 'bg-gray-100 opacity-60 cursor-not-allowed border-gray-200'}`}
            >
              <span className="text-4xl mb-4">{mod.icon}</span>
              <h3 className={`text-2xl font-bold ${mod.active ? 'text-gray-800' : 'text-gray-500'}`}>
                {mod.name}
              </h3>
              {!mod.active && (
                <span className="mt-2 text-xs font-semibold bg-gray-200 text-gray-600 px-2 py-1 rounded">
                  Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}