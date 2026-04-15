// Remove the ModuleSelection import
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SectionManagement from './pages/SectionManagement';
import FacultyManagement from './pages/FacultyManagement';
import SubjectManagement from './pages/SubjectManagement';
import LecturerDashboard from './pages/LecturerDashboard';
import LecturerAttendancePage from './pages/LecturerAttendancePage';
import LecturerCIEPage from './pages/LecturerCIEPage';
import StudentSignup from './pages/StudentSignup';
import StudentDashboard from './pages/StudentDashboard';
import StudentSubjectDetails from './pages/StudentSubjectDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Super Admin Routes - Removed :deptName */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manage/students" element={<SectionManagement />} />
        <Route path="/manage/faculty" element={<FacultyManagement />} />
        <Route path="/manage/subjects" element={<SubjectManagement />} />
        
        {/* Lecturer & Student Routes */}
        <Route path="/lecturer-dashboard" element={<LecturerDashboard />} />
        
        <Route path="/lecturer/attendance/:subject/:semester/:section" element={<LecturerAttendancePage />} />
        <Route path="/lecturer/cie/:subject/:semester/:section" element={<LecturerCIEPage />} />
        <Route path="/signup" element={<StudentSignup />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/student/subject/:subjectId" element={<StudentSubjectDetails />} />
      </Routes>
    </Router>
  );
}
export default App;