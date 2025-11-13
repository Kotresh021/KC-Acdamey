import React, { useState } from 'react';

function StudentSearch() {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        try {
            const response = await fetch(
                `/api/admin/search-students?query=${encodeURIComponent(searchQuery)}`
            );
            const data = await response.json();
            setSearchResults(data);
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteStudent = async (regNo) => {
        if (!window.confirm(`Are you sure you want to delete student ${regNo}? This will remove all their data.`)) {
            return;
        }

        try {
            const response = await fetch(`/api/admin/student/${regNo}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                alert('Student data deleted successfully');
                handleSearch(); // Refresh results
            } else {
                alert('Error deleting student data');
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    return (
        <div className="student-search">
            <h3>Student Search & Management</h3>

            <div className="search-box">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by registration number or name..."
                    className="form-control"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button
                    onClick={handleSearch}
                    disabled={loading}
                    className="btn btn-primary"
                >
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </div>

            <div className="search-results">
                {searchResults.map(student => (
                    <div key={student._id} className="student-card">
                        <div className="student-info">
                            <h4>{student.student_name}</h4>
                            <p><strong>Reg No:</strong> {student.reg_no}</p>
                            <p><strong>Father:</strong> {student.father_name}</p>
                            <p><strong>DOB:</strong> {student.dob}</p>
                            <p><strong>Program:</strong> {student.program}</p>
                        </div>
                        <div className="student-actions">
                            <button
                                onClick={() => handleDeleteStudent(student.reg_no)}
                                className="btn btn-danger btn-sm"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

                {searchQuery && searchResults.length === 0 && !loading && (
                    <p>No students found matching your search.</p>
                )}
            </div>
        </div>
    );
}

export default StudentSearch;