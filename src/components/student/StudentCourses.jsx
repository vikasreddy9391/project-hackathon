import React, { useState, useEffect } from 'react';
import DatabaseService from '../../services/DatabaseService';
import '../../styles/StudentComponents.css';
import courseCoding from '../../assets/images/course_coding.png';
import courseWebDev from '../../assets/images/course_webdev.png';
import courseDataStruct from '../../assets/images/course_datastructures.png';
import courseDatabase from '../../assets/images/course_database.png';
import courseEnglish from '../../assets/images/course_english.png';
import courseMath from '../../assets/images/course_math.png';

const StudentCourses = ({ user }) => {
    const [enrollmentRequests, setEnrollmentRequests] = useState(DatabaseService.getEnrollmentRequests());
    const [courses, setCourses] = useState(DatabaseService.getCourses());
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const unsubscribeRequests = DatabaseService.subscribe('enrollmentRequests', (requests) => {
            setEnrollmentRequests(requests);
        });
        const unsubscribeCourses = DatabaseService.subscribe('courses', (updatedCourses) => {
            setCourses(updatedCourses);
        });
        return () => {
            unsubscribeRequests();
            unsubscribeCourses();
        };
    }, []);

    const handleApply = (course) => {
        DatabaseService.applyForCourse(
            user.id,
            user.name,
            user.role || user.type,
            course.id,
            course.title
        );
        alert(`Application for ${course.title} submitted!`);
    };

    const getCourseStatus = (courseId) => {
        // Check if user has progress in demo data (legacy enrollment)
        const course = courses.find(c => c.id === courseId);
        const hasProgress = course.progress && course.progress[user.id] !== undefined;

        if (hasProgress) return 'enrolled';

        // Check dynamic enrollment status
        const status = DatabaseService.getUserEnrollmentStatus(user.id, courseId);
        if (status === 'approved') return 'enrolled';
        return status; // 'pending', 'rejected', 'not_enrolled'
    };

    const getCourseImage = (title) => {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('web')) return courseWebDev;
        if (lowerTitle.includes('data structure')) return courseDataStruct;
        if (lowerTitle.includes('database')) return courseDatabase;
        if (lowerTitle.includes('english')) return courseEnglish;
        if (lowerTitle.includes('math')) return courseMath;
        return courseCoding; // Default/Intro to Programming
    };

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="courses-container fade-in">
            <div className="section-header">
                <h2>Course Catalog</h2>
                <p className="section-subtitle">Browse and register for new courses</p>
            </div>

            <div className="courses-controls">
                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search for courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="course-grid">
                {filteredCourses.map((course) => {
                    const status = getCourseStatus(course.id);
                    const imageSrc = getCourseImage(course.title);

                    return (
                        <div key={course.id} className="course-card">
                            <div className="course-image">
                                <img src={imageSrc} alt={course.title} />
                            </div>
                            <div className="course-header">
                                <h3>{course.title}</h3>
                                {status === 'enrolled' && <span className="badge badge-success">Enrolled</span>}
                                {status === 'pending' && <span className="badge badge-warning">Pending</span>}
                                {status === 'rejected' && <span className="badge badge-danger">Rejected</span>}
                            </div>
                            <div className="course-body">
                                <div className="course-description">{course.description}</div>
                                <div className="course-topics-preview">
                                    <strong>Topics:</strong> {course.topics.slice(0, 3).join(', ')}...
                                </div>

                                {status === 'enrolled' ? (
                                    <button className="continue-btn" disabled style={{ opacity: 0.7, cursor: 'default' }}>
                                        Already Enrolled
                                    </button>
                                ) : status === 'pending' ? (
                                    <button className="continue-btn disabled" disabled>
                                        Application Pending
                                    </button>
                                ) : status === 'rejected' ? (
                                    <button className="continue-btn disabled" disabled>
                                        Application Rejected
                                    </button>
                                ) : (
                                    <button
                                        className="continue-btn apply-btn"
                                        onClick={() => handleApply(course)}
                                    >
                                        Apply for Course
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default StudentCourses;
