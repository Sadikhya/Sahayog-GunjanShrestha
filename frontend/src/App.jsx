import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Help from './pages/Help';
import Donate from './pages/Donate';
import Gallery from './pages/Gallery';
import AdminSettings from './pages/AdminSettings';
import './index.css';

// Client ID placeholder. In production, this should come from process.env
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_COMING_SOON.apps.googleusercontent.com";

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin" element={<AdminSettings />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
