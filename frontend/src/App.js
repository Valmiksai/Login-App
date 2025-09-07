// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check login status on initial load
  useEffect(() => {
    axios.get('http://localhost:5000/api/check-session', { withCredentials: true })
      .then(res => {
        setLoggedIn(res.data.loggedIn);
      })
      .catch(() => setLoggedIn(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div>Loading...</div>; // Prevents flicker
  }
  
  return (
    <Router>
      <Routes>
        <Route path="/login" element={!loggedIn ? <Login setLoggedIn={setLoggedIn} /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!loggedIn ? <Register /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={loggedIn ? <Dashboard setLoggedIn={setLoggedIn} /> : <Navigate to="/login" />} />
        {/* Redirect root to login or dashboard */}
        <Route path="/" element={<Navigate to={loggedIn ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;