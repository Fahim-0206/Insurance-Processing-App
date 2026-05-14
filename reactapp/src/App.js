import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Link, Routes, useNavigate, Navigate } from 'react-router-dom';
import CustomerRegistration from './components/CustomerRegistration';
import ClaimSubmission from './components/ClaimSubmission';
import ClaimList from './components/ClaimList';
import CustomerList from './components/CustomerList';
import ClaimDetail from './components/ClaimDetail';
import CustomerDetail from './components/CustomerDetail';
import Login from './components/Login';
import SignUp from './components/SignUp';
import Welcome from './components/Welcome';
import './App.css';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <h2>Insurance Claim Processing System</h2>
      <p>Use the menu above to manage customers and claims.</p>
      <button className="btn-primary" onClick={() => navigate('/new-customer')}>
        Register New Customer
      </button>
    </div>
  );
};

// Protected Route component
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const App = () => {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home');

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem('insuranceUser');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
    }
  }, []);

  const handleLogin = (credentials) => {
    // In a real app, verify credentials with backend API
    console.log('Login attempt:', credentials);

    // Simulate authentication
    const userData = {
      email: credentials.email,
      role: credentials.role,
      name: credentials.role === 'ADMIN' ? 'Admin User' :
        credentials.role === 'AGENT' ? 'Insurance Agent' : 'Customer',
      token: 'simulated-token-' + Math.random().toString(36).substr(2, 9)
    };

    setUser(userData);
    localStorage.setItem('insuranceUser', JSON.stringify(userData));
  };

  const handleSignUp = (userData) => {
    // In a real app, send registration data to backend
    console.log('Registration attempt:', userData);

    // Simulate successful registration
    alert(`Registration successful! Welcome ${userData.name}. Please login with your credentials.`);
    setCurrentView('login');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('insuranceUser');
  };

  return (
    <Router>
      {user ? (
        // Authenticated layout
        <>
          <header className="app-header">
            <div className="header-content">
              <h1>InsureApp</h1>
              <p>Your Trusted Insurance Claim Manager</p>
              <div className="user-info">
                <span>Welcome, {user.name}</span>
                <span className="user-role">({user.role})</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            </div>
          </header>
          <nav className="main-nav">
            <div className="nav-container">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/customers" className="nav-link">Customers</Link>
              <Link to="/new-customer" className="nav-link">New Customer</Link>
              <Link to="/claims" className="nav-link">Claims</Link>
              <Link to="/submit-claim" className="nav-link">Submit Claim</Link>
            </div>
          </nav>
          <main className="app-content">
            <Routes>
              <Route path="/" element={
                <ProtectedRoute user={user}>
                  <Home />
                </ProtectedRoute>
              } />
              <Route path="/new-customer" element={
                <ProtectedRoute user={user}>
                  <CustomerRegistration />
                </ProtectedRoute>
              } />
              <Route path="/submit-claim" element={
                <ProtectedRoute user={user}>
                  <ClaimSubmission />
                </ProtectedRoute>
              } />
              <Route path="/claims" element={
                <ProtectedRoute user={user}>
                  <ClaimList />
                </ProtectedRoute>
              } />
              <Route path="/claim-details/:id" element={
                <ProtectedRoute user={user}>
                  <ClaimDetail />
                </ProtectedRoute>
              } />
              <Route path="/customers" element={
                <ProtectedRoute user={user}>
                  <CustomerList />
                </ProtectedRoute>
              } />
              <Route path="/customer-details/:id" element={
                <ProtectedRoute user={user}>
                  <CustomerDetail />
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/register" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </>
      ) : (
        // Unauthenticated layout (login/register)
        <Routes>
          <Route path="/login" element={
            <div className="auth-container">
              <Login onLogin={handleLogin} onSwitchToSignUp={() => setCurrentView('register')} />
            </div>
          } />
          <Route path="/register" element={
            <div className="auth-container">
              <SignUp onSignUp={handleSignUp} onSwitchToLogin={() => setCurrentView('login')} />
            </div>
          } />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}

      {user && (
        <footer className="app-footer">
          <p>&copy; 2025 InsureEase. All rights reserved.</p>
        </footer>
      )}
    </Router>
  );
};

export default App;