export default function ViewFacultyModal({ faculty, closeModal }) {
  if (!faculty) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-lg relative max-h-[90vh] overflow-y-auto">
        <button onClick={closeModal} className="absolute top-4 right-6 text-gray-400 hover:text-red-500 text-2xl font-bold">&times;</button>
        
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-3">Faculty Details</h2>
        
        <div className="space-y-4 text-sm">
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-500">Full Name</span>
            <span className="font-bold text-gray-900">{faculty.name}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-500">Email ID</span>
            <span className="font-mono text-indigo-600">{faculty.email}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold text-gray-500">Designation & Degree</span>
            <span className="font-medium text-gray-800">{faculty.designation} ({faculty.degree})</span>
          </div>
          <div className="flex justify-between border-b pb-2 bg-yellow-50 p-2 rounded">
            <span className="font-bold text-yellow-700">Decrypted Password</span>
            <span className="font-mono font-bold text-red-600 tracking-wider">{faculty.decryptedPassword || "N/A"}</span>
          </div>

          <div className="pt-4">
            <span className="font-bold text-gray-600 uppercase tracking-wider text-xs mb-2 block">Current Workload:</span>
            {faculty.assignedSections && faculty.assignedSections.length > 0 ? (
              <ul className="bg-gray-50 p-4 rounded border border-gray-100 space-y-2">
                {faculty.assignedSections.map((asg, i) => (
                  <li key={i} className="text-gray-700">
                    <span className="font-bold">{asg.semester}</span> | {asg.subject} <span className="text-gray-400">({asg.section})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 italic bg-gray-50 p-3 rounded">No subjects/sections assigned yet.</p>
            )}
          </div>
        </div>

        <div className="flex justify-end mt-8">
          <button onClick={closeModal} className="px-5 py-2 bg-gray-800 text-white font-bold rounded hover:bg-gray-900 transition-colors">
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
}