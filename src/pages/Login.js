import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";

function Login({ setIsLoggedIn }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Check if redirecting to admin after login
    const fromAdmin = location.state?.fromAdmin;

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await axios.post("/api/users/login",
                { email, password },
                { timeout: 10000 }
            );

            if (response.data.message === "Login successful") {
                // Store user data in localStorage
                localStorage.setItem("userEmail", email);
                localStorage.setItem("userName", response.data.user.name);
                localStorage.setItem("isLoggedIn", "true");

                setIsLoggedIn(true);

                console.log("✅ Login successful!");

                // Redirect based on where user came from
                if (fromAdmin) {
                    navigate("/admin");
                } else {
                    navigate("/home");
                }
            }
        } catch (err) {
            if (err.code === 'ECONNABORTED') {
                setError("Request timeout - server is not responding");
            } else if (err.response) {
                setError(err.response.data.error || "Login failed");
            } else if (err.request) {
                setError("No response from server. Check if backend is running.");
            } else {
                setError("Login failed: " + err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2 className="text-center">Login to KC  Learning Academy</h2>

                {fromAdmin && (
                    <div className="admin-redirect-notice">
                        <p><strong>Admin Access Required:</strong> Please login to access the admin panel.</p>
                    </div>
                )}

                {error && <div className="error">{error}</div>}

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your registered email"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                        />
                    </div>

                    <button type="submit" className="btn" disabled={loading} style={{ width: '100%' }}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <p className="text-center mt-2">
                    Don't have an account? <Link to="/register">Register here</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;