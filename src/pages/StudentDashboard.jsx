import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Overview from '../components/student/Overview';
import Progress from '../components/student/Progress';
import Assignments from '../components/student/Assignments';
import Quizzes from '../components/student/Quizzes';
import VirtualLab from '../components/student/VirtualLab';
import StudentCourses from '../components/student/StudentCourses';
import '../styles/Dashboard.css';

const StudentDashboard = ({ user }) => {

  return (
    <div className="dashboard-container">
      <Sidebar role="student" />
      <div className="dashboard-content">
        <div className="dashboard-main fade-in" style={{ animationDelay: '0.1s' }}>
          <Routes>
            <Route path="/" element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview user={user} />} />
            <Route path="courses" element={<StudentCourses user={user} />} />
            <Route path="progress" element={<Progress user={user} />} />
            <Route path="assignments" element={<Assignments user={user} />} />
            <Route path="quizzes" element={<Quizzes user={user} />} />
            <Route path="virtual-lab" element={<VirtualLab />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;