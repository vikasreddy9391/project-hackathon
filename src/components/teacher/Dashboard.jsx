import React from 'react';
import { studentAccounts, courses, quizResults } from '../../data/demoData';
import '../../styles/TeacherComponents.css';
import CircularProgress from '../common/CircularProgress';

import ApiService from '../../services/ApiService';

const Dashboard = () => {
  // API Integration State
  const [quote, setQuote] = React.useState(null);
  const [quoteLoading, setQuoteLoading] = React.useState(true);
  const [quoteError, setQuoteError] = React.useState(null);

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
  // Calculate average progress for each student across all courses
  const studentProgress = studentAccounts.map(student => {
    let totalProgress = 0;
    let courseCount = 0;

    courses.forEach(course => {
      if (course.progress[student.id]) {
        totalProgress += course.progress[student.id];
        courseCount++;
      }
    });

    const avgProgress = courseCount > 0 ? totalProgress / courseCount : 0;

    // Get quiz mistakes for this student
    const studentQuizzes = quizResults[student.id] || [];
    const mistakeTopics = new Set();

    studentQuizzes.forEach(quiz => {
      if (quiz.mistakes && quiz.mistakes.length > 0) {
        quiz.mistakes.forEach(mistakeId => {
          // Find the quiz and question
          const quizData = courses.find(course => {
            const topics = course.topics;
            return topics.some(topic => {
              if (mistakeId.includes(topic)) {
                mistakeTopics.add(topic);
                return true;
              }
              return false;
            });
          });
        });
      }
    });

    return {
      ...student,
      avgProgress,
      mistakeTopics: Array.from(mistakeTopics)
    };
  });

  return (
    <div className="teacher-dashboard">
      <div className="dashboard-header">
        <h2>Teacher Dashboard</h2>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{studentAccounts.length}</h3>
            <p>Total Students</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <h3>{courses.length}</h3>
            <p>Active Courses</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>2</h3>
            <p>Active Assignments</p>
          </div>
        </div>
      </div>

      {/* Daily Inspiration (API Integration) */}
      <div className="dashboard-section" style={{ marginBottom: '2rem', background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Daily Inspiration 💡</h3>
        {quoteLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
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

      <div className="student-progress-section">
        <h3>Student Progress Overview</h3>
        <div className="student-progress-list">
          {studentProgress.map(student => (
            <div key={student.id} className="student-progress-item">
              <div className="student-info">
                <div className="student-name">{student.name}</div>
                <div className="student-email">{student.email}</div>
              </div>
              <div className="progress-info" style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
                <CircularProgress percentage={student.avgProgress} size={50} strokeWidth={5} />
              </div>
              {student.mistakeTopics.length > 0 && (
                <div className="mistake-topics">
                  <span>Struggling with:</span>
                  {student.mistakeTopics.map((topic, index) => (
                    <span key={index} className="topic-tag">{topic}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">📝</div>
            <div className="activity-content">
              <div className="activity-text">
                <strong>Alex Johnson</strong> submitted assignment <strong>Python Basics Exercise</strong>
              </div>
              <div className="activity-time">2 hours ago</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">❓</div>
            <div className="activity-content">
              <div className="activity-text">
                <strong>Jamie Williams</strong> completed quiz <strong>HTML Basics</strong> with score 50%
              </div>
              <div className="activity-time">3 hours ago</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">📝</div>
            <div className="activity-content">
              <div className="activity-text">
                <strong>Taylor Brown</strong> submitted assignment <strong>HTML/CSS Portfolio</strong>
              </div>
              <div className="activity-time">Yesterday</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;