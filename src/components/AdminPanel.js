import React, { useState, useEffect } from 'react';
import DataUpload from './DataUpload';
import DataStatistics from './DataStatistics';
import StudentSearch from './StudentSearch';
import DCETRegistrations from './DCETRegistrations';
import FeedbackManagement from './FeedbackManagement';
import CSVInstructions from './CSVInstructions';
import AdminLogin from './AdminLogin';
import AdminManagement from './AdminManagement';
import MarksCardGenerator from './MarksCardGenerator';

// Backend API base URL
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function AdminPanel() {
    const [activeTab, setActiveTab] = useState('upload');
    const [adminLoggedIn, setAdminLoggedIn] = useState(false);
    const [showAdminManagement, setShowAdminManagement] = useState(false);
    const [initializing, setInitializing] = useState(false);

    useEffect(() => {
        // Check if admin is already logged in
        const adminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
        setAdminLoggedIn(adminLoggedIn);

        // Initialize default admin on component mount
        if (!adminLoggedIn) {
            initializeDefaultAdmin();
        }
    }, []);

    const initializeDefaultAdmin = async () => {
        setInitializing(true);
        try {
            const response = await fetch(`${API_BASE}/api/init-admin`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            const data = await response.json();
            console.log('Admin initialization:', data.message);
        } catch (error) {
            console.log('Admin initialization note:', error.message);
        } finally {
            setInitializing(false);
        }
    };

    const handleAdminLogin = (success) => {
        setAdminLoggedIn(success);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminUsername');
        setAdminLoggedIn(false);
        setShowAdminManagement(false);
    };

    if (initializing) {
        return (
            <div className="admin-login">
                <div className="login-container text-center">
                    <div className="loading-spinner"></div>
                    <h3>Initializing Admin System...</h3>
                    <p>Please wait while we set up the admin panel.</p>
                </div>
            </div>
        );
    }

    if (!adminLoggedIn) {
        return <AdminLogin onLogin={handleAdminLogin} API_BASE={API_BASE} />;
    }

    return (
        <div className="admin-panel">
            <div className="admin-header">
                <div className="header-main">
                    <h1>KC Academy Admin Panel</h1>
                    <p>Manage students, marks, and user feedback</p>
                </div>
                <div className="header-actions">
                    <span>Welcome, {localStorage.getItem('adminUsername')}</span>
                    <button
                        onClick={() => setShowAdminManagement(!showAdminManagement)}
                        className="btn btn-secondary btn-sm"
                    >
                        {showAdminManagement ? 'Hide Admin Mgmt' : 'Admin Management'}
                    </button>
                    <button onClick={handleLogout} className="btn btn-danger btn-sm">
                        Logout
                    </button>
                </div>
            </div>

            {showAdminManagement ? (
                <AdminManagement API_BASE={API_BASE} />
            ) : (
                <>
                    <div className="admin-tabs">
                        <button
                            className={activeTab === 'upload' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('upload')}
                        >
                            📁 Data Upload
                        </button>
                        <button
                            className={activeTab === 'stats' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('stats')}
                        >
                            📊 Statistics
                        </button>
                        <button
                            className={activeTab === 'search' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('search')}
                        >
                            🔍 Student Search
                        </button>
                        <button
                            className={activeTab === 'dcet' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('dcet')}
                        >
                            📝 DCET Registrations
                        </button>
                        <button
                            className={activeTab === 'feedback' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('feedback')}
                        >
                            💬 User Feedback
                        </button>
                        <button
                            className={activeTab === 'markscard' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('markscard')}
                        >
                            🎓 Generate Marks Card
                        </button>
                        <button
                            className={activeTab === 'instructions' ? 'tab-active' : ''}
                            onClick={() => setActiveTab('instructions')}
                        >
                            📋 CSV Instructions
                        </button>
                    </div>

                    <div className="admin-content">
                        {activeTab === 'upload' && <DataUpload API_BASE={API_BASE} />}
                        {activeTab === 'stats' && <DataStatistics API_BASE={API_BASE} />}
                        {activeTab === 'search' && <StudentSearch API_BASE={API_BASE} />}
                        {activeTab === 'dcet' && <DCETRegistrations API_BASE={API_BASE} />}
                        {activeTab === 'feedback' && <FeedbackManagement API_BASE={API_BASE} />}
                        {activeTab === 'instructions' && <CSVInstructions />}
                        {activeTab === 'markscard' && <MarksCardGenerator API_BASE={API_BASE} />}

                    </div>
                </>
            )}
        </div>
    );
}

export default AdminPanel;