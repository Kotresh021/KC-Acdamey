import React, { useState, useEffect } from 'react';

function AdminManagement({ API_BASE }) {
    const [admins, setAdmins] = useState([]);
    const [newAdmin, setNewAdmin] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdmins();
    }, []);

    const fetchAdmins = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/admin-auth`);
            const data = await response.json();

            if (data.success) {
                setAdmins(data.admins);
            }
        } catch (error) {
            console.error('Error fetching admins:', error);
        } finally {
            setLoading(false);
        }
    };

    const createAdmin = async (e) => {
        e.preventDefault();

        if (!newAdmin.username || !newAdmin.password) {
            alert('Please fill all fields');
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/api/admin-auth/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newAdmin),
            });

            const data = await response.json();

            if (data.success) {
                alert('Admin created successfully');
                setNewAdmin({ username: '', password: '' });
                fetchAdmins();
            } else {
                alert('Error creating admin: ' + data.error);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    const deleteAdmin = async (id) => {
        if (!window.confirm('Are you sure you want to delete this admin?')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/api/admin-auth/${id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (data.success) {
                alert('Admin deleted successfully');
                fetchAdmins();
            } else {
                alert('Error deleting admin: ' + data.error);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    if (loading) return <div className="loading">Loading admins...</div>;

    return (
        <div className="admin-management">
            <h3>Admin Management</h3>

            <div className="create-admin-form">
                <h4>Create New Admin</h4>
                <form onSubmit={createAdmin}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Username:</label>
                            <input
                                type="text"
                                value={newAdmin.username}
                                onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
                                required
                                placeholder="Enter username"
                            />
                        </div>
                        <div className="form-group">
                            <label>Password:</label>
                            <input
                                type="password"
                                value={newAdmin.password}
                                onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                                required
                                placeholder="Enter password"
                            />
                        </div>
                        <div className="form-group">
                            <button type="submit" className="btn btn-primary">
                                Create Admin
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            <div className="admins-list">
                <h4>Existing Admins</h4>
                {admins.length === 0 ? (
                    <div className="no-data">No admins found</div>
                ) : (
                    <table className="admins-table">
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Role</th>
                                <th>Created</th>
                                <th>Last Login</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {admins.map(admin => (
                                <tr key={admin._id}>
                                    <td>
                                        {admin.username}
                                        {admin.username === 'null' && <span className="default-badge">Default</span>}
                                    </td>
                                    <td>{admin.role}</td>
                                    <td>{new Date(admin.created_at).toLocaleDateString()}</td>
                                    <td>
                                        {admin.last_login
                                            ? new Date(admin.last_login).toLocaleDateString()
                                            : 'Never'
                                        }
                                    </td>
                                    <td>
                                        {admin.username !== 'null' && (
                                            <button
                                                onClick={() => deleteAdmin(admin._id)}
                                                className="btn btn-danger btn-sm"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default AdminManagement;