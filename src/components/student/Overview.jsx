import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { courses, assignments } from '../../data/demoData';
import '../../styles/StudentComponents.css';
import CircularProgress from '../common/CircularProgress';
import studyIllustration from '../../assets/images/study_illustration.png';

import ApiService from '../../services/ApiService';

const Overview = ({ user }) => {
  const navigate = useNavigate();

  // API Integration State
  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(true);
  const [quoteError, setQuoteError] = useState(null);

  const fetchQuote = async () => {
    setQuoteLoading(true);
    setQuoteError(null);
    try {
      const data = await ApiService.getDailyQuote();
      setQuote(data);
    } catch (err) {
      setQuoteError('Failed to fetch quote');
    } finally {
      setQuoteLoading(false);
    }
  };

  React.useEffect(() => {
    fetchQuote();
  }, []);

  // Get student progress across all courses
  const studentProgress = courses.map(course => ({
    id: course.id,
    title: course.title,
    progress: course.progress[user.id] || 0
  }));

  // Get upcoming assignments
  const upcomingAssignments = assignments.filter(assignment => {
    const submission = assignment.submissions[user.id];
    return !submission || !submission.submitted;
  });

  // Calculate average progress
  const averageProgress = studentProgress.reduce((sum, course) => sum + course.progress, 0) / studentProgress.length;

  return (
    <div className="dashboard-grid">
      {/* Left Column */}
      <div className="dashboard-left-col">
        {/* Welcome Card */}
        <div className="welcome-card">
          <div className="welcome-content">
            <h1>Welcome back, {user.name}! 🚀</h1>
            <p>Ready to continue your learning journey?</p>
            <span className="role-badge">Student Portal</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-grid">
          <button className="action-card" onClick={() => navigate('/student-dashboard/courses')}>
            <span className="action-icon">📚</span>
            <span>Browse Courses</span>
          </button>
          <button className="action-card" onClick={() => navigate('/student-dashboard/assignments')}>
            <span className="action-icon">📝</span>
            <span>Assignments</span>
          </button>
          <button className="action-card" onClick={() => navigate('/student-dashboard/quizzes')}>
            <span className="action-icon">❓</span>
            <span>Take Quiz</span>
          </button>
          <button className="action-card" onClick={() => navigate('/student-dashboard/virtual-lab')}>
            <span className="action-icon">💻</span>
            <span>Virtual Lab</span>
          </button>
        </div>


        {/* Dashboard Illustration */}
        <div className="dashboard-illustration-container">
          <img src={studyIllustration} alt="Study Motivation" className="dashboard-illustration" />
        </div>

        {/* Daily Inspiration (API Integration) */}
        <div className="overview-section" style={{ marginTop: '1.5rem' }}>
          <h3>Daily Inspiration 💡</h3>
          {quoteLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
              <div className="spinner"></div>
            </div>
          ) : quoteError ? (
            <div className="error-message">
              Failed to load quote. <button onClick={fetchQuote} style={{ textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}>Retry</button>
            </div>
          ) : (
            <div className="quote-card fade-in">
              <blockquote style={{ fontStyle: 'italic', fontSize: '1.1rem', color: '#475569', borderLeft: '4px solid var(--primary-color)', paddingLeft: '1rem', margin: '0 0 1rem 0' }}>
                "{quote.quote}"
              </blockquote>
              <div style={{ textAlign: 'right', fontWeight: '600', color: 'var(--primary-color)' }}>
                — {quote.author}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column - Stats */}
      <div className="dashboard-right-col">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrapper blue">
              <span className="stat-icon">📚</span>
            </div>
            <div className="stat-info">
              <h3>{courses.length}</h3>
              <p>Enrolled Courses</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper orange">
              <span className="stat-icon">📝</span>
            </div>
            <div className="stat-info">
              <h3>{upcomingAssignments.length}</h3>
              <p>Pending Tasks</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper green">
              <span className="stat-icon">📊</span>
            </div>
            <div className="stat-info">
              <h3>{averageProgress.toFixed(0)}%</h3>
              <p>Avg. Progress</p>
            </div>
          </div>
        </div>

        {/* Course Progress Preview */}
        <div className="overview-section compact">
          <div className="section-header-row">
            <h3>Course Progress</h3>
            <button className="view-all-btn" onClick={() => navigate('/student-dashboard/progress')}>View All</button>
          </div>
          <div className="progress-list-compact">
            {studentProgress.slice(0, 3).map(course => (
              <div key={course.id} className="progress-item-compact">
                <div className="progress-info-row">
                  <span className="course-name">{course.title}</span>
                </div>
                <CircularProgress percentage={course.progress} size={40} strokeWidth={4} fontSize="0.75rem" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Width - Assignments */}
      <div className="dashboard-full-width">
        <div className="overview-section">
          <h3>Upcoming Assignments</h3>
          {upcomingAssignments.length > 0 ? (
            <div className="assignment-grid">
              {upcomingAssignments.slice(0, 3).map(assignment => (
                <div key={assignment.id} className="assignment-card">
                  <div className="assignment-header">
                    <span className="assignment-icon">📝</span>
                    <span className="assignment-due">Due: {assignment.dueDate}</span>
                  </div>
                  <h4>{assignment.title}</h4>
                  <p className="assignment-course-name">
                    {courses.find(course => course.id === assignment.courseId)?.title}
                  </p>
                  <button className="start-btn" onClick={() => navigate('/student-dashboard/assignments')}>Start</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-items">No pending assignments 🎉</p>
          )}
        </div>
      </div>
    </div >
  );
};

export default Overview;