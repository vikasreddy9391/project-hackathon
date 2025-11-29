import React, { useState, useEffect } from 'react';
import DatabaseService from '../../services/DatabaseService';
import '../../styles/TeacherComponents.css';

const Students = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Initial fetch
    const allUsers = DatabaseService.getUsers();
    setStudents(allUsers.filter(u => u.type === 'student'));

    // Subscribe to updates
    const unsubscribe = DatabaseService.subscribe('users', (updatedUsers) => {
      setStudents(updatedUsers.filter(u => u.type === 'student'));
    });

    return unsubscribe;
  }, []);

  return (
    <div className="students-section fade-in">
      <div className="section-header">
        <h2>My Students</h2>
        <div className="header-actions">

          <button className="btn btn-outline">Export List</button>
        </div>
      </div>

      <div className="students-grid">
        {students.map(student => (
          <div key={student.id} className="student-card glass-panel">
            <div className="student-header">
              <div className="student-avatar">
                {(student.name || 'S').charAt(0)}
              </div>
              <div className="student-status active">Active</div>
            </div>

            <div className="student-info">
              <h3 className="student-name">{student.name}</h3>
              <p className="student-email">{student.email}</p>
              <p className="student-id">ID: {student.id}</p>
            </div>

            <div className="student-stats">
              <div className="stat">
                <span className="label">Courses</span>
                <span className="value">4</span>
              </div>
              <div className="stat">
                <span className="label">Avg. Grade</span>
                <span className="value">85%</span>
              </div>
            </div>

            <div className="student-actions">
              <button className="btn btn-sm btn-outline">View Profile</button>
              <button className="btn btn-sm btn-ghost">Message</button>
            </div>
          </div>
        ))}
        {students.length === 0 && (
          <div className="no-students-message" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            <p>No students registered yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;