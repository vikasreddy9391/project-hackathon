import React, { useState, useEffect } from 'react';
import DatabaseService from '../services/DatabaseService';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');

  // State for users from DatabaseService
  const [users, setUsers] = useState(DatabaseService.getUsers());

  const [name, setName] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // CAPTCHA State
  const [captcha, setCaptcha] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');

  const generateCaptcha = () => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);


  useEffect(() => {
    // Subscribe to user changes
    const unsubscribe = DatabaseService.subscribe('users', (updatedUsers) => {
      setUsers(updatedUsers);
    });
    return () => unsubscribe();
  }, []);

  // Derived state for specific accounts
  const adminAccounts = users.filter(u => u.type === 'admin');
  const teacherAccounts = users.filter(u => u.type === 'teacher');
  const studentAccounts = users.filter(u => u.type === 'student');


  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (captchaInput !== captcha) {
      setError('Invalid CAPTCHA code. Please try again.');
      generateCaptcha();
      setCaptchaInput('');
      return;
    }

    if (isLogin) {
      const user = users.find(u => u.email === email && u.password === password && u.type === role);

      if (user) {
        onLogin({ ...user });
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        setError(`Invalid ${role} credentials`);
      }
    } else {
      // Sign Up Logic
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        setError('An account with this email already exists.');
        return;
      }

      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }

      const newUser = {
        name,
        email,
        password,
        type: role,
        role: role // Ensure consistency
      };

      DatabaseService.addUser(newUser);

      // Switch to login mode
      setIsLogin(true);
      setSuccessMessage('Account created successfully! Please sign in.');
      // Keep email and password filled for easy login
    }
  };

  const handleDemoAccount = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setRole(account.type || account.role); // Handle both formats
  };

  const [showCredentials, setShowCredentials] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const toggleCredentials = () => {
    setShowCredentials(!showCredentials);
  };

  return (
    <div className="login-page">
      <div className="login-background-shape shape-1"></div>
      <div className="login-background-shape shape-2"></div>

      <div className="login-container glass-panel fade-in">
        <div className="login-header">
          <h1 className="login-title">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
          <p className="login-subtitle">{isLogin ? 'Access your educational dashboard' : 'Join our learning platform today'}</p>
        </div>

        <div className="login-tabs">
          <button
            className={`login-tab ${isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(true); setError(''); setSuccessMessage(''); }}
          >
            Login
          </button>
          <button
            className={`login-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(false); setError(''); setSuccessMessage(''); }}
          >
            Sign Up
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Role</label>
            <div className="role-selector">
              {['student', 'teacher', 'admin'].map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`role-btn ${role === r ? 'active' : ''}`}
                  onClick={() => setRole(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
                placeholder="Enter your full name"
                required={!isLogin}
              />
            </div>
          )}

          <div className="form-group" style={{ position: 'relative' }}>
            <label className="form-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              className="form-input"
              placeholder="Enter your email"
              required
              autoComplete="off"
            />
            {showSuggestions && isLogin && (
              <div className="suggestions-dropdown fade-in">
                <div className="suggestion-header">Saved {role.charAt(0).toUpperCase() + role.slice(1)} Accounts</div>
                {(() => {
                  let accountsToShow = [];
                  if (role === 'admin') {
                    accountsToShow = adminAccounts;
                  } else if (role === 'teacher') {
                    accountsToShow = teacherAccounts;
                  } else {
                    accountsToShow = studentAccounts;
                  }

                  return accountsToShow.filter(a => a.email).map(acc => (
                    <div
                      key={acc.id || acc.email}
                      className="suggestion-item"
                      onClick={() => handleDemoAccount(acc)}
                    >
                      <div className="suggestion-avatar">{(acc.name || 'U')[0]}</div>
                      <div className="suggestion-info">
                        <div className="suggestion-name">{acc.name} ({acc.type})</div>
                        <div className="suggestion-email">{acc.email}</div>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Security Check</label>
            <div className="captcha-container">
              <div className="captcha-display" style={{
                background: '#e2e8f0',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontFamily: 'monospace',
                fontSize: '1.2rem',
                letterSpacing: '4px',
                fontWeight: 'bold',
                color: '#334155',
                userSelect: 'none',
                textDecoration: 'line-through'
              }}>
                {captcha}
              </div>
              <button
                type="button"
                className="captcha-refresh-btn"
                onClick={generateCaptcha}
                title="Refresh CAPTCHA"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  padding: '0.5rem',
                  color: 'var(--primary-color)'
                }}
              >
                🔄
              </button>
              <input
                type="text"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                className="form-input"
                placeholder="Enter code"
                required
                style={{ width: '120px' }}
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
          {successMessage && <div className="success-message" style={{ color: 'var(--success-color)', marginBottom: '1rem', textAlign: 'center', fontWeight: '500' }}>{successMessage}</div>}

          <button type="submit" className="btn btn-primary btn-block btn-lg">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>


      </div>


    </div>
  );
};

export default Login;