import React, { useState } from 'react';
import '../../styles/AdminDashboard.css';

const Settings = () => {
    const [settings, setSettings] = useState({
        siteName: 'EduPro Platform',
        maintenanceMode: false,
        allowRegistration: false,
        emailNotifications: true,
        theme: 'light'
    });
    const [showToast, setShowToast] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSave = () => {
        // Simulate API call
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <div className="admin-settings fade-in">
            <div className="section-header">
                <h2>Platform Settings</h2>
                <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
            </div>

            <div className="settings-grid">
                <div className="settings-card glass-panel">
                    <h3>General Settings</h3>
                    <div className="form-group">
                        <label className="form-label">Platform Name</label>
                        <input
                            type="text"
                            name="siteName"
                            value={settings.siteName}
                            onChange={handleChange}
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Theme</label>
                        <select
                            name="theme"
                            value={settings.theme}
                            onChange={handleChange}
                            className="form-select"
                        >
                            <option value="light">Light Mode</option>
                            <option value="dark">Dark Mode</option>
                            <option value="system">System Default</option>
                        </select>
                    </div>
                </div>

                <div className="settings-card glass-panel">
                    <h3>Access Control</h3>
                    <div className="toggle-group">
                        <div className="toggle-item">
                            <div className="toggle-info">
                                <span className="toggle-label">Maintenance Mode</span>
                                <span className="toggle-desc">Disable access for all non-admin users</span>
                            </div>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    name="maintenanceMode"
                                    checked={settings.maintenanceMode}
                                    onChange={handleChange}
                                />
                                <span className="slider round"></span>
                            </label>
                        </div>

                        <div className="toggle-item">
                            <div className="toggle-info">
                                <span className="toggle-label">Allow Registration</span>
                                <span className="toggle-desc">Enable new user sign-ups</span>
                            </div>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    name="allowRegistration"
                                    checked={settings.allowRegistration}
                                    onChange={handleChange}
                                />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="settings-card glass-panel">
                    <h3>Notifications</h3>
                    <div className="toggle-group">
                        <div className="toggle-item">
                            <div className="toggle-info">
                                <span className="toggle-label">Email Notifications</span>
                                <span className="toggle-desc">Send system alerts via email</span>
                            </div>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    name="emailNotifications"
                                    checked={settings.emailNotifications}
                                    onChange={handleChange}
                                />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {showToast && (
                <div className="toast">
                    <span>✅</span> Settings saved successfully!
                </div>
            )}
        </div>
    );
};

export default Settings;
