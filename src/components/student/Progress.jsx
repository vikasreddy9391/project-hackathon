import React, { useState, useEffect } from 'react';
import DatabaseService from '../../services/DatabaseService';
import '../../styles/StudentComponents.css';
import CircularProgress from '../common/CircularProgress';

const Progress = ({ user }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courses, setCourses] = useState(DatabaseService.getCourses());

  useEffect(() => {
    const unsubscribe = DatabaseService.subscribe('courses', (updatedCourses) => {
      setCourses(updatedCourses);
    });
    return unsubscribe;
  }, []);

  const handleContinue = (course) => {
    setSelectedCourse(course);
  };

  const getCourseStatus = (courseId) => {
    // Check if user has progress in demo data (legacy enrollment)
    const course = courses.find(c => c.id === courseId);
    const hasProgress = course.progress && course.progress[user.id] !== undefined;

    if (hasProgress) return 'enrolled';

    // Check dynamic enrollment status
    const status = DatabaseService.getUserEnrollmentStatus(user.id, courseId);
    if (status === 'approved') return 'enrolled';
    return status;
  };

  const myCourses = courses.filter(c => getCourseStatus(c.id) === 'enrolled');

  const renderTopics = () => {
    if (!selectedCourse) return null;

    const course = courses.find(c => c.id === selectedCourse);
    if (!course) return null;

    return (
      <div className="course-topics-modal">
        <div className="modal-header">
          <h3>{course.title} - Topics</h3>
          <button onClick={() => setSelectedCourse(null)}>Close</button>
        </div>
        <div className="modal-body">
          <ul className="topic-list">
            {course.topics.map((topic, index) => (
              <li key={index}>
                <div className="topic-item">
                  <span>{topic}</span>
                  <a href={`https://www.google.com/search?q=${encodeURIComponent(topic + ' tutorial')}`} target="_blank" rel="noopener noreferrer">
                    Learn More
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="progress-container">
      <div className="section-header">
        <h2>My Learning Progress</h2>
      </div>

      <div className="course-grid">
        {myCourses.length > 0 ? myCourses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <h3>{course.title}</h3>
              <span className="badge badge-success">Enrolled</span>
            </div>
            <div className="course-body">
              <div className="course-description">{course.description}</div>
              <div className="course-progress" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div className="progress-info">
                  <span>Progress</span>
                </div>
                <CircularProgress percentage={course.progress[user.id] || 0} size={50} strokeWidth={5} />
              </div>
              <button
                className="continue-btn"
                onClick={() => handleContinue(course.id)}
              >
                Continue Learning
              </button>
            </div>
          </div>
        )) : (
          <div className="no-courses">
            <p>You haven't enrolled in any courses yet.</p>
            {/* We can link to the new courses page if we had a router link here, 
                but for now just a message is fine or a button that navigates via props if needed */}
          </div>
        )}
      </div>

      {selectedCourse && renderTopics()}
    </div>
  );
};

export default Progress;