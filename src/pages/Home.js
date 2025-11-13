import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
    const [user, setUser] = useState({ name: "", email: "" });
    const [isEditing, setIsEditing] = useState(false);
    const [tempPassword, setTempPassword] = useState("");
    const email = localStorage.getItem("userEmail");
    const navigate = useNavigate();

    useEffect(() => {
        if (!email) {
            navigate("/login");
            return;
        }
        axios
            .get(`http://localhost:5000/api/users/profile/${email}`)
            .then((res) => setUser(res.data))
            .catch((err) => console.error(err));
    }, [email, navigate]);

    const handleUpdate = (e) => {
        e.preventDefault();
        axios
            .put(`http://localhost:5000/api/users/update/${email}`, {
                name: user.name,
                password: tempPassword || user.password,
            })
            .then((res) => {
                alert("Profile updated successfully!");
                setUser({ ...user, name: res.data.user.name });
                setTempPassword("");
                setIsEditing(false);
            })
            .catch((err) => console.error(err));
    };

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
        setTempPassword("");
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="form-container">
                    <h1>Welcome back, {user.name || "User"}!</h1>
                    <p className="text-center">You are now logged in successfully.</p>

                    <h2 className="mt-3">Your Profile</h2>

                    {isEditing ? (
                        <form onSubmit={handleUpdate}>
                            <div className="form-group">
                                <label>Name:</label>
                                <input
                                    type="text"
                                    value={user.name}
                                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>New Password:</label>
                                <input
                                    type="password"
                                    value={tempPassword}
                                    onChange={(e) => setTempPassword(e.target.value)}
                                    placeholder="Enter new password (optional)"
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" className="btn">Save</button>
                                <button type="button" className="btn btn-secondary" onClick={handleEditToggle}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div>
                            <div className="form-group">
                                <label>Name:</label>
                                <p><strong>{user.name}</strong></p>
                            </div>
                            <div className="form-group">
                                <label>Email:</label>
                                <p><strong>{user.email}</strong></p>
                            </div>
                            <div className="form-group">
                                <label>Password:</label>
                                <p><strong>••••••••</strong></p>
                            </div>
                            <button onClick={handleEditToggle} className="btn">
                                Edit Profile
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Home;