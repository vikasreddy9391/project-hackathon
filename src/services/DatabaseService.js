// DatabaseService.js - A service to handle database operations for assignments, submissions, and users
import { assignments as initialAssignments, studentAccounts, teacherAccount, adminAccount, courses as initialCourses } from '../data/demoData';

// Initialize database with demo data or localStorage
const loadFromStorage = (key, initialData) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : initialData;
};

let db = {
  assignments: loadFromStorage('edu_assignments', [...initialAssignments]),
  submissions: [],
  users: loadFromStorage('edu_users', [
    { ...adminAccount, type: 'admin', id: 'admin_1' },
    { ...teacherAccount, type: 'teacher', id: 'teacher_1' },
    ...studentAccounts.map(s => ({ ...s, type: 'student' }))
  ]),
  enrollmentRequests: loadFromStorage('edu_enrollment_requests', []),
  courses: loadFromStorage('edu_courses', [...initialCourses])
};

// Event listeners for database changes
const listeners = {
  assignments: [],
  submissions: [],
  users: [],
  enrollmentRequests: [],
  courses: []
};

// Subscribe to database changes
const subscribe = (entity, callback) => {
  if (!listeners[entity]) listeners[entity] = [];
  listeners[entity].push(callback);
  return () => {
    listeners[entity] = listeners[entity].filter(cb => cb !== callback);
  };
};

// Notify all listeners about changes
const notifyListeners = (entity) => {
  if (listeners[entity]) {
    listeners[entity].forEach(callback => callback(db[entity]));
  }
  // Persist to localStorage
  if (entity === 'users') {
    localStorage.setItem('edu_users', JSON.stringify(db.users));
  }
  if (entity === 'enrollmentRequests') {
    localStorage.setItem('edu_enrollment_requests', JSON.stringify(db.enrollmentRequests));
  }
  if (entity === 'courses') {
    localStorage.setItem('edu_courses', JSON.stringify(db.courses));
  }
  if (entity === 'assignments') {
    localStorage.setItem('edu_assignments', JSON.stringify(db.assignments));
  }
};

// --- User Operations ---

const getUsers = () => {
  return [...db.users];
};

const addUser = (user) => {
  const newUser = { ...user, id: user.id || `user_${Date.now()}` };
  db.users = [...db.users, newUser];
  notifyListeners('users');
  return newUser;
};

const updateUser = (updatedUser) => {
  db.users = db.users.map(u => u.id === updatedUser.id ? updatedUser : u);
  notifyListeners('users');
  return updatedUser;
};

const deleteUser = (userId) => {
  db.users = db.users.filter(u => u.id !== userId);
  notifyListeners('users');
};

// --- Enrollment Operations ---

const getEnrollmentRequests = () => {
  return [...db.enrollmentRequests];
};

const applyForCourse = (userId, userName, userRole, courseId, courseTitle) => {
  // Check if already requested
  const existing = db.enrollmentRequests.find(r => r.userId === userId && r.courseId === courseId);
  if (existing) return existing;

  const newRequest = {
    id: `req_${Date.now()}`,
    userId,
    userName,
    userRole,
    courseId,
    courseTitle,
    status: 'pending', // pending, approved, rejected
    date: new Date().toISOString()
  };

  db.enrollmentRequests = [...db.enrollmentRequests, newRequest];
  notifyListeners('enrollmentRequests');
  return newRequest;
};

const approveEnrollment = (requestId) => {
  const requestIndex = db.enrollmentRequests.findIndex(r => r.id === requestId);
  if (requestIndex === -1) return;

  const request = db.enrollmentRequests[requestIndex];

  // Update request status
  const updatedRequests = [...db.enrollmentRequests];
  updatedRequests[requestIndex] = { ...request, status: 'approved' };
  db.enrollmentRequests = updatedRequests;
  notifyListeners('enrollmentRequests');

  // Logic to actually enroll the user in the course would go here
  // For demo data structure, we might need to update the 'courses' array progress object
  // But since 'courses' is imported from demoData, we need to handle it carefully.
  // For now, we rely on the request status to determine access in the UI.
};

const rejectEnrollment = (requestId) => {
  const requestIndex = db.enrollmentRequests.findIndex(r => r.id === requestId);
  if (requestIndex === -1) return;

  const updatedRequests = [...db.enrollmentRequests];
  updatedRequests[requestIndex] = { ...db.enrollmentRequests[requestIndex], status: 'rejected' };
  db.enrollmentRequests = updatedRequests;
  notifyListeners('enrollmentRequests');
};

const getUserEnrollmentStatus = (userId, courseId) => {
  // Check if user is already enrolled (has progress)
  // Note: This relies on the static 'courses' data for initial enrollment
  // In a real app, we'd check a dynamic enrollments table.
  // For this demo, we'll check if they have an approved request OR existing progress

  const request = db.enrollmentRequests.find(
    r => r.userId === userId && r.courseId === courseId
  );

  if (request) {
    return request.status;
  }

  return 'not_enrolled';
};

// --- Assignment Operations ---

