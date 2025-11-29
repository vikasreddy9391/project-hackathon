import React, { useState, useEffect } from 'react';
import DatabaseService from '../../services/DatabaseService';
import '../../styles/AdminDashboard.css';

const Courses = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [courseList, setCourseList] = useState(DatabaseService.getCourses());
    const [enrollmentRequests, setEnrollmentRequests] = useState(DatabaseService.getEnrollmentRequests());

    // Modal States
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newCourse, setNewCourse] = useState({ title: '', description: '', topics: '', progress: {} });

    useEffect(() => {
        const unsubscribeRequests = DatabaseService.subscribe('enrollmentRequests', (requests) => {
            setEnrollmentRequests(requests);
        });
        const unsubscribeCourses = DatabaseService.subscribe('courses', (updatedCourses) => {
            setCourseList(updatedCourses);
        });
        return () => {
            unsubscribeRequests();
            unsubscribeCourses();
        };
    }, []);

    const filteredCourses = courseList.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pendingRequests = enrollmentRequests.filter(r => r.status === 'pending');

    const handleCreateCourse = (e) => {
        e.preventDefault();
        const topicsArray = newCourse.topics.split(',').map(t => t.trim());
        DatabaseService.addCourse({ ...newCourse, topics: topicsArray });
        setShowCreateModal(false);
        setNewCourse({ title: '', description: '', topics: '', progress: {} });
    };

    const handleDeleteCourse = (courseId) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            DatabaseService.deleteCourse(courseId);
        }
    };

    const handleApprove = (requestId) => {
        DatabaseService.approveEnrollment(requestId);
    };

    const handleReject = (requestId) => {
        DatabaseService.rejectEnrollment(requestId);
    };

    return (
        <div className="admin-courses fade-in">
            <div className="section-header">
                <h2>Course Management</h2>
                <div className="header-actions">
                    <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>Create Course</button>
                </div>
            </div>

            {pendingRequests.length > 0 && (
                <div className="enrollment-requests glass-panel" style={{ marginBottom: '2rem' }}>
                    <h3>Enrollment Requests ({pendingRequests.length})</h3>
                    <div className="requests-list">
                        {pendingRequests.map(request => (
                            <div key={request.id} className="request-item">
                                <div className="request-info">
                                    <div className="request-user">
                                        <strong>{request.userName}</strong> ({request.userRole})
                                    </div>
                                    <div className="request-course">
                                        wants to join <strong>{request.courseTitle}</strong>
                                    </div>
                                    <div className="request-date">
                                        {new Date(request.date).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="request-actions">
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={() => handleApprove(request.id)}
                                        style={{ marginRight: '0.5rem', backgroundColor: '#10b981', color: 'white', border: 'none' }}
                                    >
                                        Approve
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleReject(request.id)}
                                        style={{ backgroundColor: '#ef4444', color: 'white', border: 'none' }}
                                    >
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="courses-controls glass-panel">
                <div className="search-box full-width">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="courses-grid">
                {filteredCourses.map(course => (
                    <div key={course.id} className="course-card glass-panel">
                        <div className="course-header">
                            <div className="course-icon">📚</div>
                            <div className="course-actions">
                                <button className="btn-icon">✏️</button>
                                <button className="btn-icon delete" onClick={() => handleDeleteCourse(course.id)}>🗑️</button>
                            </div>
                        </div>

                        <h3 className="course-title">{course.title}</h3>
                        <p className="course-desc">{course.description}</p>

                        <div className="course-stats">
                            <div className="stat">
                                <span className="value">{course.topics.length}</span>
                                <span className="label">Topics</span>
                            </div>
                            <div className="stat">
                                <span className="value">{Object.keys(course.progress).length}</span>
                                <span className="label">Students</span>
                            </div>
                        </div>

                        <div className="course-footer">
                            <span className="badge badge-primary">Active</span>
                            <button className="btn btn-sm btn-outline">View Details</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Course Modal */}
            {showCreateModal && (
                <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Create New Course</h3>
                            <button className="modal-close" onClick={() => setShowCreateModal(false)}>×</button>
                        </div>
                        <form onSubmit={handleCreateCourse} className="modal-form">
                            <div className="form-group">
                                <label className="form-label">Course Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    required
                                    value={newCourse.title}
                                    onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-input"
                                    rows="3"
                                    required
                                    value={newCourse.description}
                                    onChange={e => setNewCourse({ ...newCourse, description: e.target.value })}
                                ></textarea>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Topics (comma separated)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Intro, Basics, Advanced..."
                                    value={newCourse.topics}
                                    onChange={e => setNewCourse({ ...newCourse, topics: e.target.value })}
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-outline" onClick={() => setShowCreateModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Create Course</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Courses;
