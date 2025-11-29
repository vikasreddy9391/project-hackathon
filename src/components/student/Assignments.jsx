import React, { useState, useEffect } from 'react';
import '../../styles/StudentComponents.css';
import DatabaseService from '../../services/DatabaseService';
import FileStorageService from '../../services/FileStorageService';

const Assignments = ({ user }) => {
  const [selectedFiles, setSelectedFiles] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);

  // Load assignments and courses from database
  useEffect(() => {
    // Get initial data
    const loadData = async () => {
      try {
        const studentAssignments = await DatabaseService.getStudentAssignments(user.id);
        setAssignments(studentAssignments);
        setCourses(DatabaseService.getCourses());
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();

    // Subscribe to changes
    const unsubscribeAssignments = DatabaseService.subscribe('assignments', () => loadData());
    const unsubscribeCourses = DatabaseService.subscribe('courses', (updatedCourses) => setCourses(updatedCourses));

    // Cleanup subscription on unmount
    return () => {
      unsubscribeAssignments();
      unsubscribeCourses();
    };
  }, [user.id]);

  const handleFileChange = (e, assignmentId) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Please upload a PDF file only');
        return;
      }
      if (file.size > 2 * 1024 * 1024) { // 2MB limit for localStorage
        alert('For this demo, file size is limited to 2MB to save storage space.');
        return;
      }
      setSelectedFiles(prev => ({
        ...prev,
        [assignmentId]: file
      }));
    }
  };

  const handleAssignmentSubmit = (assignmentId) => {
    const selectedFile = selectedFiles[assignmentId];

    if (!selectedFile) {
      alert('Please select a file to upload');
      return;
    }

    setSubmitting(true);

    // Upload the file first
    FileStorageService.uploadFile(selectedFile, {
      assignmentId,
      studentId: user.id
    })
      .then(fileInfo => {
        // Create submission object with file information
        const submission = {
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          fileSize: selectedFile.size,
          fileUrl: fileInfo.url,
          fileId: fileInfo.id,
          studentId: user.id,
          studentName: user.name
        };

        // Submit the assignment to the database
        DatabaseService.submitAssignment(assignmentId, submission);

        setSubmitting(false);

        // Clear only this assignment's file selection
        setSelectedFiles(prev => {
          const newFiles = { ...prev };
          delete newFiles[assignmentId];
          return newFiles;
        });

        setSuccessMessage(`Assignment submitted successfully! Notification sent to vikasreddy9391@gmail.com.`);

        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage('');
        }, 5000);
      })
      .catch(error => {
        console.error('Error uploading file:', error);
        setSubmitting(false);
        alert('Error uploading file. Please try again.');
      });
  };

  const getPendingAssignments = () => {
    return assignments.filter(assignment => {
      return !assignment.studentSubmission || !assignment.studentSubmission.submitted;
    });
  };

  const getSubmittedAssignments = () => {
    return assignments.filter(assignment => {
      return assignment.studentSubmission && assignment.studentSubmission.submitted;
    });
  };

  const pendingAssignments = getPendingAssignments();
  const submittedAssignments = getSubmittedAssignments();

  return (
    <div className="assignments-container">
      <div className="section-header">
        <h2>Assignments</h2>
      </div>

      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      <div className="assignment-section">
        <h3>Pending Assignments</h3>
        {pendingAssignments.length > 0 ? (
          <div className="assignment-list">
            {pendingAssignments.map(assignment => {
              const course = courses.find(c => c.id === assignment.courseId);
              const selectedFile = selectedFiles[assignment.id];

              return (
                <div key={assignment.id} className="assignment-item">
                  <div className="assignment-title">{assignment.title}</div>
                  <div className="assignment-course">{course?.title}</div>
                  <div className="assignment-description">{assignment.description}</div>
                  <div className="assignment-due">Due: {assignment.dueDate}</div>

                  <div className="assignment-upload">
                    <div className="file-upload-container">
                      <label className="file-upload-label">
                        <span className="upload-icon">📎</span>
                        {selectedFile ? selectedFile.name : 'Choose PDF file'}
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => handleFileChange(e, assignment.id)}
                          className="file-input"
                          style={{ display: 'none' }}
                        />
                      </label>
                      {selectedFile && (
                        <div className="selected-file">
                          <span className="pdf-icon">📄</span>
                          <span className="file-name">{selectedFile.name}</span>
                          <span className="file-size">({Math.round(selectedFile.size / 1024)} KB)</span>
                        </div>
                      )}
                    </div>
                    <button
                      className="submit-btn"
                      onClick={() => handleAssignmentSubmit(assignment.id)}
                      disabled={submitting || !selectedFile}
                    >
                      {submitting ? 'Submitting...' : 'Submit Assignment'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p className="no-items">No pending assignments</p>
            <p className="empty-subtitle">You're all caught up! Great job!</p>
          </div>
        )}
      </div>

      <div className="assignment-section">
        <h3>Submitted Assignments</h3>
        {submittedAssignments.length > 0 ? (
          <div className="assignment-list">
            {submittedAssignments.map(assignment => {
              const course = courses.find(c => c.id === assignment.courseId);
              const submission = assignment.studentSubmission;
              return (
                <div key={assignment.id} className="assignment-item submitted">
                  <div className="assignment-title">{assignment.title}</div>
                  <div className="assignment-course">{course?.title}</div>
                  <div className="assignment-description">{assignment.description}</div>

                  <div className="assignment-status">
                    <span className="status-label">Status:</span> Submitted
                  </div>

                  <div className="submission-file">
                    <div className="file-info">
                      <div className="pdf-icon">📄</div>
                      <div className="file-name" title={submission.fileName}>{submission.fileName}</div>
                    </div>
                    <button
                      className="view-btn"
                      onClick={() => FileStorageService.viewFile(submission.fileUrl)}
                    >
                      View PDF
                    </button>
                  </div>

                  <div className="assignment-grade">
                    <span className="grade-label">Grade</span>
                    <span className={submission.grade ? 'grade-value' : 'grade-pending'}>
                      {submission.grade ? `${submission.grade}/100` : 'Pending'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <p className="no-items">No submitted assignments</p>
            <p className="empty-subtitle">Complete assignments to see them here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;