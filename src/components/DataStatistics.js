import React, { useState, useEffect } from 'react';

function DataStatistics({ API_BASE }) {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStatistics();
    }, []);

    const fetchStatistics = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/admin/statistics`);
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Error fetching statistics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading">Loading statistics...</div>;

    return (
        <div className="data-statistics">
            <h3>Database Statistics</h3>

            <div className="stats-grid">
                <div className="stat-card">
                    <h4>Students</h4>
                    <div className="stat-number">{stats?.students || 0}</div>
                </div>

                <div className="stat-card">
                    <h4>Marks Records</h4>
                    <div className="stat-number">{stats?.marks || 0}</div>
                </div>

                <div className="stat-card">
                    <h4>Results Summary</h4>
                    <div className="stat-number">{stats?.results || 0}</div>
                </div>
            </div>

            {stats?.semesterStats && (
                <div className="semester-stats">
                    <h4>Marks by Semester</h4>
                    <div className="semester-grid">
                        {stats.semesterStats.map(sem => (
                            <div key={sem._id} className="semester-card">
                                <h5>Semester {sem._id}</h5>
                                <div className="stat-number">{sem.count}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <button onClick={fetchStatistics} className="btn btn-secondary">
                Refresh Statistics
            </button>
        </div>
    );
}

export default DataStatistics;