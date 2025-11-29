import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Overview from '../components/admin/Overview';
import Users from '../components/admin/Users';
import Courses from '../components/admin/Courses';
import Settings from '../components/admin/Settings';
import '../styles/AdminDashboard.css';

const AdminDashboard = ({ user }) => {
  return (
    <div className="dashboard-container">
      <Sidebar role="admin" />
      <div className="dashboard-content">
        <div className="dashboard-header" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
          <div className="header-top">
            <h1>Admin Dashboard ⚙️</h1>
            <span className="role-pill">Administrator</span>
          </div>
          <p className="header-subtitle">System overview and management controls.</p>
        </div>
        <div className="dashboard-main fade-in">
          <Routes>
            <Route path="/" element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview user={user} />} />
            <Route path="users" element={<Users />} />
            <Route path="courses" element={<Courses />} />
            <Route path="settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;