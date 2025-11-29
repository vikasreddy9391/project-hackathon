import React from 'react';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/teacher/Dashboard';
import Students from '../components/teacher/Students';
import Assignments from '../components/teacher/Assignments';
import Progress from '../components/teacher/Progress';
import '../styles/Dashboard.css';

const TeacherDashboard = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <Sidebar role="teacher" />
      <div className="dashboard-content">
        <div className="dashboard-header" style={{ background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)' }}>
          <div className="header-top">
            <h1>Welcome back, {user.name}! 🍎</h1>
            <span className="role-pill">Teacher</span>
          </div>
          <p className="header-subtitle">Manage your classes and students efficiently.</p>
          <div className="header-actions">
            <Link to="/teacher-dashboard/students" className="action-button" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
              Manage Students
            </Link>
            <Link to="/teacher-dashboard/assignments" className="action-button" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
              Create Assignment
            </Link>
          </div>
        </div>
        <div className="dashboard-main fade-in" style={{ animationDelay: '0.1s' }}>
          <Routes>
            <Route path="/" element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="students" element={<Students />} />
            <Route path="assignments" element={<Assignments />} />
            <Route path="progress" element={<Progress />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;