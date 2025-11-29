import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = ({ role }) => {
  const navigate = useNavigate();
  const studentMenuItems = [
    { id: 'overview', label: 'Overview', icon: '📊', path: 'overview' },
    { id: 'courses', label: 'Courses', icon: '📚', path: 'courses' },
    { id: 'progress', label: 'Progress', icon: '📈', path: 'progress' },
    { id: 'assignments', label: 'Assignments', icon: '📝', path: 'assignments' },
    { id: 'quizzes', label: 'Quizzes', icon: '❓', path: 'quizzes' },
    { id: 'virtualLab', label: 'Virtual Lab', icon: '💻', path: 'virtual-lab' }
  ];

  const teacherMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: 'dashboard' },
    { id: 'students', label: 'Students', icon: '👥', path: 'students' },
    { id: 'assignments', label: 'Assignments', icon: '📝', path: 'assignments' },
    { id: 'progress', label: 'Work Progress', icon: '📈', path: 'progress' },
  ];

  const adminMenuItems = [
    { id: 'overview', label: 'Overview', icon: '📊', path: 'overview' },
    { id: 'users', label: 'Users', icon: '👥', path: 'users' },
    { id: 'courses', label: 'Courses', icon: '📚', path: 'courses' },
    { id: 'settings', label: 'Settings', icon: '⚙️', path: 'settings' }
  ];

  let menuItems;
  let basePath;

  if (role === 'teacher') {
    menuItems = teacherMenuItems;
    basePath = '/teacher-dashboard';
  } else if (role === 'admin') {
    menuItems = adminMenuItems;
    basePath = '/admin-dashboard';
  } else {
    menuItems = studentMenuItems;
    basePath = '/student-dashboard';
  }

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <span className="brand-logo">🎓</span>
          <span className="brand-name">EduPro</span>
        </div>
        <h2>
          {role === 'teacher' ? 'Teacher Portal' :
            role === 'admin' ? 'Admin Portal' :
              'Student Portal'}
        </h2>
      </div>
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={`${basePath}/${item.path}`}
            className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </div>
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <span className="sidebar-icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;