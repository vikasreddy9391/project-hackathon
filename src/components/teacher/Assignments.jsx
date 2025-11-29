import React, { useState, useEffect } from 'react';
import '../../styles/TeacherComponents.css';
import DatabaseService from '../../services/DatabaseService';
import FileStorageService from '../../services/FileStorageService';

const Assignments = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    setAssignments(DatabaseService.getAssignments());
    setCourses(DatabaseService.getCourses());

    const unsubscribeAssignments = DatabaseService.subscribe('assignments', (updatedAssignments) => {
      setAssignments(updatedAssignments);
    });
    const unsubscribeCourses = DatabaseService.subscribe('courses', (updatedCourses) => {
      setCourses(updatedCourses);
    });

    return () => {
      unsubscribeAssignments();
      unsubscribeCourses();
    };
  }, []);

  const getSubmissions = () => {
    const allSubmissions = [];
    assignments.forEach(assignment => {
      if (assignment.submissions) {
        Object.entries(assignment.submissions).forEach(([studentId, submission]) => {
          if (submission.submitted) {
            allSubmissions.push({
              id: `${assignment.id}_${studentId}`,
              assignmentId: assignment.id,
              title: assignment.title,
              studentName: submission.studentName || 'Unknown Student',
              studentId: studentId,
              submittedDate: submission.submittedDate,
              fileName: submission.fileName,
              fileUrl: submission.fileUrl,
              grade: submission.grade
            });
          }
        });
      }
    });
    return allSubmissions;
  };

  const submissions = getSubmissions();

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!title || !description || !dueDate || !selectedCourse) return;

    DatabaseService.createAssignment({
      title,
      description,
      dueDate,
      courseId: selectedCourse,
      createdAt: new Date().toISOString()
    });

    setTitle('');
    setDescription('');
    setDueDate('');
    setSelectedCourse('');
    setSuccessMessage('Assignment created successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleGradeSubmission = (submissionId, grade) => {
    // Correctly split assignmentId and studentId even if studentId contains underscores
    const separatorIndex = submissionId.indexOf('_');
    const assignmentId = submissionId.substring(0, separatorIndex);
    const studentId = submissionId.substring(separatorIndex + 1);

    DatabaseService.gradeSubmission(assignmentId, studentId, grade);
    setSuccessMessage(`Submission graded successfully!`);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="assignments-section fade-in">
      <div className="section-header">
        <h2>Assignments</h2>
      </div>

      <div className="assignments-grid-layout">
        <div className="create-assignment-card glass-panel">
          <h3>Create New Assignment</h3>
          <form onSubmit={handleCreateAssignment}>
            {successMessage && (
              <div className="alert alert-success fade-in">
                {successMessage}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Course</label>
              <select
                className="form-input"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                required
              >
                <option value="">Select a course...</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>{course.title}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Assignment Title</label>
              <input
                type="text"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Python Basics Project"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter assignment details..."
                rows="4"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Create Assignment
            </button>
          </form>
        </div>

        <div className="submissions-panel glass-panel">
          <h3>Recent Submissions</h3>
          <div className="submissions-list">
            {submissions.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p>No submissions to review</p>
              </div>
            ) : (
              submissions.map(submission => (
                <div key={submission.id} className="submission-item">
                  <div className="submission-header">
                    <div className="submission-info">
                      <h4>{submission.title}</h4>
                      <p className="student-name">{submission.studentName}</p>
                      <span className="submission-date">
                        {new Date(submission.submittedDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="submission-file">
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => FileStorageService.viewFile(submission.fileUrl)}
                      >
                        📄 View PDF
                      </button>
                    </div>
                  </div>

                  <div className="grading-actions">
                    <div className="grade-input-group">
                      <input
                        type="number"
                        className="form-input sm"
                        placeholder="Grade"
                        min="0"
                        max="100"
                        defaultValue={submission.grade || ''}
                        id={`grade-${submission.id}`}
                      />
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleGradeSubmission(submission.id, document.getElementById(`grade-${submission.id}`).value)}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignments;