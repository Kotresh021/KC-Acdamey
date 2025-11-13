import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DefaultPage from './pages/DefaultPage';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import About from './pages/About';
import Feedback from './pages/Feedback';
import CE_Books from './pages/BooksForSell/CE/CE_Books';
import CSE_Books from './pages/BooksForSell/CSE/CSE_Books';
import EC_Books from './pages/BooksForSell/EC/EC_Books';
import ME_Books from './pages/BooksForSell/ME/ME_Books';
import ResultsPortal from './components/ResultsPortal';
import AdminPanel from './components/AdminPanel';
import MockTest from './pages/MockTest';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loggedIn);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="form-container text-center">
          <div className="loading-spinner"></div>
          <h2>Loading...</h2>
          <p>Please wait while we check your authentication.</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<DefaultPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

      {/* Protected Routes - Require User Login */}
      <Route
        path="/results"
        element={isLoggedIn ? <ResultsPortal /> : <Navigate to="/login" />}
      />
      <Route
        path="/home"
        element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/about"
        element={isLoggedIn ? <About /> : <Navigate to="/login" />}
      />
      <Route
        path="/feedback"
        element={isLoggedIn ? <Feedback /> : <Navigate to="/login" />}
      />
      <Route
        path="/me-books"
        element={isLoggedIn ? <ME_Books /> : <Navigate to="/login" />}
      />
      <Route
        path="/ce-books"
        element={isLoggedIn ? <CE_Books /> : <Navigate to="/login" />}
      />
      <Route
        path="/cse-books"
        element={isLoggedIn ? <CSE_Books /> : <Navigate to="/login" />}
      />
      <Route
        path="/ec-books"
        element={isLoggedIn ? <EC_Books /> : <Navigate to="/login" />}
      />
      <Route
        path="/mocktest"
        element={isLoggedIn ? <MockTest /> : <Navigate to="/login" />}
      />

      {/* Admin Route - Direct access without user login */}
      <Route path="/admin" element={<AdminPanel />} />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to={isLoggedIn ? "/home" : "/"} />} />
    </Routes>
  );
}

export default App;