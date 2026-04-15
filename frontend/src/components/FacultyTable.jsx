export default function FacultyTable({ facultyList, refreshData, onView }) {
  
  // Group by Semester and format the strings
  const groupAssignmentsBySemester = (sections) => {
    if (!sections || sections.length === 0) return null;
    return sections.reduce((acc, curr) => {
      // Convert "Semester 1" to "Sem-1"
      const semLabel = curr.semester.replace('Semester ', 'Sem-');
      if (!acc[semLabel]) acc[semLabel] = [];
      acc[semLabel].push(curr);
      return acc;
    }, {});
  };

  return (
    <div className="overflow-x-auto bg-white rounded shadow-sm border border-gray-100">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b">
            {/* ... Keep SL No, Name, Designation ... */}
            <th className="p-3 text-sm font-semibold text-gray-700 uppercase">SL No.</th>
            <th className="p-3 text-sm font-semibold text-gray-700 uppercase">Faculty Name</th>
            <th className="p-3 text-sm font-semibold text-gray-700 uppercase">Designation</th>
            <th className="p-3 text-sm font-semibold text-gray-700 uppercase w-1/4">Sections Handling</th>
            <th className="p-3 text-sm font-semibold text-gray-700 uppercase text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {/* ... Keep empty state ... */}
          {facultyList.map((faculty, index) => {
            const groupedData = groupAssignmentsBySemester(faculty.assignedSections);
            return (
              <tr key={faculty._id} className="border-b hover:bg-gray-50 align-top">
                <td className="p-3 text-gray-600 pt-4">{index + 1}</td>
                <td className="p-3 font-medium text-gray-900 pt-4">{faculty.name}</td>
                <td className="p-3 text-gray-600 pt-4">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">{faculty.designation}</span>
                </td>
                
                {/* Simplified Sections summary for main table */}
                <td className="p-3 text-gray-600 pt-4 text-sm">
                   {faculty.assignedSections.length > 0 
                     ? `${faculty.assignedSections.length} assignment(s) active` 
                     : <span className="text-gray-400 italic">None</span>}
                </td>

                <td className="p-3 pt-4 text-center">
                  <button 
                    onClick={() => onView(faculty)}
                    className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-600 hover:text-white font-bold rounded text-xs transition-colors"
                  >
                    👁️ View Details
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}