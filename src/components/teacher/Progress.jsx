import React from 'react';
import { courses, studentAccounts } from '../../data/demoData';
import '../../styles/TeacherComponents.css';
import CircularProgress from '../common/CircularProgress';

const Progress = () => {
  return (
    <div className="progress-section fade-in">
      <div className="section-header">
        <h2>Student Progress</h2>
        <div className="header-actions">
          <button className="btn btn-outline">Download Report</button>
        </div>
      </div>

      <div className="progress-grid">
        {courses.map(course => (
          <div key={course.id} className="course-progress-card glass-panel">
            <div className="card-header">
              <h3 className="course-title">{course.title}</h3>
              <span className="badge badge-primary">Active</span>
            </div>

            <div className="progress-list">
              <div className="list-header">
                <span className="col-student">Student</span>
                <span className="col-progress">Progress</span>
                <span className="col-grade">Grade</span>
              </div>

              {studentAccounts.map(student => {
                const progress = course.progress && course.progress[student.id] ? course.progress[student.id] : 0;
                return (
                  <div key={student.id} className="progress-item">
                    <div className="student-info">
                      <div className="avatar-sm">{student.name.charAt(0)}</div>
                      <span className="name">{student.name}</span>
                    </div>

                    <div className="progress-track">
                      <CircularProgress percentage={progress} size={40} strokeWidth={4} fontSize="0.75rem" />
                    </div>

                    <div className="grade-badge">
                      {progress >= 90 ? 'A' : progress >= 80 ? 'B' : progress >= 70 ? 'C' : 'In Progress'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Progress;