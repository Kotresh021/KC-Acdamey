import React, { useState } from 'react';

function StudentDetailsChecker() {
    const [regNo, setRegNo] = useState('');
    const [dob, setDob] = useState('');
    const [loading, setLoading] = useState(false);
    const [student, setStudent] = useState(null);
    const [error, setError] = useState('');

    const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    // Function to convert DD-MM-YYYY to YYYY-MM-DD for comparison
    const convertToYYYYMMDD = (dateString) => {
        if (!dateString) return '';

        // Convert from DD-MM-YYYY to YYYY-MM-DD
        const parts = dateString.split('-');
        if (parts.length === 3) {
            const day = parts[0].padStart(2, '0');
            const month = parts[1].padStart(2, '0');
            const year = parts[2];
            return `${year}-${month}-${day}`;
        }

        return dateString;
    };

    // Function to format date for display
    const formatDateForDisplay = (dateString) => {
        if (!dateString) return 'Not available';

        const parts = dateString.split('-');
        if (parts.length === 3) {
            // If in YYYY-MM-DD format, convert to DD-MM-YYYY for display
            if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
                return `${parts[2]}-${parts[1]}-${parts[0]}`;
            }
            // If in DD-MM-YYYY format, return as is
            return dateString;
        }
        return dateString;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!regNo.trim() || !dob) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        setError('');
        setStudent(null);

        try {
            console.log('🔍 Checking student details for:', regNo.toUpperCase());

            // Directly fetch student details
            const studentResponse = await fetch(`${API_BASE}/api/students/${regNo.toUpperCase()}`);
            console.log('Student response status:', studentResponse.status);

            if (studentResponse.ok) {
                const studentData = await studentResponse.json();
                console.log('✅ Student data found:', studentData);

                // Convert both dates to YYYY-MM-DD for comparison
                const inputDob = convertToYYYYMMDD(dob);
                const studentDob = convertToYYYYMMDD(studentData.dob);

                console.log('Input DOB:', dob, '->', inputDob);
                console.log('Student DOB:', studentData.dob, '->', studentDob);

                if (inputDob === studentDob) {
                    setStudent(studentData);
                } else {
                    setError(`Date of birth does not match. Expected: ${formatDateForDisplay(studentData.dob)}`);
                }
            } else {
                const errorData = await studentResponse.json();
                throw new Error(errorData.error || 'Student not found');
            }
        } catch (err) {
            console.error('❌ Error fetching student:', err);
            setError(err.message || 'Unable to fetch student details. Please check your registration number and try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setRegNo('');
        setDob('');
        setStudent(null);
        setError('');
    };

    return (
        <div className="form-container">
            <h2 className="text-center mb-2">
                <i className="fas fa-user-check text-blue-600 mr-2"></i>
                Student Details Verification
            </h2>


            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Registration Number *
                    </label>
                    <input
                        type="text"
                        value={regNo}
                        onChange={(e) => setRegNo(e.target.value)}
                        required
                        placeholder="172CS23001"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Birth *
                    </label>
                    <input
                        type="text"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        required
                        placeholder="DD-MM-YYYY"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        disabled={loading}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Enter your date of birth in DD-MM-YYYY format
                    </p>
                </div>

                <div className="flex space-x-3">
                    <button
                        type="submit"
                        className="btn flex-1 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mx-auto"></div>
                                Checking...
                            </>
                        ) : (
                            'Verify Details'
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                        className="btn btn-secondary flex-1 py-3"
                        disabled={loading}
                    >
                        Clear
                    </button>
                </div>
            </form>

            {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                        <div className="text-red-500 mr-2">⚠️</div>
                        <div>
                            <p className="text-red-700 font-medium">{error}</p>
                            <p className="text-red-600 text-sm mt-1">
                                Please ensure:
                                <br />• Registration number is correct (e.g., 172CS23001)
                                <br />• Date of birth is in DD-MM-YYYY format (e.g., 20-05-2007)
                                <br />• You are using the correct student details
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {student && (
                <div className="mt-6 p-6 bg-white rounded-xl shadow-lg border border-green-200">
                    <div className="flex items-center justify-between mb-4 border-b pb-2">
                        <h3 className="text-xl font-bold text-green-700">
                            ✅ Student Details Verified
                        </h3>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                            Verified Successfully
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="detail-item">
                                <span className="detail-label">Full Name:</span>
                                <span className="detail-value font-semibold">{student.student_name}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Father's Name:</span>
                                <span className="detail-value">{student.father_name}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Registration No:</span>
                                <span className="detail-value font-mono bg-gray-100 px-2 py-1 rounded">
                                    {student.reg_no}
                                </span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Date of Birth:</span>
                                <span className="detail-value">{formatDateForDisplay(student.dob)}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Gender:</span>
                                <span className="detail-value">{student.gender || 'Not specified'}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="detail-item">
                                <span className="detail-label">Program:</span>
                                <span className="detail-value">
                                    {student.program || 'Computer Science'}
                                </span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Institution:</span>
                                <span className="detail-value">
                                    {student.institution || 'Government Polytechnic Kampli'}
                                </span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Email:</span>
                                <span className="detail-value">{student.email || 'Not provided'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Mobile:</span>
                                <span className="detail-value">{student.mobile || 'Not provided'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Address Information */}
                    {student.address && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                            <h4 className="font-semibold text-gray-700 mb-2">Address Details:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {student.address.village && (
                                    <div className="detail-item">
                                        <span className="detail-label">Village:</span>
                                        <span className="detail-value">{student.address.village}</span>
                                    </div>
                                )}
                                {student.address.city && (
                                    <div className="detail-item">
                                        <span className="detail-label">City:</span>
                                        <span className="detail-value">{student.address.city}</span>
                                    </div>
                                )}
                                {student.address.taluk && (
                                    <div className="detail-item">
                                        <span className="detail-label">Taluk:</span>
                                        <span className="detail-value">{student.address.taluk}</span>
                                    </div>
                                )}
                                {student.address.district && (
                                    <div className="detail-item">
                                        <span className="detail-label">District:</span>
                                        <span className="detail-value">{student.address.district}</span>
                                    </div>
                                )}
                                {student.address.pincode && (
                                    <div className="detail-item">
                                        <span className="detail-label">Pincode:</span>
                                        <span className="detail-value">{student.address.pincode}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Success message */}
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-700 text-sm">
                            ✅ Your student details have been successfully verified. You can now proceed to check your results.
                        </p>
                    </div>
                </div>
            )}


        </div>
    );
}

export default StudentDetailsChecker;