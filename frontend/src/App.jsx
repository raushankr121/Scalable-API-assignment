import React, { useState } from 'react';
import axios from 'axios';
import TaskDashboard from './components/TaskDashboard';
import './App.css';

// Base URL for the API
const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [viewMode, setViewMode] = useState('user');

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${API_URL}/auth/login`, { email, password });
      localStorage.setItem('token', data.token);
      setUser(data);
      setViewMode(data.role); 
    } catch (err) { 
      alert('Login Failed! Check your credentials.'); 
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    // Global container with a light, fresh background
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f7f6', color: '#2c3e50', fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
      
      {!user ? (
        /* --- LOGIN FORM UI (Enhanced) --- */
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
          <form onSubmit={handleLogin} style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: '15px', width: '100%', maxWidth: '380px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#2c3e50' }}>🔐 Secure Login</h2>
            <p style={{ textAlign: 'center', color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '20px' }}>Enter your credentials to access your tasks.</p>
            <input type="email" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' }} />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' }} />
            <button type="submit" style={{ padding: '12px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s' }}>
              Login
            </button>
          </form>
        </div>
      ) : (
        /* --- DASHBOARD LAYOUT (Enhanced Header) --- */
        <div>
          {/* Main App Header */}
          <header style={{ backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ backgroundColor: '#3498db', color: 'white', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>T</div>
              <h1 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '700', color: '#2c3e50' }}>Task Manager Pro</h1>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              {/* Role Switcher as modern pill buttons */}
              <div style={{ backgroundColor: '#f1f2f6', padding: '4px', borderRadius: '20px', display: 'flex', gap: '2px' }}>
                <button 
                  onClick={() => setViewMode('user')}
                  style={{ border: 'none', padding: '6px 15px', borderRadius: '16px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600', backgroundColor: viewMode === 'user' ? 'white' : 'transparent', color: viewMode === 'user' ? '#3498db' : '#7f8c8d', boxShadow: viewMode === 'user' ? '0 2px 5px rgba(0,0,0,0.05)' : 'none' }}>
                  User View
                </button>
                <button 
                  onClick={() => setViewMode('admin')}
                  style={{ border: 'none', padding: '6px 15px', borderRadius: '16px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600', backgroundColor: viewMode === 'admin' ? 'white' : 'transparent', color: viewMode === 'admin' ? '#3498db' : '#7f8c8d', boxShadow: viewMode === 'admin' ? '0 2px 5px rgba(0,0,0,0.05)' : 'none' }}>
                  Admin View
                </button>
              </div>

              {/* User profile dropdown area */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: '#2c3e50', fontWeight: '600' }}>{user.email}</span>
                <button onClick={handleLogout} style={{ fontSize: '0.85rem', color: '#dc3545', background: 'none', border: '1px solid #dc3545', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>
                  Logout
                </button>
              </div>
            </div>
          </header>

          {/* Main Dashboard Content */}
          <main style={{ padding: '40px' }}>
            <TaskDashboard viewMode={viewMode} user={user} />
          </main>
        </div>
      )}
    </div>
  );
}

export default App;