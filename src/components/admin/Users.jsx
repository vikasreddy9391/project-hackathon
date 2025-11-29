import React, { useState, useEffect } from 'react';
import DatabaseService from '../../services/DatabaseService';
import '../../styles/AdminDashboard.css';

const Users = () => {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    // State for users from DatabaseService
    const [users, setUsers] = useState(DatabaseService.getUsers());

    useEffect(() => {
        // Subscribe to user changes
        const unsubscribe = DatabaseService.subscribe('users', (updatedUsers) => {
            setUsers(updatedUsers);
        });
        return unsubscribe;
    }, []);

    // Modal States
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentUser, setCurrentUser] = useState({ id: '', name: '', email: '', type: 'student', password: '' });

    const filteredUsers = users.filter(user => {
        const matchesFilter = filter === 'all' || user.type === filter;
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const handleOpenAdd = () => {
        setIsEditing(false);
        setCurrentUser({ id: '', name: '', email: '', type: 'student', password: '' });
        setShowModal(true);
    };

    const handleOpenEdit = (user) => {
        setIsEditing(true);
        setCurrentUser({ ...user, password: user.password || 'password123' }); // Keep existing or default
        setShowModal(true);
    };

    const handleSaveUser = (e) => {
        e.preventDefault();
        if (isEditing) {
            DatabaseService.updateUser(currentUser);
        } else {
            DatabaseService.addUser(currentUser);
        }
        setShowModal(false);
    };

    const handleDeleteUser = (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            DatabaseService.deleteUser(userId);
        }
    };

    return (
        <div className="admin-users fade-in">
            <div className="section-header">
                <h2>User Management</h2>
                <div className="header-actions">
                    <button className="btn btn-primary" onClick={handleOpenAdd}>Add User</button>
                    <button className="btn btn-outline">Export CSV</button>
                </div>
            </div>

            <div className="users-controls glass-panel">
                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Users
                    </button>
                    <button
                        className={`filter-tab ${filter === 'student' ? 'active' : ''}`}
                        onClick={() => setFilter('student')}
                    >
                        Students
                    </button>
                    <button
                        className={`filter-tab ${filter === 'teacher' ? 'active' : ''}`}
                        onClick={() => setFilter('teacher')}
                    >
                        Teachers
                    </button>
                </div>
            </div>

            <div className="users-list glass-panel">
                <div className="list-header">
                    <div className="col-name">Name</div>
                    <div className="col-email">Email</div>
                    <div className="col-role">Role</div>
                    <div className="col-status">Status</div>
                    <div className="col-actions">Actions</div>
                </div>

                {filteredUsers.map(user => (
                    <div key={user.id} className="user-item">
                        <div className="col-name">
                            <div className="user-avatar-sm">{user.name.charAt(0)}</div>
                            <span>{user.name}</span>
                        </div>
                        <div className="col-email">{user.email}</div>
                        <div className="col-role">
                            <span className={`role-badge ${user.type}`}>{user.type}</span>
                        </div>
                        <div className="col-status">
                            <span className="status-dot active"></span> Active
                        </div>
                        <div className="col-actions">
                            <button className="btn-icon" onClick={() => handleOpenEdit(user)}>✏️</button>
                            <button className="btn-icon delete" onClick={() => handleDeleteUser(user.id)}>🗑️</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit User Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{isEditing ? 'Edit User' : 'Add New User'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        </div>
                        <form onSubmit={handleSaveUser} className="modal-form">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    required
                                    value={currentUser.name}
                                    onChange={e => setCurrentUser({ ...currentUser, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    required
                                    value={currentUser.email}
                                    onChange={e => setCurrentUser({ ...currentUser, email: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Role</label>
                                <div className="role-selector">
                                    <button
                                        type="button"
                                        className={`role-btn ${currentUser.type === 'student' ? 'active' : ''}`}
                                        onClick={() => setCurrentUser({ ...currentUser, type: 'student' })}
                                    >
                                        Student
                                    </button>
                                    <button
                                        type="button"
                                        className={`role-btn ${currentUser.type === 'teacher' ? 'active' : ''}`}
                                        onClick={() => setCurrentUser({ ...currentUser, type: 'teacher' })}
                                    >
                                        Teacher
                                    </button>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    required
                                    value={currentUser.password}
                                    onChange={e => setCurrentUser({ ...currentUser, password: e.target.value })}
                                />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">{isEditing ? 'Save Changes' : 'Create User'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Users;