// Get all assignments
const getAssignments = () => {
  return [...db.assignments];
};

// Get assignments for a specific student
const getStudentAssignments = (studentId) => {
  return db.assignments.map(assignment => {
    // Create a copy of the assignment
    const assignmentCopy = { ...assignment };

    // If this student has a submission for this assignment, include it
    if (assignment.submissions && assignment.submissions[studentId]) {
      assignmentCopy.studentSubmission = assignment.submissions[studentId];
    }

    return assignmentCopy;
  });
};

// Get submissions for a teacher to review
const getTeacherSubmissions = (assignmentId) => {
  const assignment = db.assignments.find(a => a.id === assignmentId);
  if (!assignment) {
    throw new Error(`Assignment with ID ${assignmentId} not found`);
  }

  // Return all student submissions for this assignment
  const submissions = [];
  if (assignment.submissions) {
    Object.entries(assignment.submissions).forEach(([studentId, submission]) => {
      if (submission.submitted) {
        submissions.push({
          studentId,
          ...submission
        });
      }
    });
  }

  return submissions;
};

// Create a new assignment
const createAssignment = (assignment) => {
  // Generate a unique ID
  const id = Date.now().toString();

  // Create submissions object for all students
  const submissions = {};
  // Get current students from db.users
  const students = db.users.filter(u => u.type === 'student');

  students.forEach(student => {
    submissions[student.id] = {
      submitted: false,
      studentId: student.id,
      studentName: student.name
    };
  });

  // Add the new assignment to the database
  const newAssignment = {
    ...assignment,
    id,
    submissions,
    createdAt: new Date().toISOString()
  };

  db.assignments = [...db.assignments, newAssignment];
  notifyListeners('assignments');

  return newAssignment;
};

// Submit an assignment
const submitAssignment = (assignmentId, submission) => {
  // Find the assignment
  const assignmentIndex = db.assignments.findIndex(a => a.id === assignmentId);

  if (assignmentIndex === -1) {
    throw new Error(`Assignment with ID ${assignmentId} not found`);
  }

  // Update the assignment's submissions
  const updatedAssignments = [...db.assignments];
  const assignment = { ...updatedAssignments[assignmentIndex] };

  // Ensure submissions object exists
  if (!assignment.submissions) {
    assignment.submissions = {};
  }

  // Update the student's submission
  assignment.submissions[submission.studentId] = {
    ...submission,
    submitted: true,
    submittedDate: new Date().toISOString()
  };

  updatedAssignments[assignmentIndex] = assignment;
  db.assignments = updatedAssignments;

  notifyListeners('assignments');

  // Simulate sending email notification
  sendNotification(submission.studentName, assignment.title);

  return assignment;
};



// Simulate sending email notification
const sendNotification = (studentName, assignmentTitle) => {
  console.log(`Sending email to vikasreddy9391@gmail.com...`);
  console.log(`Subject: Assignment Submitted: ${assignmentTitle}`);
  console.log(`Body: Student ${studentName} has submitted the assignment "${assignmentTitle}".`);

  // In a real app, this would call an API endpoint
  // For demo, we'll use a browser alert if it's a user action, but here we just log
  // The UI component can handle the user-facing feedback
};

// Grade a submission
const gradeSubmission = (assignmentId, studentId, grade) => {
  // Find the assignment
  const assignmentIndex = db.assignments.findIndex(a => a.id === assignmentId);

  if (assignmentIndex === -1) {
    throw new Error(`Assignment with ID ${assignmentId} not found`);
  }

  // Update the assignment's submissions
  const updatedAssignments = [...db.assignments];
  const assignment = { ...updatedAssignments[assignmentIndex] };

  // Ensure submissions object exists
  if (!assignment.submissions || !assignment.submissions[studentId]) {
    throw new Error(`Submission for student ${studentId} not found`);
  }

  // Update the grade
  assignment.submissions[studentId] = {
    ...assignment.submissions[studentId],
    grade: grade
  };

  updatedAssignments[assignmentIndex] = assignment;
  db.assignments = updatedAssignments;

  notifyListeners('assignments');

  return assignment;
};

// --- Course Operations ---

const getCourses = () => {
  return [...db.courses];
};

const addCourse = (course) => {
  const newCourse = { ...course, id: course.id || `course_${Date.now()}` };
  db.courses = [...db.courses, newCourse];
  notifyListeners('courses');
  return newCourse;
};

const deleteCourse = (courseId) => {
  db.courses = db.courses.filter(c => c.id !== courseId);
  notifyListeners('courses');
};

// Export all functions
const DatabaseService = {
  getAssignments,
  getStudentAssignments,
  getTeacherSubmissions,
  createAssignment,
  submitAssignment,
  gradeSubmission,
  subscribe,
  // User operations
  getUsers,
  addUser,
  updateUser,
  deleteUser,
  // Enrollment operations
  getEnrollmentRequests,
  applyForCourse,
  approveEnrollment,
  rejectEnrollment,
  getUserEnrollmentStatus,
  // Course operations
  getCourses,
  addCourse,
  deleteCourse
};

export default DatabaseService;