import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userName");
        localStorage.removeItem("isLoggedIn");
        alert("You have been logged out!");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <h1>KC Learning Academy</h1>
                    <div className="nav-links">
                        <Link to="/home">Home</Link>
                        <Link to="/about">About</Link>

                        <div className="dropdown">
                            <span
                                onClick={() => setShowDropdown(!showDropdown)}
                                style={{ cursor: 'pointer', padding: '0.5rem 1rem' }}
                            >
                                Books ▾
                            </span>
                            {showDropdown && (
                                <div className="dropdown-content">
                                    <Link to="/ce-books">Civil</Link>
                                    <Link to="/cse-books">Computer Science</Link>
                                    <Link to="/ec-books">Electronics</Link>
                                    <Link to="/me-books">Mechanical</Link>

                                </div>
                            )}
                        </div>

                        <Link to="/feedback">Feedback</Link>
                        <Link to="/results">Student Results</Link>
                        <Link to="/mocktest">DCET Preparation</Link>
                        <button onClick={handleLogout} className="btn-danger">Logout</button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;