import React, { useState, useEffect } from 'react';

function DCETRegistrations() {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            const response = await fetch('/api/dcet/registrations');
            const data = await response.json();

            if (data.success) {
                setRegistrations(data.registrations);
            } else {
                setError(data.message || 'Failed to fetch registrations');
            }
        } catch (error) {
            console.error('Error fetching registrations:', error);
            setError('Error fetching registrations');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, newStatus) => {
        try {
            const response = await fetch(`/api/dcet/registration/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });

            const data = await response.json();

            if (data.success) {
                // Update local state
                setRegistrations(prev =>
                    prev.map(reg =>
                        reg._id === id ? { ...reg, status: newStatus } : reg
                    )
                );
                alert('Status updated successfully');
            } else {
                alert('Failed to update status: ' + data.message);
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Error updating status');
        }
    };

    if (loading) return <div className="loading">Loading registrations...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="dcet-registrations">
            <h3>DCET Registrations</h3>
            <div className="registrations-info">
                <p>Total Registrations: {registrations.length}</p>
                <button onClick={fetchRegistrations} className="btn btn-secondary">
                    Refresh
                </button>
            </div>

            {registrations.length === 0 ? (
                <div className="no-data">No registrations found</div>
            ) : (
                <div className="registrations-table-container">
                    <table className="registrations-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Plan</th>
                                <th>Registration Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registrations.map(reg => (
                                <tr key={reg._id}>
                                    <td>{reg.name}</td>
                                    <td>{reg.email}</td>
                                    <td>{reg.mobile}</td>
                                    <td>{reg.plan}</td>
                                    <td>{new Date(reg.registration_date).toLocaleDateString()}</td>
                                    <td>
                                        <span className={`status-badge status-${reg.status}`}>
                                            {reg.status}
                                        </span>
                                    </td>
                                    <td className="actions">
                                        <select
                                            value={reg.status}
                                            onChange={(e) => updateStatus(reg._id, e.target.value)}
                                            className="status-select"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="approved">Approved</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default DCETRegistrations;